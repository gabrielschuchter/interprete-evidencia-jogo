import type { IncomingMessage, ServerResponse } from "node:http";
import react from "@vitejs/plugin-react";
import { type Connect, type Plugin, defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";
import { tratadorDoJogo } from "./src/servidor/jogo";

// A página não leva o banco: em produção quem responde é api/jogo.mjs (função da Vercel). Aqui o
// mesmo tratador atende /api/jogo no `npm run dev` e no `npm run preview`, para jogar e testar local.
function servicoDoJogo(): Plugin {
  const tratar = tratadorDoJogo();
  const meio: Connect.NextHandleFunction = (req: IncomingMessage, res: ServerResponse, next) => {
    const caminho = (req.url ?? "").split("?")[0];
    if (caminho !== "/api/jogo" && caminho !== "/jogos/partida/api") return next();
    void tratar(new Request(`http://local${req.url}`, { method: req.method })).then(async (r) => {
      res.statusCode = r.status;
      r.headers.forEach((v, k) => res.setHeader(k, v));
      res.end(await r.text());
    });
  };
  return {
    name: "servico-do-jogo",
    configureServer: (s) => void s.middlewares.use(meio),
    configurePreviewServer: (s) => void s.middlewares.use(meio),
  };
}

// Um único index.html com tudo embutido.
export default defineConfig({
  plugins: [servicoDoJogo(), react(), viteSingleFile()],
  build: { outDir: "dist", assetsInlineLimit: 100_000_000, cssCodeSplit: false },
});
