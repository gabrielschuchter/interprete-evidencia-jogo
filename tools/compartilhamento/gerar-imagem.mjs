// Gera public/compartilhar.png (1200x630) a partir de imagem.html. Precisa do Playwright com
// Chromium instalado (não é dependência do projeto): node tools/compartilhamento/gerar-imagem.mjs
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import path from "node:path";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const aqui = path.dirname(fileURLToPath(import.meta.url));
const saida = path.join(aqui, "../../public/compartilhar.png");

const navegador = await chromium.launch();
const pagina = await navegador.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await pagina.goto("file://" + path.join(aqui, "imagem.html"), { waitUntil: "networkidle" });
await pagina.evaluate(() => document.fonts.ready);
await pagina.screenshot({ path: saida, type: "png" });
await navegador.close();
console.log("ok:", saida);
