import { useState } from "react";
import { Button } from "@/components/ui/button";
import type { WebAction, WebSessionSnapshot } from "../../backend/src/web-session";

import { PlayerField, type PlaymatField } from "./playmat";

const opponent: PlaymatField = {
  creatures: [{ faceUp: true, name: "Servo Ossífero", powerLife: "2", turnsInField: 0 }],
  support: [{ faceUp: false }],
  deckCount: 30,
  discardCount: 0,
  etherCount: 0,
};

const local: PlaymatField = {
  creatures: [{ faceUp: true, name: "Protetor das Matas", powerLife: "2", turnsInField: 0 }],
  support: [],
  terrain: { faceUp: true, name: "Beira do Rio" },
  deckCount: 30,
  discardCount: 0,
  etherCount: 0,
};

const phaseLabels = {
  mulligan: "Mulligan",
  "turno-zero": "Turno 0",
  "turno-um": "Turno 1",
  compra: "Compra",
  preparacao: "Preparação",
  transicao: "Transição",
  "baralho-vazio": "Baralho vazio",
} satisfies Record<WebSessionSnapshot["observation"]["phase"], string>;

export function App() {
  const [session, setSession] = useState<WebSessionSnapshot>();
  const [starting, setStarting] = useState(false);
  const [sending, setSending] = useState(false);
  const [selected, setSelected] = useState<number[]>([]);
  const [error, setError] = useState("");
  const state = session?.observation;
  const preparing = state?.phase === "turno-zero";
  const placements = preparing && state.actions.includes("baixar") ? state.placements : [];
  const choice = placements.find(({ index }) => index === selected[0]);
  const chosenName = choice && state?.hand[choice.index - 1]?.name;

  async function startSession() {
    setStarting(true);
    setError("");
    try {
      const response = await fetch("/api/sessions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: "{}",
      });
      if (!response.ok) throw new Error("Sessão indisponível.");
      setSession(await response.json() as WebSessionSnapshot);
    } catch {
      setError("Não foi possível conectar ao servidor da Arena. Tente novamente.");
    } finally {
      setStarting(false);
    }
  }

  async function sendAction(action: WebAction) {
    if (!session || sending || !session.observation.actions.includes(action.type)) return;
    setSending(true);
    setError("");
    const url = `/api/sessions/${encodeURIComponent(session.id)}`;
    try {
      const response = await fetch(`${url}/actions`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ revision: session.revision, action }),
      });
      if (response.status === 409) {
        const latest = await fetch(url);
        if (!latest.ok) throw new Error();
        setSession(await latest.json() as WebSessionSnapshot);
        setSelected([]);
        setError("A partida foi atualizada. Confira a mão antes de jogar novamente.");
        return;
      }
      if (!response.ok) {
        setError("O servidor rejeitou a ação. A mão exibida foi preservada.");
        return;
      }
      setSession(await response.json() as WebSessionSnapshot);
      setSelected([]);
    } catch {
      setError("Não foi possível atualizar a partida. Tente novamente.");
    } finally {
      setSending(false);
    }
  }

  function selectCard(index: number) {
    const placement = placements.find((entry) => entry.index === index);
    if (!placement || sending || !state) return;
    if (selected.includes(index)) {
      setSelected(selected.filter((entry) => entry !== index));
    } else if (choice?.type === "instantanea" && placement.type === "instantanea" &&
        state.hand[index - 1].name === chosenName) {
      if (selected.length < 3) setSelected([...selected, index]);
    } else {
      setSelected([index]);
    }
  }

  return (
    <main className="arena-shell">
      <header className="arena-header">
        <div>
          <p className="eyebrow">Éther Training Arena</p>
          <h1>Mesa de treino</h1>
          <p className="subtitle" aria-live="polite">
            {state ? `${state.deckName} · ${state.hand.length} cartas na mão · ${phaseLabels[state.phase]}` : "Prévia do campo dos dois jogadores."}
          </p>
          {error && <p role="alert">{error}</p>}
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" asChild><a href="#mesa">Ver a mesa</a></Button>
          {!session && (
            <Button type="button" disabled={starting} onClick={startSession}>
              {starting ? "Iniciando…" : "Iniciar sessão"}
            </Button>
          )}
        </div>
      </header>
      <div id="mesa" className="board" tabIndex={-1} aria-label={state ? "Mesa de treino" : "Prévia da mesa"}>
        <PlayerField player="Adversário" field={state?.opponentField ?? opponent} mirrored />
        <div className="board-divider" aria-hidden="true"><span>✦</span></div>
        <PlayerField player="Você" field={state?.ownField ?? local} />
      </div>
      {state && (
        <section className="opening-hand" aria-labelledby="hand-title">
          {(preparing || state.phase === "turno-um") && (
            <div className="preparation-status" aria-live="polite">
              <p>D6: você {state.rolls[0]} · adversário {state.rolls[1]}</p>
              <p>Iniciativa: {state.initiative === 0 ? "você" : "adversário"}</p>
              <p>Vez: {state.activePlayer === 0 ? "sua" : state.activePlayer === 1 ? "do adversário" : "sem jogador ativo"}</p>
              <p>Efeitos pendentes: {state.pendingEffects}</p>
              {preparing && <p>Nesta demonstração, Novo Delírio mantém a mão e encerra a preparação automaticamente.</p>}
            </div>
          )}
          <h2 id="hand-title">Sua mão</h2>
          <ul className="hand-cards" aria-label="Cartas na mão">
            {state.hand.map(({ id, name }, index) => {
              const position = index + 1;
              const placement = placements.find((entry) => entry.index === position);
              const pressed = selected.includes(position);
              const batchFull = choice?.type === "instantanea" && placement?.type === "instantanea" &&
                chosenName === name && selected.length === 3 && !pressed;
              return (
                <li key={`${index}-${id}`}>
                  {placement ? (
                    <Button
                      type="button" variant="outline" className="zone hand-card hand-card-button"
                      aria-label={`Selecionar ${name}, carta ${position}`} aria-pressed={pressed}
                      disabled={sending || batchFull} onClick={() => selectCard(position)}
                    >
                      {name}
                    </Button>
                  ) : <div className="zone hand-card">{name}</div>}
                </li>
              );
            })}
          </ul>
          {state.phase === "mulligan" && (
            <div className="hand-actions" aria-busy={sending}>
              <p aria-live="polite">Mulligans restantes: {state.mulligansRemaining}</p>
              <Button
                type="button" variant="outline"
                disabled={sending || !state.actions.includes("mulligan")}
                onClick={() => void sendAction({ type: "mulligan" })}
              >
                Mulligan
              </Button>
              <Button
                type="button"
                disabled={sending || !state.actions.includes("manter")}
                onClick={() => void sendAction({ type: "manter" })}
              >
                Manter mão
              </Button>
            </div>
          )}
          {preparing && state.actions.includes("encerrar") && (
            <div className="hand-actions" aria-busy={sending}>
              {choice && choice.targets.map((target) => (
                <Button
                  key={target} type="button" variant="outline" disabled={sending}
                  onClick={() => void sendAction({ type: "baixar", placement: choice.type, handIndices: selected, target })}
                >
                  {choice.type === "instantanea" ? "Jogar seleção" : target === "proprio" ? "Baixar no seu campo" : "Baixar no campo adversário"}
                </Button>
              ))}
              <Button type="button" disabled={sending} onClick={() => void sendAction({ type: "encerrar" })}>
                Encerrar preparação
              </Button>
            </div>
          )}
        </section>
      )}
    </main>
  );
}
