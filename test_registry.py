"""Offline contract tests for the canonical skill registry."""
import json
import re
import unittest
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parent
PREFIX = "https://github.com/belentani7/skills-registry/blob/main/"


class RegistryTests(unittest.TestCase):
    def setUp(self):
        self.registry = json.loads((ROOT / "registry.json").read_text(encoding="utf-8"))
        self.skills = self.registry["skills"]

    def test_count_and_unique_names(self):
        self.assertEqual(self.registry["count"], len(self.skills))
        names = [skill["name"] for skill in self.skills]
        self.assertEqual(len(names), len(set(names)))
        self.assertIn("meta-skill", names)
        self.assertIn("repo-hygiene", names)

    def test_required_metadata(self):
        for skill in self.skills:
            with self.subTest(skill=skill["name"]):
                for key in ("name", "version", "description", "license", "source", "repository"):
                    self.assertIsInstance(skill[key], str)
                    self.assertTrue(skill[key].strip())
                self.assertRegex(skill["version"], r"^\d+\.\d+\.\d+$")
                for key in ("source", "repository"):
                    url = urlparse(skill[key])
                    self.assertEqual(url.scheme, "https")
                    self.assertEqual(url.hostname, "github.com")
                    self.assertIsNone(url.username)

    def test_local_skill_documents(self):
        local = [skill for skill in self.skills if skill["source"].startswith(PREFIX)]
        self.assertTrue(local)
        for skill in local:
            with self.subTest(skill=skill["name"]):
                path = (ROOT / skill["source"][len(PREFIX):]).resolve()
                self.assertTrue(path.is_relative_to(ROOT))
                self.assertTrue(path.is_file())
                document = path.read_text(encoding="utf-8")
                self.assertTrue(document.startswith("---\nname: " + skill["name"] + "\n"))
                self.assertRegex(document, r"(?m)^description: .+")
                if skill["license"] == "MIT":
                    self.assertIn("MIT License", document)

    def test_recovered_module_safety_contract(self):
        skill = next(s for s in self.skills if s["name"] == "repo-hygiene")
        document = (ROOT / skill["source"][len(PREFIX):]).read_text(encoding="utf-8")
        for marker in ("Não criar", "credenciais", "ancestral comum", "sem force push"):
            self.assertIn(marker, document)
        self.assertIsNone(re.search(r"(?:ghp_|github_pat_)[A-Za-z0-9_]{20,}", document))


if __name__ == "__main__":
    unittest.main()
