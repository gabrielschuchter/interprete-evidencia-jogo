// Gera api/jogo.mjs: a função do jogo num arquivo só, com o banco dentro. Rodar depois de mudar
// o banco ou qualquer arquivo de src/motor, src/servidor ou src/conteudo (npm run api).
// O teste testes/api-http.test.ts confere se o arquivo gerado está em dia.
import { build } from "esbuild";
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { assinaturaDasFontes } from "./assinatura-api.mjs";

const raiz = fileURLToPath(new URL("..", import.meta.url));
const r = await build({
  entryPoints: [`${raiz}src/servidor/vercel.ts`],
  bundle: true,
  format: "esm",
  platform: "neutral",
  target: "es2022",
  write: false,
  legalComments: "none",
});
const cabecalho = `// GERADO por scripts/montar-api.mjs (npm run api). Não editar à mão.\n// fontes: ${assinaturaDasFontes(raiz)}\n`;
writeFileSync(`${raiz}api/jogo.mjs`, cabecalho + r.outputFiles[0].text);
console.log("api/jogo.mjs gerado");
