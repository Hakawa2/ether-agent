export const effectPriorities = {
  terreno: 0,
  instantanea: 1,
  armadilha: 2,
  continuo: 3,
  ativado: 4,
} as const;

interface Effect {
  readonly priority: keyof typeof effectPriorities;
  resolve(): void;
}

// Manual §8: effects at the same priority require a ruling before they run.
export function resolveWindow(effects: readonly Effect[]): number {
  let unresolved = 0;
  for (const priority of Object.keys(effectPriorities) as Effect["priority"][]) {
    const next = effects.filter((effect) => effect.priority === priority);
    if (next.length > 1) {
      unresolved += next.length;
    } else if (unresolved > 0) {
      unresolved += next.length;
    } else {
      next[0]?.resolve();
    }
  }
  return unresolved;
}

export function canActivateSupport(
  type: string,
  window: "propria" | "adversaria" | "defesa-propria" | "transicao-propria" | "fechada",
): boolean {
  const ownWindow = window === "propria" || window === "defesa-propria" || window === "transicao-propria";
  if (type === "Efeito de ativação") return ownWindow;
  return type === "Armadilha" && (ownWindow || window === "adversaria");
}
