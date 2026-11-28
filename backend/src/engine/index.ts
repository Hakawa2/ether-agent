import type { CatalogCard, Deck } from "../decks.js";
import { canActivateSupport, resolveWindow } from "./effects.js";
import { effectFor, executeEffect, type EffectDefinition } from "./effect-program.js";

const gataDasPoesias = "6abac5af9e1fcc03d8999997";
const criancaDaLagoa = "698e2b676290ca7e5021aaef";
const beiraDoRio = "698f4f2aa819a52c8c32c837";
const pantanoSussurrante = "692bba7f0d78f8c124fac8a3";
const ecoDoAbismo = "692bba7f0d78f8c124fac7fa";
const ecoDoVazio = "692bba7f0d78f8c124fac7eb";
const homemDoSaco = "698e2f885abd036955a1d7d1";
const ogroDosCranios = "692bba7f0d78f8c124fac7cd";
const colecionadorDeOssos = "699921e6dd51bf21238e150d";

type Player = 0 | 1;
type Placement = "nv1" | "evolucao" | "apoio" | "instantanea";
type PlacementSide = "proprio" | "oponente";
type Phase = "mulligan" | "turno-zero" | "turno-um" | "compra" | "preparacao" | "transicao" | "baralho-vazio";
type TurnEvent = { readonly type: "inicio" | "fim" | "compra-sem-carta"; readonly player: Player; readonly turn: number };

interface FieldCard {
  card: CatalogCard;
  faceUp: boolean;
  turnsInField: number;
  modifier?: number;
}

interface PlayerState {
  deckName: string;
  drawPile: CatalogCard[];
  hand: CatalogCard[];
  random: () => number;
  mulligansRemaining: number;
  kept: boolean;
  finished: boolean;
  used: Set<Placement>;
  creatures: (FieldCard | null)[];
  support: (FieldCard | null)[];
  terrain: FieldCard | null;
  discard: CatalogCard[];
  ether: CatalogCard[];
  life: number;
  createdBones: number;
}

export type SetupAction =
  | { type: "ativar-vazio"; slot: number; send?: FieldPosition; boostSlot?: number }
  | { type: "descartar"; handIndices: readonly number[]; fieldTargets?: readonly FieldPosition[] }
  | { type: "manter" | "encerrar" | "comprar" | "atacar" | "passar" | "iniciar" }
  | { type: "ativar"; slot: number; targetSlot?: number; targetSide?: "proprio" | "oponente"; discardIndex?: number }
  | { type: "baixar"; placement: Placement; handIndices: readonly number[]; target?: "proprio" | "oponente" };

type FieldPosition =
  | { readonly zone: "terreno" }
  | { readonly zone: "criatura" | "apoio"; readonly slot: number };

interface VisibleCard {
  readonly faceUp: boolean;
  readonly id?: string;
  readonly name?: string;
  readonly turnsInField: number;
  readonly modifier?: number;
}

interface FieldView {
  readonly life: number;
  readonly createdBones: number;
  readonly creatures: readonly (VisibleCard | null)[];
  readonly support: readonly (VisibleCard | null)[];
  readonly terrain: VisibleCard | null;
  readonly discard: readonly string[];
  readonly ether: readonly string[];
}

export interface SetupView {
  readonly phase: Phase;
  readonly rolls: readonly [number, number];
  readonly initiative: Player;
  readonly activePlayer: Player | null;
  readonly turn: number;
  readonly turnEvents: readonly TurnEvent[];
  readonly legalTurnActions: readonly ("comprar" | "passar" | "iniciar")[];
  readonly hand: OpeningView["hand"];
  readonly ownField: FieldView;
  readonly opponentField: FieldView;
  readonly pendingEffects: number;
  readonly requiredDiscards: number;
  readonly discardFieldTargets: readonly FieldPosition[];
  readonly resolvedEntryEffects: readonly string[];
  readonly legalActivations: readonly number[];
  readonly activationTargets: readonly { readonly slot: number; readonly opponentCreatureSlots: readonly number[] }[];
  readonly travelerChoices: readonly {
    readonly slot: number;
    readonly ownCreatureSlots: readonly number[];
    readonly opponentCreatureSlots: readonly number[];
    readonly discardIndices: readonly number[];
  }[];
  readonly voidChoices: readonly {
    readonly slot: number;
    readonly sendTargets: readonly FieldPosition[];
    readonly boostSlots: readonly number[];
  }[];
  readonly trapChoices: readonly { readonly slot: number; readonly ownSlots: readonly number[]; readonly opponentSlots: readonly number[] }[];
  readonly placements: readonly { readonly index: number; readonly type: Placement; readonly targets: readonly PlacementSide[] }[];
}

