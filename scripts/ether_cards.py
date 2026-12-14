"""Consulta o catálogo e verifica os comunicados públicos sem executar JavaScript."""
import argparse
import hashlib
import json
from pathlib import Path
import re
import sys
import unicodedata
from urllib.request import urlopen

ROOT = Path(__file__).resolve().parents[1]
SOURCE = "https://ethertcg.com.br/Updates"


def normalize(text):
    plain = unicodedata.normalize("NFKD", text.casefold())
    return "".join(char for char in plain if char.isalnum())


def read_public_page():
    with urlopen(SOURCE, timeout=25) as response:
        page = response.read().decode()
    asset = re.search(r'src="(/assets/index-[\w-]+\.js)"', page)
    if not asset:
        raise ValueError("Aplicação da página não localizada")
    with urlopen("https://ethertcg.com.br" + asset[1], timeout=30) as response:
        return response.read().decode()


def notices(source):
    # A página publica as fichas em uma lista literal. Interromper se o formato mudar.
    matches = re.findall(r'\[\{name:"[^"]+",image:"[^"]+",explanation:.*?\}\]', source, re.S)
    if len(matches) != 1:
        raise ValueError("Lista oficial ausente ou ambígua")
    rows = matches[0][1:-1].split("},{")
    result = {}
    for row in rows:
        item = re.fullmatch(r'name:"([^"]+)",image:"([^"]+)",explanation:(["`])(.+)\3',
                            row.removeprefix("{").removesuffix("}"), re.S)
        if not item or item[1] in result:
            raise ValueError("Comunicado ilegível ou duplicado")
        result[item[1]] = hashlib.sha256(row.strip("{}").encode()).hexdigest()
    if "As atualizações serão listadas em breve." not in source:
        raise ValueError("Revisar também a aba Atualizações")
    return result


def verify(data):
    current = notices(read_public_page())
    known = {item["titulo"]: item["sha256"] for item in data["comunicados"]}
    changes = sorted(key for key in current.keys() | known.keys() if current.get(key) != known.get(key))
    if changes:
        raise ValueError("Revisar inclusões, alterações ou remoções: " + ", ".join(changes))
    print(f"{len(current)} comunicados conferidos em {SOURCE}", file=sys.stderr)


def dossier(cards, data, queries):
    by_id = {card["id"]: card for card in cards}
    if len(cards) != len(by_id):
        raise ValueError("IDs duplicados no catálogo")
    names = {}
    for card in cards:
        names.setdefault(normalize(card["name"]), set()).add(card["id"])
    rules = {}
    for item in data["comunicados"]:
        for name in item["cartas"]:
            key = normalize(name)
            if key not in names:
                raise ValueError("Vínculo de atualização ausente: " + name)
            rules.setdefault(key, []).append(item["aplicacao"])
        if len(item["cartas"]) == 1 or item["titulo"] == "Naiá":
            names.setdefault(normalize(item["titulo"]), set()).update(names[normalize(item["cartas"][0])])
    selected = set()
    ambiguous = []
    for query in queries:
        if query in by_id:
            selected.add(query)
            continue
        ids = names.get(normalize(query))
        if not ids:
            raise ValueError("Carta não encontrada: " + query)
        if len(ids) > 1:
            ambiguous.append(query)
        selected.update(ids)
    result = []
    for card in cards:
        if queries and card["id"] not in selected:
            continue
        fields = {k: v for k, v in card.items() if v not in (None, "") and k not in
                  ("created_by", "created_by_id", "created_date")}
        result.append({"carta": fields, "orientacoes": rules.get(normalize(card["name"]), [])})
    return {"fonte": SOURCE, "revisao_local": data["consulta"], "conferir_edicao": ambiguous,
            "total": len(result), "com_additional_info": sum(bool(r["carta"].get("additional_info")) for r in result),
            "com_orientacao": sum(bool(r["orientacoes"]) for r in result), "registros": result}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Verificar a página oficial agora")
    parser.add_argument("--deck", type=Path, help="Exportação JSON com cards[].card_id ou name")
    parser.add_argument("--all", action="store_true", help="Incluir o catálogo inteiro")
    parser.add_argument("nomes", nargs="*", help="Nomes completos ou IDs")
    args = parser.parse_args()
    data = json.loads((ROOT / "jsons/ether-updates.json").read_text(encoding="utf8"))
    if args.check:
        verify(data)
    queries = args.nomes
    if args.deck:
        entries = json.loads(args.deck.read_text(encoding="utf8"))["cards"]
        if not entries:
            raise ValueError("Deck vazio")
        queries.extend(c.get("card_id") or c.get("name") or c["id"] for c in entries)
    if queries or args.all:
        cards = json.loads((ROOT / "jsons/todas-cartas.json").read_text(encoding="utf8"))["cards"]
        print(json.dumps(dossier(cards, data, [] if args.all else queries), ensure_ascii=False, indent=2))
    elif not args.check:
        parser.error("Informe --check, --all, --deck ou nomes de cartas")


if __name__ == "__main__":
    try:
        main()
    except (OSError, ValueError, KeyError) as error:
        sys.exit(f"Consulta incompleta: {error}. Conferir manualmente em {SOURCE}")
