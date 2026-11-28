import { expect, test } from "vitest";
import type { Deck } from "../src/decks.js";
import { openMatch } from "../src/engine/index.js";

function startCycle() {
  const deck: Deck = {
    name: "Preparação",
    size: 36,
    entries: Array.from({ length: 36 }, (_, index) => ({
      card: { id: String(index), name: `Terreno ${index}`, type: "Terreno" },
      quantity: 1,
    })),
  };
  const sessions = openMatch([deck, deck], 42);
  sessions[0].prepare({ type: "manter" });
  const { initiative } = sessions[1].prepare({ type: "manter" });
  const first = sessions[initiative];
  const second = sessions[1 - initiative];
  first.prepare({ type: "baixar", placement: "apoio", handIndices: [1] });
  second.prepare({ type: "encerrar" });
  first.prepare({ type: "encerrar" });
  return { first, second, initiative };
}

test("§6: compra uma vez, reinicia o limite e mantém o número até ambos passarem", () => {
  const { first, second, initiative } = startCycle();
  const before = first.observeSetup();
  expect(before).toMatchObject({ turn: 1, legalTurnActions: ["comprar"], turnEvents: [] });
  expect(() => second.prepare({ type: "comprar" })).toThrow();
  const preparation = first.prepare({ type: "comprar" });
  expect(preparation.hand).toHaveLength(before.hand.length + 1);
  expect(preparation.turnEvents).toEqual([{ type: "inicio", player: initiative, turn: 1 }]);
  expect(() => first.prepare({ type: "comprar" })).toThrow();
  expect(first.observeSetup()).toEqual(preparation);
  const placement = first.prepare({ type: "baixar", placement: "apoio", handIndices: [1] });
  expect(() => first.prepare({ type: "baixar", placement: "apoio", handIndices: [1] })).toThrow();
  expect(first.observeSetup()).toEqual(placement);
  expect(first.prepare({ type: "passar" })).toMatchObject({
    phase: "transicao", turn: 1, activePlayer: 1 - initiative,
    ownField: { terrain: { turnsInField: 1 } },
  });
  expect(second.observeSetup().legalTurnActions).toEqual(["iniciar"]);
  expect(() => second.prepare({ type: "comprar" })).toThrow();
  second.prepare({ type: "iniciar" });
  second.prepare({ type: "comprar" });
  expect(second.prepare({ type: "passar" })).toMatchObject({
    phase: "transicao", turn: 2, activePlayer: initiative,
    turnEvents: [
      { type: "inicio", player: initiative, turn: 1 },
      { type: "fim", player: initiative, turn: 1 },
      { type: "inicio", player: 1 - initiative, turn: 1 },
      { type: "fim", player: 1 - initiative, turn: 1 },
    ],
  });
  first.prepare({ type: "iniciar" });
  expect(first.prepare({ type: "comprar" }).placements).not.toHaveLength(0);
});

test("§§1 e 6: registra a tentativa de compra vazia sem emitir início", () => {
  const { first, second, initiative } = startCycle();
  for (let turn = 1; turn <= 30; turn++) {
    if (turn > 1) first.prepare({ type: "iniciar" });
    first.prepare({ type: "comprar" });
    first.prepare({ type: "passar" });
    second.prepare({ type: "iniciar" });
    second.prepare({ type: "comprar" });
    second.prepare({ type: "passar" });
  }
  first.prepare({ type: "iniciar" });
  const before = first.observeSetup();
  const after = first.prepare({ type: "comprar" });
  expect(after).toMatchObject({ phase: "baralho-vazio", activePlayer: null, hand: before.hand });
  expect(after.turnEvents.slice(before.turnEvents.length)).toEqual([
    { type: "compra-sem-carta", player: initiative, turn: 31 },
  ]);
});
