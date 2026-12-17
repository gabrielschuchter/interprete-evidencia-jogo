// Impressão digital das fontes que entram em api/jogo.mjs.
import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const PASTAS = ["src/motor", "src/servidor", "src/conteudo"];

export function assinaturaDasFontes(raiz) {
  const h = createHash("sha256");
  for (const pasta of PASTAS) {
    const nomes = readdirSync(join(raiz, pasta))
      .filter((n) => /\.(ts|json)$/.test(n))
      .sort();
    for (const n of nomes) {
      h.update(`${pasta}/${n}\n`);
      h.update(readFileSync(join(raiz, pasta, n), "utf8").replace(/\r\n/g, "\n"));
    }
  }
  return h.digest("hex").slice(0, 16);
}
