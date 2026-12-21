"""Checks that seed_data.json matches the published NIST CSF 2.0 Core.

Source: NIST CSWP 29, Appendix A (February 26, 2024)
https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf

Run it from the backend folder:  python -m unittest
"""
import json
import unittest
from pathlib import Path

ROWS = json.loads((Path(__file__).parent / "seed_data.json").read_text(encoding="utf-8"))

# The subcategory numbers NIST published in each category. The gaps are intended:
# they mark CSF 1.1 subcategories that were relocated in CSF 2.0.
OFFICIAL = {
    "GV.OC": [1, 2, 3, 4, 5],
    "GV.RM": [1, 2, 3, 4, 5, 6, 7],
    "GV.RR": [1, 2, 3, 4],
    "GV.PO": [1, 2],
    "GV.OV": [1, 2, 3],
    "GV.SC": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    "ID.AM": [1, 2, 3, 4, 5, 7, 8],
    "ID.RA": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    "ID.IM": [1, 2, 3, 4],
    "PR.AA": [1, 2, 3, 4, 5, 6],
    "PR.AT": [1, 2],
    "PR.DS": [1, 2, 10, 11],
    "PR.PS": [1, 2, 3, 4, 5, 6],
    "PR.IR": [1, 2, 3, 4],
    "DE.CM": [1, 2, 3, 6, 9],
    "DE.AE": [2, 3, 4, 6, 7, 8],
    "RS.MA": [1, 2, 3, 4, 5],
    "RS.AN": [3, 6, 7, 8],
    "RS.CO": [2, 3],
    "RS.MI": [1, 2],
    "RC.RP": [1, 2, 3, 4, 5, 6],
    "RC.CO": [3, 4],
}
OFFICIAL_IDS = [f"{category}-{n:02d}" for category, numbers in OFFICIAL.items() for n in numbers]


class SeedDataTest(unittest.TestCase):
    def test_has_the_published_totals(self):
        self.assertEqual(len({row["function_id"] for row in ROWS}), 6)
        self.assertEqual(len({row["category_id"] for row in ROWS}), 22)
        self.assertEqual(len(ROWS), 106)

    def test_lists_exactly_the_published_subcategories(self):
        ids = [row["subcategory_id"] for row in ROWS]
        self.assertEqual(sorted(ids), sorted(OFFICIAL_IDS))

    def test_every_row_is_complete_and_in_the_right_place(self):
        for row in ROWS:
            with self.subTest(row["subcategory_id"]):
                self.assertTrue(row["subcategory_id"].startswith(row["category_id"] + "-"))
                self.assertTrue(row["category_id"].startswith(row["function_id"] + "."))
                self.assertGreater(len(row["subcategory_text"].strip()), 20)
                self.assertTrue(row["category_name"].strip())


if __name__ == "__main__":
    unittest.main()
