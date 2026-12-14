"""Leitura dos decks e probabilidades exatas para mãos de Éther."""
from collections import Counter
from fractions import Fraction
import json
from math import comb
from pathlib import Path

from scripts.ether_cards import ROOT, dossier, normalize

HANDS = (6, 5, 4, 3)


def read_json(path):
    return json.loads(Path(path).read_text(encoding="utf-8-sig"))


def integer(value):
    if isinstance(value, dict):
        value = value["parsedValue"]
    if isinstance(value, bool) or int(value) != float(value) or int(value) < 1:
        raise ValueError(f"Quantidade inválida: {value}")
    return int(value)


def load_deck(path):
    data = read_json(path)
    if isinstance(data, list):
        data = {"cards": data}
    if "cards" not in data and len(data) == 1:
        data = next(iter(data.values()))
    if not data.get("cards"):
        raise ValueError("Escolha um único deck com a lista cards preenchida.")
    catalog = read_json(ROOT / "jsons/todas-cartas.json")["cards"]
    updates = read_json(ROOT / "jsons/ether-updates.json")
    entries = data["cards"]
    keys = [row.get("card_id") or row.get("id") or row["name"] for row in entries]
    records = dossier(catalog, updates, keys)
    if records["conferir_edicao"]:
        raise ValueError(f'Informe card_id para {records["conferir_edicao"]}')
    deck = {}
    for key, row in zip(keys, entries):
        matches = [r for r in records["registros"] if r["carta"]["id"] == key
                   or normalize(r["carta"]["name"]) == normalize(key)]
        if len(matches) != 1:
            raise ValueError(f"Informe o ID exato para {key}")
        record = matches[0]
        card = record["carta"]
        item = deck.setdefault(card["id"], dict(card, quantity=0, updates=record["orientacoes"]))
        item["quantity"] += integer(row.get("quantity", 1))
        if row.get("level") and not card.get("level"):
            item["level"] = row["level"]
        if row.get("role"):
            item["role"] = row["role"]
    for card in deck.values():
        if category(card) == "Nível a confirmar":
            raise ValueError(f"Confira a arte e informe level para {card['name']}")
    total = sum(c["quantity"] for c in deck.values())
    expected = data.get("card_count", data.get("total_cards", total))
    if integer(expected) != total or not 36 <= total <= 60:
        raise ValueError(f"Total calculado {total}, declarado {expected}. Confira a lista de 36 a 60.")
    return data, list(deck.values())


def category(card):
    if card["type"] == "Criatura":
        return card.get("level") or "Nível a confirmar"
    return card["type"].split("/")[0]


def composition(cards):
    counts = Counter()
    for card in cards:
        counts[category(card)] += card["quantity"]
    return counts


def groups_for(cards, event):
    """Cada grupo define uma condição mínima. Todas devem valer na mesma mão."""
    groups = []
    for rule in event["all"]:
        ids = set()
        for key in rule["any"]:
            found = {c["id"] for c in cards if c["id"] == key or normalize(c["name"]) == normalize(key)}
            if not found:
                raise ValueError(f"Carta ausente do deck: {key}")
            ids.update(found)
        if not ids:
            raise ValueError("Grupo vazio")
        groups.append((ids, integer(rule.get("min", 1))))
    if not groups:
        raise ValueError("Evento sem condições")
    return groups


def probabilities(cards, groups):
    # Uma cópia pode cumprir vários requisitos. Agrupe por vetor de pertinência
    # e conte subconjuntos possíveis sem repor nem duplicar a carta física.
    buckets = Counter()
    target = tuple(limit for _, limit in groups)
    for card in cards:
        membership = tuple(card["id"] in ids for ids, _ in groups)
        buckets[membership] += card["quantity"]
    states = {(0, (0,) * len(groups)): 1}
    for membership, copies in buckets.items():
        following = Counter()
        for (used, hits), ways in states.items():
            for take in range(min(copies, max(HANDS) - used) + 1):
                new_hits = tuple(min(limit, hit + take * included)
                                 for hit, included, limit in zip(hits, membership, target))
                following[used + take, new_hits] += ways * comb(copies, take)
        states = following
    total = sum(buckets.values())
    return [Fraction(states.get((n, target), 0), comb(total, n)) for n in HANDS]


def percent(value):
    return f"{100 * float(value):.2f}%".replace(".", ",")


def probability_rows(cards, events):
    rows = [["Evento por mão"] + [f"{n} cartas" for n in HANDS]]
    nv1 = {c["id"] for c in cards if category(c) == "NV1"}
    defaults = [("Ao menos uma NV1", [(nv1, 1)]), ("Ao menos duas NV1", [(nv1, 2)])]
    custom = [(event["label"], groups_for(cards, event)) for event in events]
    if not custom:
        custom = [(c["name"], [({c["id"]}, 1)]) for c in cards]
    for label, groups in defaults + custom:
        rows.append([label] + [percent(p) for p in probabilities(cards, groups)])
    return rows
