import { expect, test } from "vitest";
import { loadInitialDecks, type Deck } from "../src/decks.js";
import { openMatch } from "../src/engine/index.js";

test("§§3–5: define a iniciativa, alterna a preparação e protege cartas viradas para baixo", async () => {
  const decks = await loadInitialDecks();
  const players = openMatch(decks, 42);
  const initial = players[0].observeSetup();
  expect(initial.rolls).toEqual(openMatch(decks, 42)[0].observeSetup().rolls);
  expect(initial.rolls.every((roll) => roll >= 1 && roll <= 6)).toBe(true);
  expect(initial.rolls[initial.initiative]).toBeGreaterThan(initial.rolls[1 - initial.initiative]);

  const first = players[initial.initiative];
  const second = players[1 - initial.initiative];
  expect(first.prepare({ type: "manter" }).phase).toBe("mulligan");
  expect(second.prepare({ type: "manter" }).activePlayer).toBe(initial.initiative);
  expect(() => second.prepare({ type: "encerrar" })).toThrow();
  const before = first.observeSetup();
  expect(() => first.prepare({ type: "comprar" })).toThrow();
  expect(() => first.prepare({ type: "atacar" })).toThrow();
  expect(first.observeSetup()).toEqual(before);

  const player = players[0];
  const opponent = players[1];
  if (initial.initiative === 1) opponent.prepare({ type: "encerrar" });
  player.prepare({ type: "baixar", placement: "nv1", handIndices: [4] });
  if (initial.initiative === 0) {
    expect(player.observeSetup().activePlayer).toBe(1);
    opponent.prepare({ type: "encerrar" });
  }
  expect(player.observeSetup().ownField.creatures[0]).toMatchObject({
    name: "Protetor das Matas", faceUp: true, turnsInField: 0,
  });
  player.prepare({ type: "baixar", placement: "evolucao", handIndices: [4] });
  expect(opponent.observeSetup().opponentField.creatures[1]).toEqual({ faceUp: false, turnsInField: 0 });
  player.prepare({ type: "baixar", placement: "apoio", handIndices: [1] });
  expect(opponent.observeSetup().opponentField.support[0]).toEqual({ faceUp: false, turnsInField: 0 });
  expect(() => player.prepare({ type: "baixar", placement: "apoio", handIndices: [1] })).toThrow("Categoria já usada");
  expect(() => player.mulligan()).toThrow("Mão inicial já confirmada");
  expect(player.prepare({ type: "encerrar" })).toMatchObject({
    phase: "turno-um", activePlayer: initial.initiative, pendingEffects: 1,
  });
});

const supportTypes = ["Efeito de ativação", "Armadilha", "Terreno/Noite", "Selos", "Pilha"];

test.each(supportTypes.flatMap((first) => supportTypes.map((second) => [first, second] as const)))(
  "§5 e 05.03: baixar %s impede baixar %s na mesma preparação",
  (first, second) => {
    const deck: Deck = {
      name: "Teste de apoio",
      size: 36,
      entries: Array.from({ length: 36 }, (_, index) => ({
        quantity: 1,
        card: {
          id: String(index),
          name: `Carta ${index}`,
          type: index === 5 ? first : index === 10 ? second : "Criatura",
        },
      })),
    };
    const [player, opponent] = openMatch([deck, deck], 42);
    player.prepare({ type: "manter" });
    opponent.prepare({ type: "manter" });
    opponent.prepare({ type: "encerrar" });
    const target = first.startsWith("Terreno") || first === "Pilha" ? "oponente" : "proprio";
    player.prepare({ type: "baixar", placement: "apoio", handIndices: [1], target });
    const afterFirst = player.observeSetup();
    expect(afterFirst.placements).toEqual([]);
    expect(() => player.prepare({ type: "baixar", placement: "apoio", handIndices: [1] }))
      .toThrow("Categoria já usada");
    expect(player.observeSetup()).toEqual(afterFirst);
  },
);

test("§5: aceita até três Instantâneas de mesmo nome em uma única jogada", () => {
  const deck: Deck = {
    name: "Teste",
    size: 36,
    entries: [
      { card: { id: "a", name: "Instantânea A", type: "Efeito Instantâneo" }, quantity: 18 },
      { card: { id: "b", name: "Instantânea B", type: "Efeito Instantâneo" }, quantity: 18 },
    ],
  };
  const players = openMatch([deck, deck], 42);
  players[0].prepare({ type: "manter" });
  const { initiative } = players[1].prepare({ type: "manter" });
  const player = players[initiative];
  const before = player.observeSetup();
  const firstName = before.hand[0].name;
  const matching = before.hand.flatMap(({ name }, i) => name === firstName ? [i + 1] : []);
  const distinct = before.hand.findIndex(({ name }) => name !== firstName) + 1;
  expect(distinct).toBeGreaterThan(0);
  expect(() => player.prepare({ type: "baixar", placement: "instantanea", handIndices: [1, distinct] })).toThrow();
  expect(() => player.prepare({ type: "baixar", placement: "instantanea", handIndices: [1, 2, 3, 4] })).toThrow();
  expect(player.observeSetup()).toEqual(before);
  const batch = matching.slice(0, 3);
  expect(player.prepare({ type: "baixar", placement: "instantanea", handIndices: batch })).toMatchObject({
    pendingEffects: batch.length,
  });
});
