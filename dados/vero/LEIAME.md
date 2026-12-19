# VERO (dicionário do servidor)

`pt_BR.dic` e `pt_BR.aff` são o VERO, verificador ortográfico do LibreOffice para o português do
Brasil, copiados sem mudança de https://github.com/LibreOffice/dictionaries (pasta `pt_BR`, commit
79195b017e6d70151337856c59e7d13d311d6630, baixado em 19/12/2026). Licença: LGPLv3 e MPL, autoria
e créditos em `README_pt_BR.txt`.

O jogo não usa estes arquivos direto: `python3 -I tools/gerar-dicionario.py` gera
`src/servidor/dicionario.json` (sem acento), que o servidor lê. Depois de gerar, rode
`npm run api` e os testes.
