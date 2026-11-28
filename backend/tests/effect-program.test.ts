import { expect, test } from "vitest";
import { executeEffect } from "../src/engine/effect-program.js";

test("§9: uma definição nova combina E e DEPOIS por dados", () => {
  let life = 1;
  const log: string[] = [];
  executeEffect({
    priority: "ativado",
    steps: [
      [{ type: "enviar-nv1", scope: "oponente" }, { type: "perder-pv", count: 2 }],
      [{ type: "comprar", count: 3 }],
      [{ type: "descartar-fonte" }],
    ],
  }, (action) => {
    switch (action.type) {
      case "enviar-nv1": return () => { log.push("envio"); };
      case "perder-pv": return life >= action.count ? () => { life -= action.count; } : undefined;
      case "comprar": return () => { log.push(`compra ${action.count}`); };
      case "descartar-fonte": return () => { log.push("descarte"); };
    }
  });
  expect(life).toBe(1);
  expect(log).toEqual(["compra 3", "descarte"]);
});
