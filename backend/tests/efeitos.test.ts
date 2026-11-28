import { expect, test } from "vitest";
import { loadInitialDecks, type Deck } from "../src/decks.js";
import { canActivateSupport, resolveWindow } from "../src/engine/effects.js";
import { openMatch } from "../src/engine/index.js";

test("Colecionador #197 cria Ossos antes do efeito de entrada do Ogro #274", async () => {
  const decks = await loadInitialDecks();
  const collector = decks[1].entries.find(({ card }) => card.number === "197")!.card;
  const ogre = decks[1].entries.find(({ card }) => card.number === "274")!.card;
  const fixture: Deck = { name: "Ossos", size: 36, entries: Array.from({ length: 36 }, (_, index) => ({
    quantity: 1, card: index === 5 ? collector : ogre,
  })) };
  const [a, b] = openMatch([fixture, decks[0]], 42);
  a.prepare({ type: "manter" });
  b.prepare({ type: "manter" });
  b.prepare({ type: "encerrar" });
  expect(a.prepare({ type: "baixar", placement: "nv1", handIndices: [1] }).ownField.createdBones).toBe(0);
  a.prepare({ type: "encerrar" });
  b.prepare({ type: "comprar" });
  b.prepare({ type: "passar" });
  a.prepare({ type: "iniciar" });
  a.prepare({ type: "comprar" });
  const after = a.prepare({ type: "baixar", placement: "nv1", handIndices: [1] });
  expect(after.ownField.createdBones).toBe(2);
  expect(after.resolvedEntryEffects).toEqual([collector.name, ogre.name]);
});

test("Ogro dos Crânios #274 cria um marcador de Ossos sem consumir a colocação de apoio", async () => {
  const decks = await loadInitialDecks();
  const ogre = decks[1].entries.find(({ card }) => card.number === "274")!.card;
  const terrain = decks[1].entries.find(({ card }) => card.number === "291")!.card;
  const fixture: Deck = {
    name: "Ossos", size: 36,
    entries: Array.from({ length: 36 }, (_, index) => ({
      card: index === 5 ? ogre : terrain, quantity: 1,
    })),
  };
  const [a, b] = openMatch([fixture, decks[1]], 42);
  a.prepare({ type: "manter" });
  b.prepare({ type: "manter" });
  b.prepare({ type: "encerrar" });
  const opened = a.prepare({ type: "baixar", placement: "nv1", handIndices: [1] });
  expect(opened.ownField.createdBones).toBe(1);
  expect(b.observeSetup().opponentField.createdBones).toBe(1);
  expect(opened.ownField.support).toEqual([null, null, null, null]);
  expect(a.prepare({ type: "baixar", placement: "apoio", handIndices: [1] }).ownField.terrain?.name)
    .toBe(terrain.name);
});

test("Eco do Vazio #236 rejeita escolha inválida e preserva DEPOIS sem alvo restante", async () => {
  const [a, b] = openMatch(await loadInitialDecks(), 42);
  a.prepare({ type: "manter" });
  b.prepare({ type: "manter" });
  b.prepare({ type: "encerrar" });
  a.prepare({ type: "baixar", placement: "nv1", handIndices: [4] });
  a.prepare({ type: "baixar", placement: "apoio", handIndices: [2] });
  a.prepare({ type: "encerrar" });
  b.prepare({ type: "comprar" });
  b.prepare({ type: "passar" });
  const before = a.observeSetup();
  expect(() => a.prepare({
    type: "ativar-vazio", slot: 1, send: { zone: "criatura", slot: 1 }, boostSlot: 1,
  })).toThrow("permaneça");
  expect(a.observeSetup()).toEqual(before);
  expect(a.prepare({ type: "ativar-vazio", slot: 1, send: { zone: "criatura", slot: 1 } }).ownField)
    .toMatchObject({ ether: ["Protetor das Matas"], discard: ["Eco do Vazio"], creatures: [null, null, null, null] });
});

