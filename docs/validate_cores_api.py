#!/usr/bin/env python3
"""Validate cores-api-contract.v1.json + a cores payload (stdlib only).

Usage: validate_cores_api.py [payload.json]
Exit 0 = valid, 1 = invalid (one FAIL line per violation).
"""
import json
import re
from datetime import datetime
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
FORBIDDEN = {"secret", "token", "password", "private_key", "endpoint_ip",
             "peer_ip", "client_ip", "authorization", "cookie"}
IP_RE = re.compile(r"\b(?:\d{1,3}\.){3}\d{1,3}\b")


def _scan(obj, errors):
    if isinstance(obj, dict):
        for key, value in obj.items():
            if key in FORBIDDEN:
                errors.append(f"forbidden field: {key}")
            _scan(value, errors)
    elif isinstance(obj, list):
        for item in obj:
            _scan(item, errors)
    elif isinstance(obj, str) and IP_RE.search(obj):
        errors.append(f"raw IP in payload: {obj}")


def validate_contract(contract):
    errors = []
    if contract.get("contract_version") != 1:
        errors.append("contract_version must be 1")
    cores = contract.get("cores", [])
    if len(cores) != 14 or contract.get("core_count") != 14:
        errors.append("exactly 14 cores required")
    if sum(c["method_count"] for c in cores) != contract.get("total_methods"):
        errors.append("total_methods mismatch")
    for core in cores:
        ids = [m["method_id"] for m in core["methods"]]
        if len(ids) != core["method_count"] or len(set(ids)) != len(ids):
            errors.append(f"{core['core']}: method ids/count mismatch")
        if core["core"] != "ctunnel" and core["can_enable"]:
            errors.append(f"{core['core']}: can_enable must be false until roadmap turn")
        if not core["can_enable"] and not core.get("block_reason"):
            errors.append(f"{core['core']}: block_reason required when can_enable false")
    _scan(contract, errors)
    return errors


def validate_payload(contract, payload):
    """Dashboard empty/error states: known core, real RFC3339 UTC
    observed_at, non-empty source, canonical tunnel/benchmark/failure
    enums, failure_cause for error/down/degraded/failover, metrics
    only in up/degraded/failover (null stays null, never zero)."""
    errors = []
    _scan(payload, errors)
    if not payload:
        return errors + ["payload must not be empty"]
    if payload.get("core") not in {c["core"] for c in contract["cores"]}:
        errors.append("core must be one of the contract cores")
    if payload.get("core_status") not in contract["core_status"]:
        errors.append("core_status must be canonical (PR #40)")
    for field in ("tunnel_status", "benchmark_status", "failure_cause"):
        if field in payload and payload[field] not in contract[field]:
            errors.append(f"{field} must be canonical (PR #40)")
    needs_cause = payload.get("core_status") == "error" or \
        payload.get("tunnel_status") in ("down", "degraded", "failover")
    if needs_cause and "failure_cause" not in payload:
        errors.append(
            "failure_cause required for error/down/degraded/failover states")
    observed_at = payload.get("observed_at")
    try:
        if not isinstance(observed_at, str) or not observed_at.endswith("Z"):
            raise ValueError
        datetime.fromisoformat(observed_at.replace("Z", "+00:00"))
    except ValueError:
        errors.append("observed_at must be RFC3339 UTC")
    source = payload.get("source")
    if not isinstance(source, str) or not source.strip():
        errors.append("source must be a non-empty string")
    if "metrics" in payload:
        metrics = payload["metrics"]
        if not isinstance(metrics, dict):
            errors.append("metrics must be an object or absent")
        else:
            if payload.get("tunnel_status") not in ("up", "degraded", "failover"):
                errors.append("metrics only in up/degraded/failover")
            for name, value in metrics.items():
                if value is not None and not isinstance(value, (int, float)) \
                        or isinstance(value, bool):
                    errors.append(f"metric {name} must be a number or null")
    return errors


def main(argv):
    contract = json.loads((ROOT / "cores-api-contract.v1.json").read_text())
    errors = validate_contract(contract)
    if len(argv) > 1:
        errors += validate_payload(contract, json.loads(Path(argv[1]).read_text()))
    for error in errors:
        print(f"FAIL: {error}")
    if not errors:
        print(f"cores API contract: {contract['core_count']} cores, "
              f"{contract['total_methods']} methods, all checks pass")
    return 1 if errors else 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv))
