import { describe, expect, test } from "vitest";
import { loadInitialDecks, parseCatalog, parseDeck } from "../src/decks.js";

const catalog = parseCatalog({ cards: [
  { id: "pilha", name: "Ossos", type: "Pilha" },
  { id: "a", name: "Criatura A", type: "Criatura" },
  { id: "a-variant", name: "Criatura A", type: "Criatura" },
] });

function deck(...cards: { card_id: string; quantity: unknown }[]) {
  return { 0: { name: "Teste", cards } };
}

describe("validação de baralhos", () => {
  test.each([36, 60])("aceita %i cartas e a exceção de Pilhas", (quantity) => {
    expect(parseDeck(deck({ card_id: "pilha", quantity }), catalog).size).toBe(quantity);
  });
  test.each([35, 61])("rejeita %i cartas", (quantity) => {
    expect(() => parseDeck(deck({ card_id: "pilha", quantity }), catalog)).toThrow("36 e 60");
  });
  test("soma cópias por nome quando o catálogo usa IDs diferentes", () => {
    const entries = [{ card_id: "pilha", quantity: 33 }, { card_id: "a", quantity: 2 }];
    expect(parseDeck(deck(...entries, { card_id: "a-variant", quantity: 1 }), catalog).size).toBe(36);
    expect(() => parseDeck(deck(...entries, { card_id: "a-variant", quantity: 2 }), catalog))
      .toThrow("três cópias");
  });
  test.each([0, -1, 1.5, "2", { parsedValue: null }])("rejeita quantidade inválida %j", (quantity) => {
    expect(() => parseDeck(deck({ card_id: "a", quantity }), catalog)).toThrow("Quantidade inválida");
  });
  test("rejeita carta que não consta no catálogo", () => {
    expect(() => parseDeck(deck({ card_id: "ausente", quantity: 1 }), catalog)).toThrow("ausente");
  });
  test("carrega os dois exports originais e resolve as cartas", async () => {
    const decks = await loadInitialDecks();
    expect(decks.map(({ name, size, entries }) => [name, size, entries.length])).toEqual([
      ["Novo delírio", 36, 19],
      ["NecroLock", 36, 19],
    ]);
    expect(decks[0].entries[0].card.name).toBe("Véu da Guardiã");
    expect(decks[1].entries[0].card.name).toBe("Irradis, Mãe Cadavérica");
  });
});