test("Homem do Saco #379 pode descartar uma criatura no turno adversário depois da compra", async () => {
  const [a, b] = openMatch(await loadInitialDecks(), 42);
  a.prepare({ type: "manter" });
  b.prepare({ type: "manter" });
  b.prepare({ type: "baixar", placement: "nv1", handIndices: [4] });
  a.prepare({ type: "baixar", placement: "apoio", handIndices: [6] });
  b.prepare({ type: "encerrar" });
  a.prepare({ type: "encerrar" });
  const action = { type: "ativar", slot: 1, targetSide: "oponente", targetSlot: 1 } as const;
  expect(() => a.prepare(action)).toThrow("janela");
  b.prepare({ type: "comprar" });
  expect(a.observeSetup().trapChoices[0]?.opponentSlots).toEqual([1]);
  expect(a.prepare(action)).toMatchObject({
    ownField: { discard: ["Homem do Saco"] },
    opponentField: { creatures: [null, null, null, null], discard: ["Criança da Mata"] },
  });
});

test("Eco do Abismo #127 pede a escolha ao adversário e resolve apenas no próprio turno", async () => {
  const [a, b] = openMatch(await loadInitialDecks(), 3);
  a.prepare({ type: "manter" });
  b.prepare({ type: "manter" });
  b.prepare({ type: "encerrar" });
  a.prepare({ type: "baixar", placement: "apoio", handIndices: [5] });
  a.prepare({ type: "encerrar" });
  b.prepare({ type: "comprar" });
  b.prepare({ type: "passar" });
  expect(() => a.prepare({ type: "ativar", slot: 1 })).toThrow("janela");
  a.prepare({ type: "iniciar" });
  const before = a.prepare({ type: "comprar" });
  const waiting = a.prepare({ type: "ativar", slot: 1 });
  const response = b.observeSetup();
  expect(waiting).toMatchObject({ requiredDiscards: 0, legalTurnActions: [], hand: before.hand });
  expect(response).toMatchObject({ requiredDiscards: 2, opponentField: { support: [
    expect.objectContaining({ name: "Eco do Abismo", faceUp: true }), null, null, null,
  ] } });
  expect(() => a.prepare({ type: "descartar", handIndices: [1, 2] })).toThrow("Aguardando");
  expect(() => b.prepare({ type: "descartar", handIndices: [1, 1] })).toThrow("diferentes");
  expect(b.observeSetup()).toEqual(response);
  const after = b.prepare({ type: "descartar", handIndices: [1, 3] });
  expect(after.hand).toHaveLength(response.hand.length - 2);
  expect(after.ownField.discard).toEqual(expect.arrayContaining([response.hand[0].name, response.hand[2].name]));
  expect(a.observeSetup().hand).toHaveLength(before.hand.length + 1);
  expect(a.observeSetup().ownField.discard).toContain("Eco do Abismo");
  expect(a.observeSetup().legalTurnActions).toEqual(["passar"]);
});

test.each([false, true])("Eco do Abismo #127 aceita descarte do campo, com escolha mista: %s", async (mixed) => {
  const [a, b] = openMatch(await loadInitialDecks(), 3);
  a.prepare({ type: "manter" });
  b.prepare({ type: "manter" });
  b.prepare({ type: "baixar", placement: "nv1", handIndices: [1] });
  a.prepare({ type: "baixar", placement: "apoio", handIndices: [5] });
  b.prepare({ type: "baixar", placement: "apoio", handIndices: [5] });
  a.prepare({ type: "encerrar" });
  b.prepare({ type: "encerrar" });
  b.prepare({ type: "comprar" });
  b.prepare({ type: "passar" });
  a.prepare({ type: "iniciar" });
  const before = a.prepare({ type: "comprar" });
  expect(a.prepare({ type: "ativar", slot: 1 }).discardFieldTargets).toEqual([]);
  const response = b.observeSetup();
  const creature = { zone: "criatura", slot: 1 } as const;
  const terrain = { zone: "terreno" } as const;
  expect(response.discardFieldTargets).toEqual([terrain, creature]);
  expect(() => b.prepare({ type: "descartar", handIndices: [], fieldTargets: [creature, creature] }))
    .toThrow("diferentes");
  expect(() => b.prepare({ type: "descartar", handIndices: [1], fieldTargets: [{ zone: "apoio", slot: 1 }] }))
    .toThrow("diferentes");
  expect(b.observeSetup()).toEqual(response);
  const after = b.prepare({
    type: "descartar",
    handIndices: mixed ? [1] : [],
    fieldTargets: mixed ? [creature] : [creature, terrain],
  });
  expect(after.ownField.creatures[0]).toBeNull();
  expect(after.ownField.terrain?.name ?? null).toBe(mixed ? "Ossário Subterrâneo" : null);
  expect(after.ownField.discard).toEqual(expect.arrayContaining([
    "Servo Ossífero", mixed ? response.hand[0].name : "Ossário Subterrâneo",
  ]));
  expect(after.hand).toHaveLength(response.hand.length - Number(mixed));
  expect(a.observeSetup().hand).toHaveLength(before.hand.length + 1);
  expect(a.observeSetup().ownField.discard).toContain("Eco do Abismo");
});

