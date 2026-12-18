"""Offline integrity checks for the canonical skill registry."""
import json
import re
import unittest
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parents[1]

class RegistryContract(unittest.TestCase):
    def setUp(self):
        self.registry = json.loads((ROOT / "registry.json").read_text(encoding="utf-8"))

    def test_count_and_schema_version(self):
        self.assertRegex(self.registry["schema_version"], r"^\d+\.\d+\.\d+$")
        skills = self.registry["skills"]
        self.assertIsInstance(skills, list)
        self.assertGreater(len(skills), 0)
        self.assertEqual(self.registry["count"], len(skills))

    def test_required_metadata_and_unique_names(self):
        names = set()
        for skill in self.registry["skills"]:
            with self.subTest(skill=skill.get("name")):
                for key in ("name", "version", "category", "description", "license", "source", "repository"):
                    self.assertIsInstance(skill[key], str)
                    self.assertTrue(skill[key].strip(), key)
                self.assertRegex(skill["name"], r"^[a-z0-9]+(?:-[a-z0-9]+)*$")
                self.assertRegex(skill["version"], r"^\d+\.\d+\.\d+$")
                self.assertNotIn(skill["name"], names)
                names.add(skill["name"])

    def test_source_links_stay_in_declared_repository(self):
        for skill in self.registry["skills"]:
            repo, source = map(urlparse, (skill["repository"], skill["source"]))
            for url in (repo, source):
                self.assertEqual(url.scheme, "https")
                self.assertEqual(url.netloc, "github.com")
                self.assertFalse(url.query or url.fragment)
            self.assertTrue(source.path.startswith(repo.path.rstrip("/") + "/blob/"))
            self.assertTrue(source.path.endswith("/SKILL.md"))

if __name__ == "__main__":
    unittest.main()