export interface OpeningView {
  readonly deckName: string;
  readonly hand: readonly { readonly id: string; readonly name: string }[];
  readonly mulligansRemaining: number;
  readonly legalActions: readonly "mulligan"[];
}

export interface OpeningSession {
  observe(): OpeningView;
  mulligan(): OpeningView;
  observeSetup(): SetupView;
  prepare(action: SetupAction): SetupView;
}

function seededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 2 ** 32;
  };
}

function shuffle(cards: CatalogCard[], random: () => number): void {
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
}

function openDeck(deck: Deck, seed: number): PlayerState {
  const random = seededRandom(seed);
  const drawPile = deck.entries.flatMap(({ card, quantity }) =>
    Array.from({ length: quantity }, () => card),
  );
  shuffle(drawPile, random);
  return {
    deckName: deck.name, drawPile, hand: drawPile.splice(0, 6), random,
    mulligansRemaining: 3, kept: false, finished: false, used: new Set(),
    creatures: Array(4).fill(null), support: Array(4).fill(null), terrain: null, discard: [], ether: [], life: 20, createdBones: 0,
  };
}

function placementOf(card: CatalogCard): Placement | undefined {
  if (card.type === "Criatura") {
    if (card.level === "NV1") return "nv1";
    if (card.level === "NV2" || card.level === "NV3" || card.level === "NVE") return "evolucao";
  }
  if (card.type === "Efeito Instantâneo") return "instantanea";
  if (card.type.startsWith("Terreno") || ["Pilha", "Efeito de ativação", "Armadilha", "Selos", "Selo"].includes(card.type)) {
    return "apoio";
  }
}

function fieldView(state: PlayerState, own: boolean): FieldView {
  const visible = (entry: FieldCard | null): VisibleCard | null => {
    if (!entry) return null;
    const { card, faceUp, turnsInField } = entry;
    return {
      faceUp, turnsInField,
      ...(own || faceUp ? { id: card.id, name: card.name,
        ...(entry.modifier === undefined ? {} : { modifier: entry.modifier }) } : {}),
    };
  };
  return {
    creatures: state.creatures.map(visible), support: state.support.map(visible),
    life: state.life,
    createdBones: state.createdBones,
    terrain: visible(state.terrain), discard: state.discard.map((card) => card.name),
    ether: state.ether.map((card) => card.name),
  };
}

