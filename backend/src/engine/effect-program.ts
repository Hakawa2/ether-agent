import { effectPriorities, resolveWindow } from "./effects.js";

export type EffectAction =
  | { readonly type: "comprar" | "perder-pv"; readonly count: number }
  | { readonly type: "enviar-nv1"; readonly scope: "oponente" | "campo" }
  | { readonly type: "descartar-criatura-da-mao" | "descartar-fonte" };

export interface EffectDefinition {
  readonly priority: keyof typeof effectPriorities;
  // Cada grupo é uma etapa de DEPOIS. As ações do grupo formam um E.
  readonly steps: readonly (readonly EffectAction[])[];
}

type PrepareAction = (action: EffectAction) => (() => void) | undefined;

export function executeEffect(definition: EffectDefinition, prepare: PrepareAction): void {
  resolveWindow([{ priority: definition.priority, resolve: () => {
    for (const group of definition.steps) {
      const actions = group.map(prepare);
      if (!actions.every((action) => action !== undefined)) continue;
      for (const action of actions) action();
    }
  } }]);
}

const discardSource = [{ type: "descartar-fonte" }] as const;

const definitions = new Map<string, EffectDefinition>([
  ["692bba7f0d78f8c124fac7ec", {
    priority: "ativado",
    steps: [[{ type: "comprar", count: 2 }], discardSource],
  }],
  ["692bba7f0d78f8c124fac884", {
    priority: "ativado",
    steps: [[{ type: "enviar-nv1", scope: "campo" }], [{ type: "descartar-criatura-da-mao" }], discardSource],
  }],
  ["695c41077bf719c4430c298c", {
    priority: "ativado",
    steps: [[{ type: "enviar-nv1", scope: "oponente" }, { type: "perder-pv", count: 2 }], discardSource],
  }],
]);

export function effectFor(cardId: string): EffectDefinition | undefined {
  return definitions.get(cardId);
}
