import copy
import json
import unittest
from pathlib import Path

from validate_cores_api import validate_contract, validate_payload

CONTRACT = json.loads(
    (Path(__file__).parent / "cores-api-contract.v1.json").read_text())


class ValidateCoresApi(unittest.TestCase):
    def test_valid_contract(self):
        self.assertEqual(validate_contract(CONTRACT), [])

    def test_counts(self):
        self.assertEqual(CONTRACT["core_count"], 14)
        self.assertEqual(CONTRACT["total_methods"], 178)

    def test_only_ctunnel_enabled(self):
        enabled = [c["core"] for c in CONTRACT["cores"] if c["can_enable"]]
        self.assertEqual(enabled, ["ctunnel"])

    def test_ip_rejected(self):
        payload = {"core_status": "running", "observed_at": "2026-12-28T02:00:00Z",
                   "source": "agent", "endpoint_label": "192.0.2.1"}
        self.assertTrue(validate_payload(CONTRACT, payload))

    def test_noncanonical_status_rejected(self):
        payload = {"core_status": "online", "observed_at": "2026-12-28T02:00:00Z",
                   "source": "agent"}
        self.assertTrue(validate_payload(CONTRACT, payload))


if __name__ == "__main__":
    unittest.main()
