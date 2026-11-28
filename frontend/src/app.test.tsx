import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, test, vi } from "vitest";
import type { WebSessionSnapshot } from "../../backend/src/web-session";
import { App } from "./app";

function snapshot(size: number, revision: number, phase: "mulligan" | "turno-zero" = "mulligan"): WebSessionSnapshot {
  const field = { creatures: [], support: [], terrain: undefined, discardCount: 0, etherCount: 0, life: 20 };
  return {
    id: "session", revision,
    observation: {
      deckName: "Novo delírio",
      hand: Array.from({ length: size }, (_, index) => ({
        id: index < 2 ? "duplicate" : `card-${index}`,
        name: index < 2 ? "Cópia" : `Carta ${revision}-${index}`,
      })),
      mulligansRemaining: Math.max(0, size - 3),
      phase,
      activePlayer: phase === "mulligan" ? null : 0,
      initiative: 0, rolls: [5, 2], pendingEffects: 0, placements: [],
      actions: phase === "mulligan" ? (size > 3 ? ["mulligan", "manter"] : ["manter"]) : ["encerrar"],
      ownField: field, opponentField: field,
    },
  };
}

const ok = (value: WebSessionSnapshot) => ({ ok: true, json: async () => value });

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

test("apresenta a prévia com dois campos e uma ligação para a mesa", () => {
  render(<App />);
  expect(screen.getByRole("heading", { name: "Mesa de treino" })).toBeTruthy();
  expect(screen.getByRole("link", { name: "Ver a mesa" }).getAttribute("href")).toBe("#mesa");
  for (const name of ["Adversário", "Você"]) {
    const field = within(screen.getByRole("region", { name }));
    const creatures = within(field.getByRole("group", { name: "Criaturas" }));
    expect(creatures.getAllByRole("group").map((slot) => slot.getAttribute("aria-label"))).toEqual([
      "Criatura 1", "Criatura 2", "Criatura 3", "Criatura 4",
    ]);
    const groups = field.getAllByRole("group", {
      name: /^(Terreno e Éther|Criaturas|Efeitos e Pilhas|Descarte e Baralho)$/,
    });
    expect(groups.map((group) => group.getAttribute("aria-label"))).toEqual([
      "Terreno e Éther", "Criaturas", "Efeitos e Pilhas", "Descarte e Baralho",
    ]);
    expect(Array.from(groups[0].children, (zone) => zone.getAttribute("aria-label"))).toEqual(["Terreno", "Éther"]);
    expect(Array.from(groups[3].children, (zone) => zone.getAttribute("aria-label"))).toEqual(["Descarte", "Baralho"]);
    expect(groups[2].children).toHaveLength(4);
  }
  const opponent = screen.getByRole("region", { name: "Adversário" });
  const player = screen.getByRole("region", { name: "Você" });
  expect(opponent.querySelector(".field-grid--mirrored")).toBeTruthy();
  expect(player.querySelector(".field-grid--mirrored")).toBeNull();
  const visible = within(within(player).getByRole("group", { name: "Criatura 1" }));
  expect(visible.getByText("Protetor das Matas")).toBeTruthy();
  expect(visible.getByLabelText("Turnos em campo: 0")).toBeTruthy();
  expect(visible.getByLabelText("Força/Vida: 2")).toBeTruthy();
  const hidden = within(within(opponent).getByRole("group", { name: "Efeito / Pilha 1" }));
  expect(hidden.getByRole("img", { name: "Carta virada para baixo" })).toBeTruthy();
  expect(hidden.queryByLabelText(/Turnos em campo|Força\/Vida/)).toBeNull();
});

test("troca a prévia pela observação recebida ao iniciar sessão", async () => {
  const request = vi.fn().mockResolvedValue(ok(snapshot(6, 0)));
  vi.stubGlobal("fetch", request);
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "Iniciar sessão" }));
  expect(await screen.findByText(/Novo delírio.*6 cartas na mão/)).toBeTruthy();
  expect(screen.queryByText("Servo Ossífero")).toBeNull();
  expect(request).toHaveBeenCalledWith("/api/sessions", expect.objectContaining({ method: "POST" }));
});

test("faz três mulligans por clique e teclado e mantém a mão no Turno 0", async () => {
  const user = userEvent.setup();
  const request = vi.fn()
    .mockResolvedValueOnce(ok(snapshot(6, 0)))
    .mockResolvedValueOnce(ok(snapshot(5, 1)))
    .mockResolvedValueOnce(ok(snapshot(4, 2)))
    .mockResolvedValueOnce(ok(snapshot(3, 3)))
    .mockResolvedValueOnce(ok(snapshot(3, 4, "turno-zero")));
  vi.stubGlobal("fetch", request);
  render(<App />);
  await user.click(screen.getByRole("button", { name: "Iniciar sessão" }));
  const hand = within(await screen.findByRole("list", { name: "Cartas na mão" }));
  expect(hand.getAllByRole("listitem")).toHaveLength(6);
  expect(hand.getAllByText("Cópia")).toHaveLength(2);
  const mulligan = screen.getByRole<HTMLButtonElement>("button", { name: "Mulligan" });
  await user.click(mulligan);
  expect(hand.getAllByRole("listitem")).toHaveLength(5);
  mulligan.focus();
  await user.keyboard("{Enter}");
  expect(hand.getAllByRole("listitem")).toHaveLength(4);
  mulligan.focus();
  await user.keyboard(" ");
  expect(hand.getAllByRole("listitem")).toHaveLength(3);
  expect(mulligan.disabled).toBe(true);
  await user.click(mulligan);
  expect(request).toHaveBeenCalledTimes(4);
  const keep = screen.getByRole("button", { name: "Manter mão" });
  keep.focus();
  await user.keyboard("{Enter}");
  expect(await screen.findByText(/cartas na mão · Turno 0/)).toBeTruthy();
  expect(screen.queryByRole("button", { name: "Mulligan" })).toBeNull();
  expect(request.mock.calls.slice(1).map(([url, options]) => [url, JSON.parse(options.body)])).toEqual(
    ["mulligan", "mulligan", "mulligan", "manter"].map((type, revision) => [
      "/api/sessions/session/actions", { revision, action: { type } },
    ]),
  );
});