export function openMatch(
  decks: readonly [Deck, Deck],
  seed: number,
): readonly [OpeningSession, OpeningSession] {
  if (!Number.isInteger(seed) || seed < 0 || seed > 0xffffffff) {
    throw new RangeError("A semente deve ser um inteiro entre 0 e 4294967295.");
  }
  const random = seededRandom((seed ^ 0xc2b2ae35) >>> 0);
  const roll = () => Math.floor(random() * 6) + 1;
  let rolls: [number, number];
  do { rolls = [roll(), roll()]; } while (rolls[0] === rolls[1]);
  const initiative: Player = rolls[0] > rolls[1] ? 0 : 1;
  const players = [openDeck(decks[0], seed), openDeck(decks[1], (seed ^ 0x9e3779b9) >>> 0)] as const;
  const pendingEffects: { player: Player; card: CatalogCard; trigger: "entrada" | "instantanea" }[] = [];
  const resolvedEntryEffects: string[] = [];
  const swampTurns = new WeakMap<FieldCard, number>();
  let phase: Phase = "mulligan";
  let activePlayer: Player | null = null;
  let turn = 0;
  const turnEvents: TurnEvent[] = [];
  let abyssChoice: { player: Player; slotIndex: number; source: FieldCard } | undefined;

  function drawForEffect(player: Player, count: number): void {
    const state = players[player];
    for (let i = 0; i < count; i++) {
      const card = state.drawPile.shift();
      if (!card) {
        turnEvents.push({ type: "compra-sem-carta", player, turn });
        phase = "baralho-vazio";
        activePlayer = null;
        return;
      }
      state.hand.push(card);
    }
  }

  function session(player: Player): OpeningSession {
    const opponent: Player = player === 0 ? 1 : 0;
    const own = players[player];
    const other = players[opponent];

    function activationAllowed(slot: FieldCard | null | undefined): slot is FieldCard {
      if (!slot || slot.faceUp || abyssChoice) return false;
      if (slot.card.id === ecoDoAbismo) return phase === "preparacao" && activePlayer === player;
      const window = phase === "preparacao" ? activePlayer === player ? "propria" : "adversaria"
        : phase === "transicao" && activePlayer === player ? "transicao-propria" : "fechada";
      return canActivateSupport(slot.card.type, window);
    }

    function activeLevelOne(side: PlayerState): number[] {
      return side.creatures.flatMap((entry, index) =>
        entry?.faceUp && entry.card.level === "NV1" ? [index + 1] : []);
    }
    const opponentTargets = (definition: EffectDefinition) =>
      definition.steps.flat().some((step) => step.type === "perder-pv" && own.life < step.count)
        ? [] : activeLevelOne(other);
    const discardChoices = () => own.hand.flatMap((card, index) => card.type === "Criatura" ? [index + 1] : []);
    const targetScope = (definition: EffectDefinition | undefined) =>
      definition?.steps.flat().find((step) => step.type === "enviar-nv1")?.scope;

    function activateProgram(definition: EffectDefinition, action: Extract<SetupAction, { type: "ativar" }>): void {
      const { targetSlot, targetSide, discardIndex, slot } = action;
      const scope = targetScope(definition);
      const targetState = targetSide === "proprio" ? own : other;
      if (scope === "campo") {
        const hasTargets = activeLevelOne(own).length + activeLevelOne(other).length > 0;
        const validTarget = targetSlot === undefined ? !hasTargets && targetSide === undefined
          : (targetSide === "proprio" || targetSide === "oponente") && activeLevelOne(targetState).includes(targetSlot);
        if (!validTarget) throw new Error("Alvo ou descarte inválido.");
      } else if (targetSide !== undefined ||
        (scope === "oponente" ? targetSlot === undefined || !opponentTargets(definition).includes(targetSlot)
          : targetSlot !== undefined)) {
        throw new Error("Alvo inválido ou custo indisponível.");
      }
      const hasHandDiscard = definition.steps.flat().some((step) => step.type === "descartar-criatura-da-mao");
      const discards = hasHandDiscard ? discardChoices() : [];
      if (discardIndex === undefined ? discards.length > 0 : !discards.includes(discardIndex)) {
        throw new Error("Alvo ou descarte inválido.");
      }

      executeEffect(definition, (step) => {
        switch (step.type) {
          case "comprar": return () => drawForEffect(player, step.count);
          case "perder-pv":
            return own.life >= step.count ? () => { own.life -= step.count; } : undefined;
          case "enviar-nv1": {
            if (targetSlot === undefined) return undefined;
            const index = targetSlot - 1;
            const target = targetState.creatures[index];
            if (!target?.faceUp || target.card.level !== "NV1") return undefined;
            return () => {
              targetState.ether.push(target.card);
              targetState.creatures[index] = null;
            };
          }
          case "descartar-criatura-da-mao":
            return discardIndex === undefined ? undefined
              : () => { own.discard.push(own.hand.splice(discardIndex - 1, 1)[0]); };
          case "descartar-fonte":
            return () => {
              const source = own.support[slot - 1];
              if (!source) return;
              own.support[slot - 1] = null;
              own.discard.push(source.card);
            };
        }
      });
    }
    const activeSlots = (state: PlayerState) => state.creatures.flatMap((entry, index) =>
      entry?.faceUp ? [index + 1] : []);
    function fieldPositions(state: PlayerState): FieldPosition[] {
      const positions: FieldPosition[] = state.terrain ? [{ zone: "terreno" }] : [];
      state.creatures.forEach((entry, index) => {
        if (entry) positions.push({ zone: "criatura", slot: index + 1 });
      });
      state.support.forEach((entry, index) => {
        if (entry) positions.push({ zone: "apoio", slot: index + 1 });
      });
      return positions;
    }
    const ownPositions = () => fieldPositions(own);
    const hand = () => own.hand.map(({ id, name }) => ({ id, name }));
    const observe = (): OpeningView => ({
      deckName: own.deckName, hand: hand(), mulligansRemaining: own.mulligansRemaining,
      legalActions: phase === "mulligan" && !own.kept && own.mulligansRemaining > 0 ? ["mulligan"] : [],
    });
    const observeSetup = (): SetupView => ({
      phase, rolls: [...rolls], initiative, activePlayer, hand: hand(),
      turn, turnEvents: turnEvents.map((event) => ({ ...event })),
      legalTurnActions: activePlayer !== player || abyssChoice ? []
        : phase === "turno-um" || phase === "compra" ? ["comprar"]
        : phase === "preparacao" ? ["passar"]
        : phase === "transicao" ? ["iniciar"] : [],
      ownField: fieldView(own, true), opponentField: fieldView(other, false),
      pendingEffects: pendingEffects.length + Number(abyssChoice !== undefined),
      requiredDiscards: abyssChoice && abyssChoice.player !== player ? 2 : 0,
      discardFieldTargets: abyssChoice && abyssChoice.player !== player ? ownPositions() : [],
      resolvedEntryEffects: [...resolvedEntryEffects],
      legalActivations: own.support.flatMap((slot, index) => {
        if (!activationAllowed(slot)) return [];
        const definition = effectFor(slot.card.id);
        const available = definition
          ? targetScope(definition) !== "oponente" || opponentTargets(definition).length > 0
          : slot.card.id === ecoDoAbismo || (slot.card.id === homemDoSaco && activeSlots(own).length + activeSlots(other).length > 0);
        return available ? [index + 1] : [];
      }),
      activationTargets: own.support.flatMap((slot, index) => {
        if (!activationAllowed(slot)) return [];
        const definition = effectFor(slot.card.id);
        if (!definition || targetScope(definition) !== "oponente") return [];
        const targets = opponentTargets(definition);
        return targets.length > 0 ? [{ slot: index + 1, opponentCreatureSlots: targets }] : [];
      }),
      travelerChoices: own.support.flatMap((slot, index) =>
        activationAllowed(slot) && targetScope(effectFor(slot.card.id)) === "campo" ? [{
          slot: index + 1, ownCreatureSlots: activeLevelOne(own),
          opponentCreatureSlots: activeLevelOne(other), discardIndices: discardChoices(),
        }] : []),
      voidChoices: own.support.flatMap((slot, index) =>
        activationAllowed(slot) && slot.card.id === ecoDoVazio
          ? [{ slot: index + 1, sendTargets: ownPositions(), boostSlots: activeSlots(own) }] : []),
      trapChoices: own.support.flatMap((slot, index) =>
        activationAllowed(slot) && slot.card.id === homemDoSaco
          ? [{ slot: index + 1, ownSlots: activeSlots(own), opponentSlots: activeSlots(other) }] : []),
      placements: !abyssChoice && (phase === "turno-zero" || phase === "preparacao") && activePlayer === player
        ? own.hand.flatMap((card, index) => {
          const type = placementOf(card);
          const creatureSlotAvailable = type !== "nv1" && type !== "evolucao"
            || (phase === "turno-zero" && type === "nv1" ? !own.creatures[0] : own.creatures.includes(null));
          if (!type || own.used.has(type) || !creatureSlotAvailable) return [];
          const terrain = card.type.startsWith("Terreno");
          const targets: PlacementSide[] = [];
          if (type !== "apoio" || terrain || own.support.includes(null)) targets.push("proprio");
          if (type === "apoio" && (terrain || (card.type === "Pilha" && other.support.includes(null)))) {
            targets.push("oponente");
          }
          return targets.length ? [{ index: index + 1, type, targets }] : [];
        }) : [],
    });

    function place(action: Extract<SetupAction, { type: "baixar" }>): void {
      const { placement, handIndices } = action;
      if (own.used.has(placement)) throw new Error("Categoria já usada nesta preparação.");
      const indices = [...new Set(handIndices)];
      const max = placement === "instantanea" ? 3 : 1;
      if (indices.length !== handIndices.length || !indices.length || indices.length > max ||
          indices.some((index) => !Number.isInteger(index) || index < 1 || index > own.hand.length)) {
        throw new Error("Seleção de cartas inválida.");
      }
      const cards = indices.map((index) => own.hand[index - 1]);
      const card = cards[0];
      if (cards.some((entry) => placementOf(entry) !== placement || entry.name !== card.name)) {
        throw new Error("Carta incompatível com a jogada de preparação.");
      }
      const terrain = card.type.startsWith("Terreno");
      const pile = card.type === "Pilha";
      if (action.target === "oponente" && (placement !== "apoio" || (!terrain && !pile))) {
        throw new Error("Somente Terrenos e Pilhas podem ser colocados no campo adversário.");
      }
      const target = action.target === "oponente" ? other : own;
      let entered: FieldCard | undefined;
      if (placement === "nv1" || placement === "evolucao") {
        const slot = phase === "turno-zero" && placement === "nv1" ? 0 : own.creatures.indexOf(null);
        if (slot < 0 || own.creatures[slot]) throw new Error("Slot de criatura indisponível.");
        entered = { card, faceUp: placement === "nv1", turnsInField: 0 };
        own.creatures[slot] = entered;
      } else if (placement === "apoio") {
        if (terrain) {
          if (target.terrain) target.discard.push(target.terrain.card);
          target.terrain = { card, faceUp: true, turnsInField: 0 };
        } else {
          const slot = target.support.indexOf(null);
          if (slot < 0) throw new Error("Sem slot de apoio disponível.");
          target.support[slot] = { card, faceUp: pile, turnsInField: 0 };
        }
      }
      for (const index of indices.sort((a, b) => b - a)) own.hand.splice(index - 1, 1);
      own.used.add(placement);
      if (placement === "instantanea") {
        for (const instant of cards) pendingEffects.push({ player, card: instant, trigger: "instantanea" });
      } else if (entered?.faceUp) {
        const creature = entered;
        const effects: Parameters<typeof resolveWindow>[0][number][] = [];
        const sources: CatalogCard[] = [];
        for (const side of players) {
          const swamp = side.terrain;
          if (swamp?.card.id !== pantanoSussurrante || swampTurns.get(swamp) === turn) continue;
          sources.push(swamp.card);
          effects.push({ priority: "terreno", resolve: () => {
            swampTurns.set(swamp, turn);
            creature.modifier = (creature.modifier ?? 0) - 1;
            if (Number(card.power_life) + creature.modifier <= 0 && Number(card.power_life) > 0) {
              own.creatures[own.creatures.indexOf(creature)] = null;
              own.discard.push(card);
            }
            resolvedEntryEffects.push(swamp.card.name);
          } });
        }
        for (const source of own.creatures) {
          if (source === creature || !source?.faceUp || source.card.id !== colecionadorDeOssos) continue;
          sources.push(source.card);
          effects.push({ priority: "continuo", resolve: () => {
            own.createdBones++;
            resolvedEntryEffects.push(source.card.name);
          } });
        }
        const draws = card.id === gataDasPoesias ? 1
          : card.id === criancaDaLagoa && players.some((side) => side.terrain?.card.id === beiraDoRio) ? 2 : 0;
        if (draws || card.id === ogroDosCranios) {
          sources.push(card);
          effects.push({ priority: "ativado", resolve: () => {
            if (card.id === ogroDosCranios) own.createdBones++;
            else drawForEffect(player, draws);
            resolvedEntryEffects.push(card.name);
          } });
        }
        const unresolved = resolveWindow(effects);
        for (const source of sources.slice(sources.length - unresolved)) {
          pendingEffects.push({ player, card: source, trigger: "entrada" });
        }
        const remaining = card.id === gataDasPoesias || card.id === criancaDaLagoa || card.id === ogroDosCranios
          ? [card.special, card.synergy] : [card.effect, card.special, card.synergy, card.description];
        if (remaining.some((value) => typeof value === "string" && value.trim() !== "")) {
          pendingEffects.push({ player, card, trigger: "entrada" });
        }
      } else if (terrain && card.id !== pantanoSussurrante &&
          [card.effect, card.special, card.synergy, card.description].some((value) =>
            typeof value === "string" && value.trim() !== "")) {
        pendingEffects.push({ player, card, trigger: "entrada" });
      }
    }

    return {
      observe, observeSetup,
      mulligan() {
        if (phase !== "mulligan" || own.kept) throw new Error("Mão inicial já confirmada.");
        if (own.mulligansRemaining === 0) throw new Error("Limite de 3 mulligans atingido.");
        const nextHandSize = own.hand.length - 1;
        own.drawPile.push(...own.hand);
        shuffle(own.drawPile, own.random);
        own.hand = own.drawPile.splice(0, nextHandSize);
        own.mulligansRemaining--;
        return observe();
      },
      prepare(action) {
        if (abyssChoice) {
          if (action.type !== "descartar" || player === abyssChoice.player) {
            throw new Error("Aguardando a escolha de descarte do Eco do Abismo.");
          }
          const indices = [...new Set(action.handIndices)];
          const positions = action.fieldTargets ?? [];
          const positionKey = (target: FieldPosition) => target.zone === "terreno"
            ? target.zone : `${target.zone}:${target.slot}`;
          const available = new Set(ownPositions().map(positionKey));
          const selected = new Set(positions.map(positionKey));
          if (action.handIndices.length + positions.length !== 2 ||
              indices.length !== action.handIndices.length || selected.size !== positions.length ||
              [...selected].some((key) => !available.has(key)) ||
              indices.some((index) => !Number.isInteger(index) || index < 1 || index > own.hand.length)) {
            throw new Error("Escolha duas cartas diferentes da sua mão e/ou do seu campo.");
          }
          const { player: sourcePlayer, slotIndex, source } = abyssChoice;
          resolveWindow([{ priority: "ativado", resolve: () => {
            for (const index of indices.sort((a, b) => b - a)) {
              own.discard.push(own.hand.splice(index - 1, 1)[0]);
            }
            for (const target of positions) {
              if (target.zone === "terreno") {
                own.discard.push(own.terrain!.card);
                own.terrain = null;
              } else {
                const cards = target.zone === "criatura" ? own.creatures : own.support;
                own.discard.push(cards[target.slot - 1]!.card);
                cards[target.slot - 1] = null;
              }
            }
            drawForEffect(sourcePlayer, 1);
            other.support[slotIndex] = null;
            other.discard.push(source.card);
          } }]);
          abyssChoice = undefined;
          return observeSetup();
        }
        if (action.type === "ativar-vazio") {
          const sourceIndex = action.slot - 1;
          const source = own.support[sourceIndex];
          if (!Number.isInteger(action.slot) || !activationAllowed(source) || source.card.id !== ecoDoVazio) {
            throw new Error("Ativação indisponível nesta janela.");
          }
          const { send, boostSlot } = action;
          if (!send || !ownPositions().some((position) =>
            position.zone === send.zone && (position.zone === "terreno" ||
              (send.zone !== "terreno" && position.slot === send.slot)))) {
            throw new Error("Selecione uma carta do seu campo para enviar ao Éther.");
          }
          const boostOptions = activeSlots(own).filter((index) => send.zone !== "criatura" || index !== send.slot);
          if (boostSlot === undefined ? boostOptions.length > 0 : !boostOptions.includes(boostSlot)) {
            throw new Error("Selecione uma criatura sua ativa que permaneça no campo.");
          }
          resolveWindow([{ priority: "ativado", resolve: () => {
            if (send.zone === "terreno") {
              own.ether.push(own.terrain!.card);
              own.terrain = null;
            } else {
              const zone = send.zone === "criatura" ? own.creatures : own.support;
              own.ether.push(zone[send.slot - 1]!.card);
              zone[send.slot - 1] = null;
            }
            if (boostSlot !== undefined) {
              const creature = own.creatures[boostSlot - 1]!;
              creature.modifier = (creature.modifier ?? 0) + 2;
            }
            if (own.support[sourceIndex] === source) {
              own.support[sourceIndex] = null;
              own.discard.push(source.card);
            }
          } }]);
          return observeSetup();
        }
        if (action.type === "ativar") {
          const slot = own.support[action.slot - 1];
          if (!Number.isInteger(action.slot) || !activationAllowed(slot)) {
            throw new Error("Ativação indisponível nesta janela.");
          }
          const definition = effectFor(slot.card.id);
          if (definition) {
            activateProgram(definition, action);
            return observeSetup();
          }
          let resolve: () => void;
          let returnToHand = false;
          if (slot.card.id === homemDoSaco) {
            const side = action.targetSide === "proprio" ? own : other;
            const target = action.targetSlot;
            if ((action.targetSide !== "proprio" && action.targetSide !== "oponente") ||
                target === undefined || !activeSlots(side).includes(target) || action.discardIndex !== undefined) {
              throw new Error("Selecione uma criatura ativa para descartar.");
            }
            resolve = () => {
              side.discard.push(side.creatures[target - 1]!.card);
              side.creatures[target - 1] = null;
              returnToHand = activeSlots(other).length === 3;
            };
          } else if (slot.card.id === ecoDoAbismo) {
            if (action.targetSlot !== undefined || action.targetSide !== undefined || action.discardIndex !== undefined) {
              throw new Error("Eco do Abismo exige que o adversário escolha o descarte.");
            }
            if (other.hand.length + fieldPositions(other).length >= 2) {
              slot.faceUp = true;
              abyssChoice = { player, slotIndex: action.slot - 1, source: slot };
              return observeSetup();
            }
            resolve = () => {};
          } else {
            throw new Error("O efeito desta carta ainda está pendente.");
          }
          resolveWindow([{ priority: slot.card.id === homemDoSaco ? "armadilha" : "ativado", resolve: () => {
            resolve();
            own.support[action.slot - 1] = null;
            (returnToHand ? own.hand : own.discard).push(slot.card);
          } }]);
          return observeSetup();
        }
        if (action.type === "manter" && phase === "mulligan" && !own.kept) {
          own.kept = true;
          if (other.kept) {
            phase = "turno-zero";
            activePlayer = initiative;
          }
          return observeSetup();
        }
        if (activePlayer !== player) {
          throw new Error("Jogada indisponível nesta fase ou fora da sua vez.");
        }
        if (phase !== "turno-zero") {
          if (phase === "transicao" && action.type === "iniciar") {
            phase = "compra";
          } else if ((phase === "turno-um" || phase === "compra") && action.type === "comprar") {
            const card = own.drawPile.shift();
            if (!card) {
              turnEvents.push({ type: "compra-sem-carta", player, turn });
              phase = "baralho-vazio";
              activePlayer = null;
            } else {
              own.hand.push(card);
              own.used.clear();
              phase = "preparacao";
              turnEvents.push({ type: "inicio", player, turn });
            }
          } else if (phase === "preparacao" && action.type === "baixar") {
            place(action);
          } else if (phase === "preparacao" && action.type === "passar") {
            turnEvents.push({ type: "fim", player, turn });
            for (const card of [...own.creatures, ...own.support, own.terrain]) {
              if (card) card.turnsInField++;
            }
            if (opponent === initiative) turn++;
            phase = "transicao";
            activePlayer = opponent;
          } else {
            throw new Error("Ação indisponível nesta fase.");
          }
          return observeSetup();
        }
        if (action.type === "baixar") place(action);
        else if (action.type === "encerrar") own.finished = true;
        else throw new Error("Ação indisponível no Turno 0.");

        if (activePlayer === null) return observeSetup();
        if (own.finished && other.finished) {
          phase = "turno-um";
          turn = 1;
          activePlayer = initiative;
        } else {
          activePlayer = other.finished ? player : opponent;
        }
        return observeSetup();
      },
    };
  }
  return [session(0), session(1)];
}