test("§8: resolve categorias em ordem e suspende grupos com desempate indefinido", () => {
  const order: string[] = [];
  const make = (priority: Parameters<typeof resolveWindow>[0][number]["priority"]) =>
    ({ priority, resolve: () => { order.push(priority); } });
  const effects = [make("ativado"), make("armadilha"), make("continuo"), make("terreno"), make("instantanea")];
  expect(resolveWindow(effects)).toBe(0);
  expect(order).toEqual(["terreno", "instantanea", "armadilha", "continuo", "ativado"]);
  order.length = 0;
  expect(resolveWindow([...effects, make("armadilha")])).toBe(4);
  expect(order).toEqual(["terreno", "instantanea"]);
});

test("§§2.4–2.5: a janela adversária distingue Armadilha de Efeito de Ativação", () => {
  expect(canActivateSupport("Armadilha", "adversaria")).toBe(true);
  expect(canActivateSupport("Efeito de ativação", "adversaria")).toBe(false);
  expect(canActivateSupport("Efeito de ativação", "defesa-propria")).toBe(true);
  expect(canActivateSupport("Armadilha", "fechada")).toBe(false);
});

test("Recuperação Óssea #234: compra duas na transição própria e depois descarta a fonte", async () => {
  const [a, b] = openMatch(await loadInitialDecks(), 42);
  a.prepare({ type: "manter" });
  b.prepare({ type: "manter" });
  b.prepare({ type: "encerrar" });
  a.prepare({ type: "baixar", placement: "apoio", handIndices: [1] });
  expect(b.observeSetup().opponentField.support[0]).toEqual({ faceUp: false, turnsInField: 0 });
  const before = a.prepare({ type: "encerrar" });
  expect(() => a.prepare({ type: "ativar", slot: 1 })).toThrow("janela");
  expect(a.observeSetup()).toEqual(before);
  b.prepare({ type: "comprar" });
  expect(() => a.prepare({ type: "ativar", slot: 1 })).toThrow("janela");
  b.prepare({ type: "passar" });
  const transition = a.observeSetup();
  expect(transition.legalActivations).toEqual([1]);
  const after = a.prepare({ type: "ativar", slot: 1 });
  expect(after.phase).toBe("transicao");
  expect(after.hand).toHaveLength(transition.hand.length + 2);
  expect(after.ownField.support[0]).toBeNull();
  expect(b.observeSetup().opponentField.discard).toContain("Recuperação Óssea");
});

test("Criança da Lagoa #360 compra na entrada quando Beira do Rio está no campo adversário", async () => {
  const decks = await loadInitialDecks();
  const lagoon = decks[0].entries.find(({ card }) => card.number?.toString().trim() === "360")!.card;
  const river = decks[0].entries.find(({ card }) => card.number === "378")!.card;
  const fixture = (name: string, card: typeof lagoon): Deck => ({
    name, size: 36, entries: [{ card, quantity: 36 }],
  });
  const [a, b] = openMatch([fixture("Lagoa", lagoon), fixture("Rio", river)], 42);
  a.prepare({ type: "manter" });
  b.prepare({ type: "manter" });
  b.prepare({ type: "baixar", placement: "apoio", handIndices: [1] });
  expect(a.prepare({ type: "baixar", placement: "nv1", handIndices: [1] }).hand).toHaveLength(7);
});

