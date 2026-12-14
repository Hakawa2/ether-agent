"""Gera o guia completo ou apenas a página de estatísticas."""
import argparse
from io import BytesIO
from pathlib import Path
from tempfile import TemporaryDirectory
from urllib.request import urlopen

from reportlab.lib.colors import HexColor
from reportlab.lib.utils import ImageReader, simpleSplit
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen.canvas import Canvas

from scripts.ether_cards import ROOT
from scripts.ether_stats import category, composition, load_deck, percent, probability_rows

WIDTH, HEIGHT = 520, 744
INK, BLUE, GOLD = "#052736", "#006880", "#FFD080"
PAPER, WHITE = "#FAF9F5", "#FFFFFF"
PALETTE = ["#006880", "#D97135", "#815DA9", "#138B71", "#C64360", "#CF9B24",
           "#3855A1", "#794627", "#538542", "#903571", "#507582", "#202434", "#997942"]


def register_fonts():
    fonts = {"Body": "dm-sans/DMSans_400Regular", "Bold": "dm-sans/DMSans_700Bold",
             "Heading": "barlow-condensed/BarlowCondensed_700Bold"}
    for name, filename in fonts.items():
        pdfmetrics.registerFont(TTFont(name, str(ROOT / "scripts/fonts" / (filename + ".ttf"))))


def art(card, folder):
    for extension in ("jpg", "png", "webp", "jpeg"):
        path = folder / f"{card['id']}.{extension}"
        if path.is_file():
            return ImageReader(str(path))
    url = card["image_url"]
    if not url.startswith("https://"):
        raise ValueError(f"Use arte local para {card['name']}")
    with urlopen(url, timeout=30) as response:
        return ImageReader(BytesIO(response.read()))


