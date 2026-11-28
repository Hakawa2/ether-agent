import { randomInt, randomUUID } from "node:crypto";
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import type { CatalogCard, Deck } from "./decks.js";
import { openMatch, type OpeningSession, type SetupAction, type SetupView } from "./engine/index.js";

type Field = SetupView["ownField"];
type FieldCard = NonNullable<Field["creatures"][number]>;
export type WebAction = { type: "mulligan" } | Extract<SetupAction, { type: "baixar" }> | { type: "manter" | "encerrar" };

export function projectField(field: Field, catalog: ReadonlyMap<string, CatalogCard>) {
  function projectCard(card: FieldCard | null) {
    if (!card) return null;
    if (!card.faceUp) return { faceUp: false } as const;
    const raw = card.id ? catalog.get(card.id)?.power_life : undefined;
    const numeric = typeof raw === "number" || (typeof raw === "string" && raw.trim()) ? Number(raw) : NaN;
    return {
      faceUp: true as const,
      name: card.name ?? "Carta",
      turnsInField: card.turnsInField,
      ...(Number.isFinite(numeric) ? { powerLife: String(numeric + (card.modifier ?? 0)) } : {}),
    };
  }
  return {
    creatures: field.creatures.map(projectCard),
    support: field.support.map(projectCard),
    terrain: projectCard(field.terrain) ?? undefined,
    discardCount: field.discard.length,
    etherCount: field.ether.length,
    life: field.life,
  };
}

function observation(session: OpeningSession, catalog: ReadonlyMap<string, CatalogCard>) {
  const opening = session.observe();
  const view = session.observeSetup();
  const actions: WebAction["type"][] = [];
  if (view.phase === "mulligan") {
    actions.push(...opening.legalActions, "manter");
  }
  if (view.phase === "turno-zero" && view.activePlayer === 0) {
    if (view.placements.length) actions.push("baixar");
    actions.push("encerrar");
  }
  return {
    deckName: opening.deckName, hand: opening.hand, mulligansRemaining: opening.mulligansRemaining,
    phase: view.phase, activePlayer: view.activePlayer, rolls: view.rolls, initiative: view.initiative,
    pendingEffects: view.pendingEffects, actions, placements: actions.includes("baixar") ? view.placements : [],
    ownField: projectField(view.ownField, catalog), opponentField: projectField(view.opponentField, catalog),
  };
}

export type WebObservation = ReturnType<typeof observation>;
export interface WebSessionSnapshot {
  id: string;
  revision: number;
  observation: WebObservation;
}

function reply(res: ServerResponse, status: number, body: object) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
  res.end(JSON.stringify(body));
}

async function readJson(req: IncomingMessage): Promise<unknown> {
  const chunks: Buffer[] = [];
  let length = 0;
  for await (const chunk of req) {
    const data = Buffer.from(chunk);
    length += data.length;
    if (length <= 4096) chunks.push(data);
  }
  if (length > 4096) throw new Error("Corpo da requisição excede o limite.");
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

function parseAction(value: unknown): WebAction | undefined {
  if (typeof value !== "object" || value === null || !("type" in value)) return;
  const { type } = value;
  if (type === "mulligan" || type === "manter" || type === "encerrar") return { type };
  if (type !== "baixar" || !("placement" in value) || !("handIndices" in value)) return;
  const { placement, handIndices } = value;
  const target = "target" in value ? value.target : undefined;
  if (placement !== "nv1" && placement !== "evolucao" && placement !== "apoio" && placement !== "instantanea") return;
  if (!Array.isArray(handIndices) || !handIndices.every(Number.isInteger)) return;
  if (target !== undefined && target !== "proprio" && target !== "oponente") return;
  return { type, placement, handIndices, target };
}

export function createSessionServer(decks: readonly [Deck, Deck]) {
  const catalog = new Map(decks.flatMap((deck) => deck.entries.map(({ card }) => [card.id, card] as const)));
  const sessions = new Map<string, { players: readonly [OpeningSession, OpeningSession]; revision: number }>();

  return createServer(async (req, res) => {
    const path = req.url?.split("?")[0];
    if (req.method === "POST" && req.headers["content-type"]?.split(";")[0] !== "application/json") {
      return reply(res, 415, { error: "Envie JSON." });
    }
    if (path === "/api/sessions" && req.method === "POST") {
      const id = randomUUID();
      const players = openMatch(decks, randomInt(2 ** 32));
      sessions.set(id, { players, revision: 0 });
      return reply(res, 201, { id, revision: 0, observation: observation(players[0], catalog) });
    }

    const route = path?.match(/^\/api\/sessions\/([\da-f-]+)(\/actions)?$/);
    if (!route) return reply(res, 404, { error: "Rota não encontrada." });
    const [, id, actionRoute] = route;
    const session = sessions.get(id);
    if (!session) return reply(res, 404, { error: "Sessão não encontrada." });
    const [local, opponent] = session.players;
    const snapshot = (): WebSessionSnapshot => ({ id, revision: session.revision, observation: observation(local, catalog) });
    if (req.method === "GET" && !actionRoute) return reply(res, 200, snapshot());
    if (req.method !== "POST" || !actionRoute) return reply(res, 405, { error: "Método indisponível." });

    let body: unknown;
    try { body = await readJson(req); }
    catch { return reply(res, 400, { error: "Corpo JSON inválido ou acima do limite." }); }
    if (typeof body !== "object" || body === null || !("revision" in body) || !("action" in body)) {
      return reply(res, 400, { error: "Informe a revisão e a ação." });
    }
    if (body.revision !== session.revision) return reply(res, 409, { error: "A observação da partida mudou." });
    const action = parseAction(body.action);
    if (!action) return reply(res, 400, { error: "Formato de ação inválido." });
    if (!observation(local, catalog).actions.includes(action.type)) {
      return reply(res, 422, { error: "Ação indisponível nesta fase." });
    }
    try {
      if (action.type === "mulligan") {
        local.mulligan();
      } else {
        local.prepare(action);
        if (action.type === "manter") opponent.prepare({ type: "manter" });
        const setup = local.observeSetup();
        if (setup.phase === "turno-zero" && setup.activePlayer === 1) opponent.prepare({ type: "encerrar" });
      }
    } catch {
      return reply(res, 422, { error: "O motor rejeitou a ação." });
    }
    session.revision++;
    reply(res, 200, snapshot());
  });
}
