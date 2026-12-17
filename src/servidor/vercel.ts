// Entrada da função da Vercel (vira api/jogo.mjs com `npm run api`). O formato `fetch` é o
// padrão da web: o mesmo arquivo serve em outras hospedagens que aceitam esse formato.
import { tratadorDoJogo } from "./jogo";

const tratar = tratadorDoJogo();

export default { fetch: tratar };
export { tratar };
