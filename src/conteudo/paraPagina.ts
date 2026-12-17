// O que a página publicada leva do banco. Campos de trabalho da curadoria (revisão, motivo de
// inclusão, verificação das referências, etiquetas, dados bibliográficos já contidos na
// citação) ficam fora do index.html. A agenda e a explicação usam só o que fica.
export const FORA_DO_DESAFIO = ["revisao", "motivo_inclusao", "tags", "subtema"];
export const FORA_DA_REFERENCIA = ["verificacao", "titulo", "autores", "veiculo", "acessado_em", "ano", "tipo"];

export function bancoParaPagina<T>(bancoOriginal: T): T {
  const b = JSON.parse(JSON.stringify(bancoOriginal));
  for (const d of b.desafios) {
    for (const k of FORA_DO_DESAFIO) delete d[k];
    // A agenda usa só a conta; a lista de chutes é trabalho de curadoria.
    if (d.ambiguidade) delete d.ambiguidade.concorrentes;
  }
  const refs = Array.isArray(b.referencias) ? b.referencias : Object.values(b.referencias);
  for (const r of refs as Record<string, unknown>[]) for (const k of FORA_DA_REFERENCIA) delete r[k];
  return b;
}
