#!/usr/bin/env python3
"""Validate cores-api-contract.v1.json + a cores payload (stdlib only).

Usage: validate_cores_api.py [payload.json]
Exit 0 = valid, 1 = invalid (one FAIL line per violation).
"""
import json
import re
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
    errors = []
    _scan(payload, errors)
    if payload.get("core_status") not in contract["core_status"]:
        errors.append("core_status must be canonical (PR #40)")
    for field in ("observed_at", "source"):
        if field not in payload:
            errors.append(f"missing field: {field}")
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
