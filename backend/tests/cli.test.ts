import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { expect, test } from "vitest";

test("inicia o terminal compilado", () => {
  const entryPoint = fileURLToPath(new URL("../dist/cli.js", import.meta.url));
  const output = execFileSync(process.execPath, [entryPoint, "--seed", "42"], {
    encoding: "utf8",
    input: "/mulligan\n/mulligan\n/mulligan\n/mulligan\n/sair\n",
    timeout: 5_000,
  });

  expect(output).toContain("Éther Training Arena — terminal iniciado.");
  expect(output).toContain("Deck: Novo delírio | Semente: 42");
  expect(output).not.toContain("NecroLock");
  expect([...output.matchAll(/^Mão \((\d+)\):/gm)].map((match) => Number(match[1])))
    .toEqual([6, 5, 4, 3]);
  expect(output).toContain("Limite de 3 mulligans atingido.");
});
