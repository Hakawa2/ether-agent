import unittest
from fractions import Fraction
from itertools import combinations
from math import comb
from pathlib import Path
from tempfile import TemporaryDirectory

from scripts.ether_cards import ROOT
from scripts.ether_report import generate
from scripts.ether_stats import composition, groups_for, load_deck, probabilities, probability_rows


class ReportTests(unittest.TestCase):
    def test_ocean(self):
        data, cards = load_deck(ROOT / "doc/exemplos/oceano-zoa.json")
        self.assertEqual(composition(cards), {
            "NV1": 18, "NV2": 5, "NV3": 1, "Pilha": 3, "Efeito de ativação": 8, "Terreno": 2
        })
        combo = groups_for(cards, data["events"][-1])
        for n, chance in zip((6, 5, 4, 3), probabilities(cards, combo)):
            # Inclusão-exclusão para grupos disjuntos de 3, 2 e 2 cópias.
            favorable = (comb(37, n) - comb(34, n) - 2 * comb(35, n)
                         + 2 * comb(32, n) + comb(33, n) - comb(30, n))
            self.assertEqual(chance, Fraction(favorable, comb(37, n)))
        self.assertEqual(probability_rows(cards, data["events"])[-1][1], "2,57%")

    def test_overlap(self):
        cards = [{"id": key, "quantity": 2} for key in "abcd"]
        groups = [(set("ab"), 2), (set("bc"), 1)]
        for n, chance in zip((6, 5, 4, 3), probabilities(cards, groups)):
            hands = combinations("aabbccdd", n)
            favorable = sum(hand.count("a") + hand.count("b") >= 2 and
                            bool(set(hand) & set("bc")) for hand in hands)
            self.assertEqual(chance, Fraction(favorable, comb(8, n)))

    def test_stats_pdf_without_network(self):
        with TemporaryDirectory() as folder:
            output = Path(folder) / "stats.pdf"
            generate(ROOT / "jsons/mare-alta.json", output, Path(folder), stats=True)
            self.assertTrue(output.read_bytes().startswith(b"%PDF-"))
