import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { type Plugin, defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";
import { bancoParaPagina } from "./src/conteudo/paraPagina";

// A página leva só o que o jogo mostra (src/conteudo/paraPagina.ts); os testes leem o banco inteiro.
function bancoDaPagina(): Plugin {
  const ID = "virtual:banco-pagina";
  return {
    name: "banco-da-pagina",
    resolveId: (id) => (id === ID ? `\0${ID}` : null),
    load(id) {
      if (id !== `\0${ID}`) return null;
      const caminho = fileURLToPath(new URL("./src/conteudo/banco.json", import.meta.url));
      this.addWatchFile(caminho);
      const b = bancoParaPagina(JSON.parse(readFileSync(caminho, "utf8")));
      return `export default JSON.parse(${JSON.stringify(JSON.stringify(b))});`;
    },
  };
}

// Um único index.html com tudo embutido: é o formato da página publicada no Claude.
export default defineConfig({
  plugins: [bancoDaPagina(), react(), viteSingleFile()],
  build: { outDir: "dist", assetsInlineLimit: 100_000_000, cssCodeSplit: false },
});
