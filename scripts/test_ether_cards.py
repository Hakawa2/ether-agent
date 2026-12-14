import json
import unittest
from unittest.mock import patch

from scripts import ether_cards as cards


class ReportTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.catalog = json.loads((cards.ROOT / "jsons/todas-cartas.json").read_text(encoding="utf8"))["cards"]
        cls.index = json.loads((cards.ROOT / "jsons/ether-updates.json").read_text(encoding="utf8"))

    def test_all_links_and_notes(self):
        report = cards.dossier(self.catalog, self.index, [])
        self.assertEqual(report["total"], len(self.catalog))
        for original, record in zip(self.catalog, report["registros"]):
            if original.get("additional_info"):
                self.assertEqual(original["additional_info"], record["carta"]["additional_info"])
        self.assertGreaterEqual(report["com_orientacao"], 24)

    def test_aliases_shared_rules_and_editions(self):
        names = ["Borboleta Etérea", "Câmera de Contenção", "Naiá", "Gato das Máscaras",
                 "Gato dos Truques", "Tritão Campeão", "Pântano Sussurrante"]
        report = cards.dossier(self.catalog, self.index, names)
        self.assertIn(names[0], report["conferir_edicao"])
        self.assertTrue(all(r["orientacoes"] for r in report["registros"]))
        with self.assertRaises(ValueError):
            cards.dossier(self.catalog, self.index, ["nome inexistente"])

    def test_live_drift(self):
        page = ('[{name:"A",image:"url",explanation:"texto"},{name:"B",image:"url",'
                'explanation:`linha 1\nlinha 2`}] As atualizações serão listadas em breve.')
        data = {"comunicados": [{"titulo": k, "sha256": v} for k, v in cards.notices(page).items()]}
        for modified in [page.replace("texto", "outro"), page.replace('"A"', '"C"'), "", page.split(" As ")[0]]:
            with patch.object(cards, "read_public_page", return_value=modified), self.assertRaises(ValueError):
                cards.verify(data)
