import { expect, test } from "vitest";
import type { Deck } from "../src/decks.js";
import { openMatch } from "../src/engine/index.js";

function fixture(prefix: string): Deck {
  return {
    name: prefix,
    size: 36,
    entries: Array.from({ length: 36 }, (_, index) => ({
      quantity: 1,
      card: { id: `${prefix}${index}`, name: `${prefix}${index}`, type: "Criatura" },
    })),
  };
}

const decks = [fixture("A"), fixture("B")] as const;

test("abre duas mãos de seis cartas e expõe apenas a visão de cada jogador", () => {
  const [a, b] = openMatch(decks, 42);
  expect(a.observe()).toEqual({
    deckName: "A",
    hand: ["A5", "A10", "A4", "A17", "A14", "A6"].map((id) => ({ id, name: id })),
    mulligansRemaining: 3,
    legalActions: ["mulligan"],
  });
  expect(b.observe().hand).toHaveLength(6);
  expect(b.observe().hand.every(({ id }) => id.startsWith("B"))).toBe(true);
});

test("§4 e 04.02: devolve a mão, reembaralha e compra 5, 4 e 3 cartas", () => {
  const [a, b] = openMatch(decks, 42);
  const other = b.observe();
  const hands = Array.from({ length: 3 }, () => a.mulligan().hand.map(({ id }) => id));
  expect(hands).toEqual([
    ["A8", "A7", "A9", "A24", "A14"],
    ["A12", "A26", "A14", "A6"],
    ["A27", "A21", "A13"],
  ]);
  const final = a.observe();
  expect(final.legalActions).toEqual([]);
  expect(final.mulligansRemaining).toBe(0);
  expect(() => a.mulligan()).toThrow("Limite de 3 mulligans");
  expect(a.observe()).toEqual(final);
  expect(b.observe()).toEqual(other);
});

test("a mesma semente e as mesmas ações reproduzem as compras", () => {
  const [a] = openMatch(decks, 137);
  const [b] = openMatch(decks, 137);
  expect(a.observe()).toEqual(b.observe());
  expect(a.mulligan()).toEqual(b.mulligan());
});
