import { once } from "node:events";
import { expect, test } from "vitest";
import { loadInitialDecks } from "../src/decks.js";
import { createSessionServer, projectField, type WebSessionSnapshot } from "../src/web-session.js";

test("sessões HTTP são independentes e ações rejeitadas preservam a observação", async () => {
  const [delirio, necrolock] = await loadInitialDecks();
  const server = createSessionServer([necrolock, delirio]);
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  const address = server.address();
  if (!address || typeof address === "string") throw new Error("Servidor sem porta.");
  const root = `http://127.0.0.1:${address.port}/api/sessions`;
  const post = (url: string, body: unknown) => fetch(url, {
    method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body),
  });
  try {
    const response = await post(root, {});
    expect(response.status).toBe(201);
    const initial = await response.json() as WebSessionSnapshot;
    const other = await (await post(root, {})).json() as WebSessionSnapshot;
    expect(other.id).not.toBe(initial.id);
    expect(initial.observation.hand).toHaveLength(6);
    expect(initial.observation.deckName).toBe("NecroLock");
    expect(initial.observation.opponentField).not.toHaveProperty("hand");
    expect(JSON.stringify(initial)).not.toMatch(/"seed"|"drawPile"|"deckOrder"/);

    const url = `${root}/${initial.id}`;
    const changed = await post(`${url}/actions`, { revision: 0, action: { type: "mulligan" } });
    expect(changed.status).toBe(200);
    const current = await changed.json() as WebSessionSnapshot;
    expect(current.observation.hand).toHaveLength(5);
    expect((await post(`${url}/actions`, { revision: 0, action: { type: "mulligan" } })).status).toBe(409);
    expect((await post(`${url}/actions`, { revision: 1, action: { type: "encerrar" } })).status).toBe(422);
    expect(await (await fetch(url)).json()).toEqual(current);
    expect(await (await fetch(`${root}/${other.id}`)).json()).toEqual(other);

    const kept = await post(`${url}/actions`, { revision: 1, action: { type: "manter" } });
    expect(kept.status).toBe(200);
    const setup = await kept.json() as WebSessionSnapshot;
    expect(setup.observation.phase).toBe("turno-zero");
    const placement = setup.observation.placements[0];
    expect(placement).toBeDefined();
    const invalid = { type: "baixar", placement: placement.type, handIndices: [99] };
    expect((await post(`${url}/actions`, { revision: 2, action: invalid })).status).toBe(422);
    expect(await (await fetch(url)).json()).toEqual(setup);

    const lowered = await post(`${url}/actions`, {
      revision: 2,
      action: { type: "baixar", placement: placement.type, handIndices: [placement.index], target: placement.targets[0] },
    });
    expect(lowered.status).toBe(200);
    const after = await lowered.json() as WebSessionSnapshot;
    // Efeitos de entrada podem alterar a quantidade de cartas na mão.
    expect(after.observation.placements.every(({ type }) => type !== placement.type)).toBe(true);
    const ended = await post(`${url}/actions`, { revision: after.revision, action: { type: "encerrar" } });
    expect(ended.status).toBe(200);
    expect((await ended.json() as WebSessionSnapshot).observation.phase).toBe("turno-um");
  } finally {
    server.close();
    await once(server, "close");
  }
});

test("projeção descarta qualquer identidade ou marcador de cartas viradas para baixo", () => {
  const hidden = { faceUp: false, id: "privado", name: "Nome privado", turnsInField: 3, modifier: 2 };
  const field = projectField({
    life: 20, createdBones: 0, creatures: [hidden], support: [hidden],
    terrain: hidden, discard: [], ether: [],
  }, new Map());
  expect(field.creatures).toEqual([{ faceUp: false }]);
  expect(field.support).toEqual([{ faceUp: false }]);
  expect(field.terrain).toEqual({ faceUp: false });
});