class Report:
    def __init__(self, buffer, spec, cards, folder):
        register_fonts()
        self.pdf = Canvas(buffer, pagesize=(WIDTH, HEIGHT), invariant=1)
        self.title = spec.get("title") or spec.get("deck_name") or spec.get("name") or "Éther TCG"
        self.pdf.setTitle("Análise do deck " + self.title)
        self.footer = spec.get("author") or "ÉTHER TCG     /     ERAS MÍSTICAS"
        self.cards = cards
        self.total = sum(c["quantity"] for c in cards)
        self.folder = folder
        self.images = {}
        self.y = 0
        self.section = None

    def box(self, x, top, width, height, color):
        self.pdf.setFillColor(HexColor(color))
        self.pdf.rect(x, HEIGHT - top - height, width, height, stroke=0, fill=1)

    def text(self, x, top, value, size=11, font="Body", color=INK, width=452):
        value = str(value)
        measured = pdfmetrics.stringWidth(value, font, size)
        if measured > width:
            size *= width / measured
        if size < 8:
            raise ValueError(f"Texto longo demais para o espaço: {value}")
        self.pdf.setFont(font, size)
        self.pdf.setFillColor(HexColor(color))
        self.pdf.drawString(x, HEIGHT - top, value)

    def card(self, key, x, top, width, angle=0):
        matches = [c for c in self.cards if key in (c["id"], c["name"])]
        if len(matches) != 1:
            raise ValueError(f"Verifique a carta ou especifique o ID: {key}")
        card = matches[0]
        if key not in self.images:
            self.images[key] = art(card, self.folder)
        height = width * 800 / 587
        self.pdf.saveState()
        self.pdf.translate(x + width / 2, HEIGHT - top - height / 2)
        self.pdf.rotate(angle)
        mask = self.pdf.beginPath()
        mask.roundRect(-width / 2, -height / 2, width, height, width * .045)
        self.pdf.clipPath(mask, stroke=0)
        self.pdf.drawImage(self.images[key], -width / 2, -height / 2, width, height, mask="auto")
        self.pdf.restoreState()
        return card["name"]

    def cover(self, keys, label):
        if len(keys) != 3:
            raise ValueError("A capa exige três cartas.")
        self.box(0, 0, WIDTH, HEIGHT, INK)
        self.text(34, 46, "ÉTHER TCG     /     ERAS MÍSTICAS", 10, "Bold", GOLD)
        self.text(365, 46, label, 10, "Bold", WHITE, 121)
        self.box(34, 62, 452, 2, BLUE)
        self.text(33, 115, "Análise do deck", 27, "Heading", GOLD)
        self.text(30, 192, self.title, 74, "Heading", WHITE)
        creatures = sum(c["quantity"] for c in self.cards if c["type"] == "Criatura")
        counts = f"{self.total} cartas    /    {creatures} criaturas    /    {self.total-creatures} cartas de suporte"
        self.text(34, 231, counts, 12, "Bold", WHITE)
        left = self.card(keys[0], 26, 333, 177, 10)
        right = self.card(keys[2], 317, 333, 177, -10)
        center = self.card(keys[1], 151, 275, 218)
        self.text(34, 633, "     /     ".join([left, center, right]), 11, "Bold", WHITE)
        self.box(34, 669, 452, 1, BLUE)
        self.text(34, 703, self.footer, 11, "Bold", GOLD)
        self.pdf.showPage()

    def page(self, tag, title, continuation=False):
        if self.section:
            self.pdf.showPage()
        self.section = tag, title
        number = str(self.pdf.getPageNumber())
        self.pdf.bookmarkPage(number)
        heading = title + ("  •  continuação" if continuation else "")
        self.pdf.addOutlineEntry(heading, number)
        self.box(0, 0, WIDTH, HEIGHT, PAPER)
        self.box(34, 29, 452, 2, BLUE)
        self.text(34, 49, "ÉTHER TCG    /    " + self.title.upper(), 9, "Bold", BLUE, 320)
        self.text(369, 49, tag.upper(), 9, "Bold", BLUE, 117)
        self.text(34, 94, heading, 36, "Heading")
        self.box(34, 701, 452, 1, "#A8CACA")
        self.text(34, 721, self.footer, 8, "Bold", BLUE, 412)
        self.text(469, 722, number.zfill(2), 10, "Bold", BLUE)
        self.y = 111

    def reserve(self, height):
        if height > 581:
            raise ValueError("Divida o bloco de texto em partes menores.")
        if self.y + height > 692:
            self.page(*self.section, continuation=True)

    def paragraph(self, text, note=False):
        font = "Bold" if note else "Body"
        lines = simpleSplit(text, font, 10.6, 424 if note else 452)
        height = 14 * len(lines) + (18 if note else 0)
        self.reserve(height)
        if note:
            self.box(34, self.y, 452, height, INK)
            self.y += 9
        for line in lines:
            self.text(47 if note else 34, self.y + 11, line, 10.6, font, GOLD if note else INK,
                      424 if note else 452)
            self.y += 14
        self.y += 17 if note else 8

    def table(self, rows, widths):
        header = rows[0]
        for index, row in enumerate(rows):
            if len(row) != len(widths):
                raise ValueError(f"Linha incompleta: {row}")
            cells = []
            for column, (value, width) in enumerate(zip(row, widths)):
                font = "Bold" if not column or not index else "Body"
                size = min(10, 10 * (width - 12) / max(1, pdfmetrics.stringWidth(str(value), font, 10)))
                if size < 8.5:
                    size = 9
                cells.append((simpleSplit(str(value), font, size, width-12), font, size))
            height = 10 + 12 * max(len(lines) for lines, _, _ in cells)
            if height > 540:
                raise ValueError("Divida a linha da tabela em linhas menores.")
            if self.y + height + (22 if index == 0 else 0) > 692:
                self.page(*self.section, continuation=True)
                if index:
                    self.table([header], widths)
            color = "#DFEFF1" if index % 2 else "#EFF5F4"
            self.box(34, self.y, 452, height, color if index else INK)
            x = 40
            for (lines, font, size), width in zip(cells, widths):
                for line_number, line in enumerate(lines):
                    self.text(x, self.y + 14.5 + line_number * 12, line, size, font,
                              INK if index else WHITE, width - 12)
                x += width
            self.y += height
        self.y += 9

    def inventory(self):
        for creatures in (True, False):
            rows = [["Qtd.", "Criaturas" if creatures else "Suporte",
                     "Nível" if creatures else "Tipo", "Prioridade"]]
            for card in self.cards:
                if (card["type"] == "Criatura") == creatures:
                    rows.append([card["quantity"], card["name"], category(card), card["role"]])
            if len(rows) > 1:
                self.table(rows, [36, 134, 48, 234] if creatures else [36, 126, 87, 203])

    def statistics(self, events):
        self.page("Mulligan", "Composição e probabilidades")
        counts = composition(self.cards)
        self.paragraph(f"{self.total} cartas no baralho. Cada fatia representa as cópias de uma categoria.")
        height = max(163, 20 * len(counts))
        center = self.y + height / 2
        angle = 90
        for i, (name, count) in enumerate(counts.most_common()):
            share = count / self.total
            color = PALETTE[i % len(PALETTE)]
            self.pdf.setFillColor(HexColor(color))
            self.pdf.setStrokeColor(HexColor(PAPER))
            self.pdf.wedge(44, HEIGHT-center-75, 194, HEIGHT-center+75, angle, -360 * share, fill=1)
            angle -= 360 * share
            y = center + 20 * (i - len(counts)/2) + 13
            self.box(221, y-9, 10, 10, color)
            self.text(240, y, name, 10, "Bold", INK, 138)
            self.text(388, y, count, 10, "Bold")
            self.text(426, y, percent(share), 10, "Body")
        self.y += height + 14
        self.table(probability_rows(self.cards, events), [204, 62, 62, 62, 62])
        self.paragraph("Probabilidades por mão, sem reposição. Em cada mulligan, devolva a mão inteira e reembaralhe. As colunas representam novas mãos, sem acumular tentativas.", True)

    def block(self, block):
        if "cards" in block:
            keys = block["cards"]
            if not 1 <= len(keys) <= 2:
                raise ValueError("Use uma ou duas cartas por bloco.")
            x = 136 + 33 * (len(keys) - 1)
            lines = simpleSplit(block["text"], "Body", 10.4, 486-x)
            height = max(146, 40 + 14 * len(lines))
            self.reserve(height)
            for i, key in enumerate(keys):
                self.card(key, 34 + i * 33, self.y + 7 + 10*i, 86)
            self.text(x, self.y+19, block["heading"], 18, "Heading", BLUE, 486-x)
            for i, line in enumerate(lines):
                self.text(x, self.y+40+i*14, line, 10.4, width=486-x)
            self.y += height
        elif "table" in block:
            widths = {2: [99, 353], 3: [126, 88, 238]}
            self.table(block["table"], widths[len(block["table"][0])])
        elif "heading" in block:
            self.reserve(65)
            self.text(34, self.y+18, block["heading"], 19, "Heading", BLUE)
            self.y += 26
        elif "note" in block:
            self.paragraph(block["note"], True)
        else:
            self.paragraph(block["text"])

    def guide(self, spec):
        self.cover(spec["cover"], spec.get("label", "NACIONAL"))
        self.page("Composição", spec["plan"])
        self.paragraph(spec["intro"])
        self.inventory()
        self.paragraph(spec["summary"], True)
        self.statistics(spec.get("events", []))
        for page in spec["pages"]:
            self.page(page["tag"], page["title"])
            self.paragraph(page["intro"])
            for block in page["blocks"]:
                self.block(block)
        self.reserve(50)
        self.text(34, self.y+14, "Fontes e conferência", 15, "Heading", BLUE)
        self.y += 20
        self.paragraph(spec["sources"])
        self.reserve(18)
        self.text(34, self.y+11, "Atualizações oficiais do Éther TCG  ›", 10, "Bold", BLUE)
        self.pdf.linkURL("https://ethertcg.com.br/Updates", (34, HEIGHT-self.y-15, 250, HEIGHT-self.y))


def generate(path, output, folder, stats=False):
    spec, cards = load_deck(path)
    buffer = BytesIO()
    report = Report(buffer, spec, cards, folder)
    if stats:
        report.statistics(spec.get("events", []))
    else:
        report.guide(spec)
    report.pdf.save()
    with TemporaryDirectory(dir=output.parent) as temp:
        file = Path(temp) / "report.pdf"
        file.write_bytes(buffer.getvalue())
        file.replace(output)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("input", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("--art", type=Path, default=Path("art"))
    parser.add_argument("--stats", action="store_true")
    args = parser.parse_args()
    if args.output.suffix.lower() != ".pdf" or args.output.resolve() == args.input.resolve():
        parser.error("Escolha um arquivo PDF de saída distinto da entrada.")
    try:
        generate(args.input, args.output, args.art, args.stats)
    except (KeyError, ValueError, OSError, TypeError) as error:
        parser.error(f"Confira a entrada e os arquivos de arte: {error}")


if __name__ == "__main__":
    main()