test("Abraço da Noite #57 exige NV1 adversária ativa e aplica envio e perda de PV juntos", async () => {
  const decks = await loadInitialDecks();
  const nv1 = decks[0].entries.find(({ card }) => card.number === "221")!.card;
  const night = decks[1].entries.find(({ card }) => card.number === "57")!.card;
  const [a, b] = openMatch([
    { name: "Alvos", size: 36, entries: [{ card: nv1, quantity: 36 }] },
    { name: "Abraço", size: 36, entries: [{ card: night, quantity: 36 }] },
  ], 42);
  a.prepare({ type: "manter" });
  b.prepare({ type: "manter" });
  b.prepare({ type: "baixar", placement: "apoio", handIndices: [1] });
  a.prepare({ type: "baixar", placement: "nv1", handIndices: [1] });
  b.prepare({ type: "encerrar" });
  a.prepare({ type: "encerrar" });
  const before = b.prepare({ type: "comprar" });
  expect(before.activationTargets).toEqual([{ slot: 1, opponentCreatureSlots: [1] }]);
  expect(() => b.prepare({ type: "ativar", slot: 1, targetSlot: 2 })).toThrow("Alvo inválido");
  expect(b.observeSetup()).toEqual(before);
  expect(b.prepare({ type: "ativar", slot: 1, targetSlot: 1 })).toMatchObject({
    ownField: { life: 18, discard: [night.name], support: [null, null, null, null] },
    opponentField: { life: 20, creatures: [null, null, null, null], ether: [nv1.name] },
  });
});

test.each([false, true])("Viajante #237 resolve DEPOIS com alvo em campo: %s", async (withTarget) => {
  const [a, b] = openMatch(await loadInitialDecks(), 0);
  a.prepare({ type: "manter" });
  b.prepare({ type: "manter" });
  b.prepare({ type: "encerrar" });
  if (withTarget) a.prepare({ type: "baixar", placement: "nv1", handIndices: [2] });
  a.prepare({ type: "baixar", placement: "apoio", handIndices: [withTarget ? 2 : 3] });
  a.prepare({ type: "encerrar" });
  b.prepare({ type: "comprar" });
  b.prepare({ type: "passar" });
  const before = a.observeSetup();
  const choices = before.travelerChoices[0];
  expect(choices.ownCreatureSlots).toEqual(withTarget ? [1] : []);
  const discardIndex = choices.discardIndices[0];
  expect(() => a.prepare({ type: "ativar", slot: 1, discardIndex: 1 })).toThrow("descarte inválido");
  expect(a.observeSetup()).toEqual(before);
  const after = a.prepare({
    type: "ativar", slot: 1, discardIndex,
    ...(withTarget ? { targetSide: "proprio", targetSlot: 1 } : {}),
  });
  expect(after.ownField.ether).toEqual(withTarget ? ["Menino Exilado"] : []);
  expect(after.ownField.discard).toEqual([before.hand[discardIndex - 1].name, "Viajante do Éther"]);
  expect(after.hand).toHaveLength(before.hand.length - 1);
});

test.each([false, true])("§8: Pântano e compra de entrada na mesma janela, com empate: %s", async (tie) => {
  const decks = await loadInitialDecks();
  const swamp = decks[1].entries.find(({ card }) => card.number === "291")!.card;
  const cat = decks[0].entries.find(({ card }) => card.number === "297")!.card;
  const [a, b] = openMatch([
    { name: "A", size: 36, entries: Array.from({ length: 36 }, (_, index) => ({
      card: index === 10 && tie ? swamp : cat, quantity: 1,
    })) },
    { name: "B", size: 36, entries: [{ card: swamp, quantity: 36 }] },
  ], 42);
  a.prepare({ type: "manter" });
  b.prepare({ type: "manter" });
  b.prepare({ type: "baixar", placement: "apoio", handIndices: [1] });
  if (tie) {
    a.prepare({ type: "baixar", placement: "apoio", handIndices: [2] });
    b.prepare({ type: "encerrar" });
  }
  const before = a.observeSetup();
  const after = a.prepare({ type: "baixar", placement: "nv1", handIndices: [1] });
  expect(after.resolvedEntryEffects).toEqual(tie ? [] : [swamp.name, cat.name]);
  expect(after.hand).toHaveLength(before.hand.length - (tie ? 1 : 0));
  expect(after.ownField.creatures[0]?.modifier).toBe(tie ? undefined : -1);
  if (tie) expect(after.pendingEffects).toBe(4);
});