test("busca a observação atual em conflito e preserva a mão em falha de rede", async () => {
  const request = vi.fn()
    .mockResolvedValueOnce(ok(snapshot(6, 0)))
    .mockResolvedValueOnce({ status: 409, ok: false })
    .mockResolvedValueOnce(ok(snapshot(5, 1)))
    .mockRejectedValueOnce(new Error("offline"));
  vi.stubGlobal("fetch", request);
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "Iniciar sessão" }));
  const mulligan = await screen.findByRole<HTMLButtonElement>("button", { name: "Mulligan" });
  fireEvent.click(mulligan);
  expect((await screen.findByRole("alert")).textContent).toContain("A partida foi atualizada");
  expect(request).toHaveBeenNthCalledWith(3, "/api/sessions/session");
  fireEvent.click(mulligan);
  expect((await screen.findByRole("alert")).textContent).toContain("Não foi possível atualizar");
  expect(within(screen.getByRole("list")).getAllByRole("listitem")).toHaveLength(5);
  expect(mulligan.disabled).toBe(false);
});

test("prepara NecroLock, oferece somente os destinos da sessão e chega ao Turno 1", async () => {
  const user = userEvent.setup();
  const opening = snapshot(6, 0);
  const changed = snapshot(5, 1);
  opening.observation.deckName = "NecroLock";
  changed.observation.deckName = "NecroLock";
  const setup: WebSessionSnapshot = {
    ...changed, revision: 2, observation: {
      ...changed.observation, phase: "turno-zero", activePlayer: 0, pendingEffects: 1,
      hand: [{ id: "terrain", name: "Pântano Sussurrante" }, ...changed.observation.hand.slice(1)],
      actions: ["baixar", "encerrar"],
      placements: [{ index: 1, type: "apoio", targets: ["proprio", "oponente"] }],
    },
  };
  const after: WebSessionSnapshot = {
    ...setup, revision: 3, observation: {
      ...setup.observation, hand: setup.observation.hand.slice(1), actions: ["encerrar"], placements: [],
      opponentField: {
        ...setup.observation.opponentField,
        terrain: { faceUp: true, name: "Pântano Sussurrante", turnsInField: 0 },
      },
    },
  };
  const end: WebSessionSnapshot = {
    ...after, revision: 4, observation: { ...after.observation, phase: "turno-um", actions: [] },
  };
  const request = vi.fn().mockResolvedValueOnce(ok(opening)).mockResolvedValueOnce(ok(changed))
    .mockResolvedValueOnce(ok(setup)).mockResolvedValueOnce(ok(after)).mockResolvedValueOnce(ok(end));
  vi.stubGlobal("fetch", request);
  render(<App />);
  await user.click(screen.getByRole("button", { name: "Iniciar sessão" }));
  await user.click(await screen.findByRole("button", { name: "Mulligan" }));
  await user.click(screen.getByRole("button", { name: "Manter mão" }));
  expect(screen.getByText("Iniciativa: você")).toBeTruthy();
  expect(screen.getByText("Vez: sua")).toBeTruthy();
  expect(screen.getByText("Efeitos pendentes: 1")).toBeTruthy();
  expect(screen.getAllByRole("button", { name: /^Selecionar/ })).toHaveLength(1);
  const terrain = screen.getByRole("button", { name: /Selecionar Pântano Sussurrante/ });
  terrain.focus();
  await user.keyboard("{Enter}");
  expect(screen.getByRole("button", { name: "Baixar no seu campo" })).toBeTruthy();
  await user.click(screen.getByRole("button", { name: "Baixar no campo adversário" }));
  expect(JSON.parse(request.mock.calls[3][1].body)).toEqual({
    revision: 2, action: { type: "baixar", placement: "apoio", handIndices: [1], target: "oponente" },
  });
  expect(within(screen.getByRole("region", { name: "Adversário" })).getByText("Pântano Sussurrante")).toBeTruthy();
  await user.click(screen.getByRole("button", { name: "Encerrar preparação" }));
  expect(await screen.findByText(/NecroLock.*Turno 1/)).toBeTruthy();
  expect(screen.queryByRole("button", { name: "Encerrar preparação" })).toBeNull();
});

test("mostra uma falha de conexão e permite nova tentativa", async () => {
  vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "Iniciar sessão" }));
  expect((await screen.findByRole("alert")).textContent).toContain("Não foi possível conectar");
  expect(screen.getByRole<HTMLButtonElement>("button", { name: "Iniciar sessão" }).disabled).toBe(false);
});
