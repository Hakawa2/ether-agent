import { randomInt } from "node:crypto";
import { createInterface } from "node:readline";
import { parseArgs } from "node:util";
import { loadInitialDecks } from "./decks.js";
import { openMatch, type OpeningView, type SetupAction, type SetupView } from "./engine/index.js";

function showHand(view: Pick<OpeningView, "hand">): void {
  const names = view.hand.map(({ name }) => name).join(" | ");
  process.stdout.write(`Mão (${view.hand.length}): ${names}\n`);
}

function showSetup(view: SetupView): void {
  if (view.requiredDiscards) {
    view.hand.forEach(({ name }, index) => process.stdout.write(`${index + 1}. ${name}\n`));
    process.stdout.write("Eco do Abismo: use /descartar <alvo> <alvo>. Use o número para a mão ou criatura:N, apoio:N, terreno para o campo.\n");
    return;
  }
  if (view.phase === "baralho-vazio") {
    process.stdout.write("Compra sem carta no baralho.\n");
    return;
  }
  const label = view.phase === "turno-zero" ? `D6: ${view.rolls.join(" × ")}` : view.phase;
  process.stdout.write(`Turno ${view.turn} | ${label} | Efeitos pendentes: ${view.pendingEffects}\n`);
  if (view.ownField.createdBones || view.opponentField.createdBones) {
    process.stdout.write(`Ossos criados — seu campo: ${view.ownField.createdBones}, campo adversário: ${view.opponentField.createdBones}.\n`);
  }
  for (const slot of view.legalActivations) {
    const name = view.ownField.support[slot - 1]?.name;
    const targets = view.activationTargets.find((activation) => activation.slot === slot);
    const traveler = view.travelerChoices.find((activation) => activation.slot === slot);
    const trap = view.trapChoices.find((activation) => activation.slot === slot);
    if (trap) {
      for (const target of trap.ownSlots) process.stdout.write(`/ativar ${slot} proprio ${target} — ${name}\n`);
      for (const target of trap.opponentSlots) process.stdout.write(`/ativar ${slot} oponente ${target} — ${name}\n`);
    } else if (traveler) {
      const fields = [
        ...traveler.ownCreatureSlots.map((target) => `proprio ${target}`),
        ...traveler.opponentCreatureSlots.map((target) => `oponente ${target}`),
      ];
      const fieldOptions = fields.length ? fields.join(" | ") : "- 0";
      const handOptions = traveler.discardIndices.length ? traveler.discardIndices.join(" | ") : "0";
      process.stdout.write(`/ativar ${slot} <campo> <slot> <descarte> — ${name}. Campo: ${fieldOptions}. Descarte: ${handOptions}.\n`);
      for (const index of traveler.discardIndices) {
        process.stdout.write(`  Descarte ${index}: ${view.hand[index - 1].name}\n`);
      }
    } else if (targets) {
      for (const target of targets.opponentCreatureSlots) {
        process.stdout.write(`/ativar ${slot} ${target} — ${name} → ${view.opponentField.creatures[target - 1]?.name}\n`);
      }
    } else {
      process.stdout.write(`/ativar ${slot} — ${name}\n`);
    }
  }
  for (const choice of view.voidChoices) {
    const send = choice.sendTargets.map((target) => target.zone === "terreno" ? "terreno 0" : `${target.zone} ${target.slot}`);
    process.stdout.write(`/ativar-vazio ${choice.slot} <zona> <slot> <bônus> — Eco do Vazio. Envio: ${send.join(" | ")}. Bônus: ${choice.boostSlots.join(" | ") || "0"}. Use 0 quando não restar criatura ativa.\n`);
  }
  if (view.legalTurnActions.includes("comprar") || view.legalTurnActions.includes("iniciar")) {
    process.stdout.write(`Use /${view.legalTurnActions[0]}.\n`);
    return;
  }
  for (const { index, type } of view.placements) {
    process.stdout.write(`${index}. ${view.hand[index - 1].name} (${type})\n`);
  }
  process.stdout.write(`Use /baixar <número> [oponente], /baixar <números separados por espaço> para Instantâneas ou ${view.phase === "turno-zero" ? "/encerrar" : "/passar"}.\n`);
}

