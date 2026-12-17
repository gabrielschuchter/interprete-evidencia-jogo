// Grava o selo de revisão dos desafios dados (ids), depois de o pacote inteiro ter sido revisto:
// termo, seis dicas, explicação e lista de chutes. Também refaz a conta do mesmo tamanho.
// Uso: npm run selar -- pbe-001 nutricao-003
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";

const caminho = new URL("../src/conteudo/banco.json", import.meta.url);
const ids = process.argv.slice(2);
if (ids.length === 0) {
  console.error("Diga quais desafios foram revistos: npm run selar -- <id> [<id> ...]");
  process.exit(1);
}
const letras = (s) => s.normalize("NFD").replace(/\p{M}/gu, "").toUpperCase().replace(/[^A-Z]/g, "");
const banco = JSON.parse(readFileSync(caminho, "utf8"));
for (const id of ids) {
  const d = banco.desafios.find((x) => x.id === id);
  if (!d) throw new Error(`desafio ${id} não existe`);
  const conc = d.ambiguidade?.concorrentes ?? [];
  d.ambiguidade = { concorrentes: conc, mesmo_tamanho: conc.filter((c) => letras(c).length === d.termo.tamanho).length };
  const base = JSON.stringify({ termo: d.termo.normalizado, dicas: d.dicas.map((x) => x.texto), concorrentes: conc });
  d.revisao.selo = createHash("sha256").update(base).digest("hex").slice(0, 12);
  console.log(`${id}: selo ${d.revisao.selo}, ${d.ambiguidade.mesmo_tamanho} chutes do mesmo tamanho`);
}
writeFileSync(caminho, JSON.stringify(banco, null, 1));