async function main(): Promise<void> {
  const { values } = parseArgs({ options: { seed: { type: "string" } } });
  if (values.seed !== undefined && !/^\d+$/.test(values.seed)) {
    throw new Error("Use --seed seguido de um inteiro entre 0 e 4294967295.");
  }
  const seed = values.seed === undefined ? randomInt(2 ** 32) : Number(values.seed);
  const [session, opponent] = openMatch(await loadInitialDecks(), seed);
  const view = session.observe();
  process.stdout.write("Éther Training Arena — terminal iniciado.\n");
  const seedLabel = values.seed === undefined ? "" : ` | Semente: ${seed}`;
  process.stdout.write(`Deck: ${view.deckName}${seedLabel}\n`);
  showHand(view);
  process.stdout.write("Comandos: /mulligan, /manter, /sair\n");

  function showAfterOpponent(): void {
    let setup = opponent.observeSetup();
    if (setup.requiredDiscards === 2) {
      const handIndices = setup.hand.slice(0, 2).map((_, index) => index + 1);
      setup = opponent.prepare({ type: "descartar", handIndices, fieldTargets: setup.discardFieldTargets.slice(0, 2 - handIndices.length) });
      process.stdout.write("Na demonstração, NecroLock escolhe duas cartas para o Eco do Abismo, priorizando a mão.\n");
      showHand(session.observe());
    }
    while (setup.activePlayer === 1) {
      const type = setup.phase === "turno-zero" ? "encerrar" : setup.legalTurnActions[0];
      if (!type) break;
      setup = opponent.prepare({ type });
    }
    showSetup(session.observeSetup());
  }

  const terminal = createInterface({ input: process.stdin, crlfDelay: Infinity });
  try {
    for await (const line of terminal) {
      const command = line.trim();
      if (command === "/sair") break;
      if (command === "/manter" && session.observeSetup().phase === "mulligan") {
        session.prepare({ type: "manter" });
        opponent.prepare({ type: "manter" });
        process.stdout.write("Na demonstração, NecroLock mantém a mão, encerra a preparação e compra e passa nas vezes seguintes.\n");
        showAfterOpponent();
        continue;
      }
      if (command === "/mulligan") {
        if (session.observe().legalActions.includes("mulligan")) {
          showHand(session.mulligan());
        } else if (session.observeSetup().phase === "mulligan") {
          process.stdout.write("Limite de 3 mulligans atingido.\n");
        } else {
          process.stdout.write("Mão inicial já confirmada.\n");
        }
        continue;
      }
      const [verb, ...args] = command.split(/\s+/);
      let action: SetupAction;
      if (verb === "/encerrar" || verb === "/comprar" || verb === "/atacar" || verb === "/passar" || verb === "/iniciar") {
        const type = verb.slice(1) as "encerrar" | "comprar" | "atacar" | "passar" | "iniciar";
        action = { type };
      } else if (verb === "/ativar-vazio" && args.length === 4) {
        const [slot, zone, target, boost] = args;
        if ((zone !== "terreno" || target !== "0") && zone !== "criatura" && zone !== "apoio") {
          process.stdout.write("Zona inválida para o Eco do Vazio.\n");
          continue;
        }
        action = {
          type: "ativar-vazio", slot: Number(slot),
          send: zone === "terreno" ? { zone } : { zone, slot: Number(target) },
          boostSlot: boost === "0" ? undefined : Number(boost),
        };
      } else if (verb === "/ativar" && args.length === 3 && (args[1] === "proprio" || args[1] === "oponente")) {
        action = { type: "ativar", slot: Number(args[0]), targetSide: args[1], targetSlot: Number(args[2]) };
      } else if (verb === "/ativar" && args.length === 4 &&
          (args[1] === "proprio" || args[1] === "oponente" || (args[1] === "-" && args[2] === "0"))) {
        action = {
          type: "ativar", slot: Number(args[0]),
          targetSide: args[1] === "-" ? undefined : args[1],
          targetSlot: args[1] === "-" ? undefined : Number(args[2]),
          discardIndex: args[3] === "0" ? undefined : Number(args[3]),
        };
      } else if (verb === "/ativar" && (args.length === 1 || args.length === 2)) {
        action = { type: "ativar", slot: Number(args[0]), targetSlot: args[1] === undefined ? undefined : Number(args[1]) };
      } else if (verb === "/descartar" && args.length === 2) {
        const handIndices: number[] = [];
        const fieldTargets: NonNullable<Extract<SetupAction, { type: "descartar" }>["fieldTargets"]>[number][] = [];
        for (const arg of args) {
          const [zone, slot] = arg.split(":");
          if (arg === "terreno") fieldTargets.push({ zone: "terreno" });
          else if ((zone === "criatura" || zone === "apoio") && /^\d+$/.test(slot ?? "")) {
            fieldTargets.push({ zone, slot: Number(slot) });
          } else handIndices.push(Number(arg));
        }
        action = { type: "descartar", handIndices, fieldTargets };
      } else if (verb === "/baixar") {
        const target = args.at(-1) === "oponente" ? "oponente" : "proprio";
        if (target === "oponente") args.pop();
        const handIndices = args.map(Number);
        const placement = session.observeSetup().placements.find(({ index }) => index === handIndices[0])?.type;
        if (!placement) {
          process.stdout.write("Escolha uma carta disponível para preparação.\n");
          continue;
        }
        action = { type: "baixar", placement, handIndices, target };
      } else {
        if (command) process.stdout.write("Comando desconhecido.\n");
        continue;
      }
      try {
        const result = session.prepare(action);
        if ((action.type === "comprar" || action.type === "ativar") && result.phase !== "baralho-vazio") {
          showHand(session.observe());
        }
        showAfterOpponent();
      } catch (error) {
        process.stdout.write(`${error instanceof Error ? error.message : String(error)}\n`);
      }
    }
  } finally {
    terminal.close();
  }
}

main().catch((error: unknown) => {
  process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
  process.exitCode = 1;
});
