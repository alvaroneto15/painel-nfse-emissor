# Painel NFS-e Nacional e Emissor (protótipo WebISS)

Protótipo navegável com dados anonimizados. Abra `index.html` ou o link do GitHub Pages.

- Visão Município e portal do contribuinte
- Login gov.br (simulado), emissão de DPS/NFS-e pelo Sistema Nacional (simulada), guias de ISS, cofre do certificado A1
- Consulta de CNPJ por API pública (BrasilAPI / CNPJ.ws)
- Alíquotas de ISSQN da base oficial do Portal NFS-e (extração de 03/09/2026, 5.341 municípios), em `aliq/` por UF
- DANFSe gerado pelo gerador oficial da Receita Federal ([calculadora-rtc-gerador-danfse](https://github.com/receitafederal/calculadora-rtc-gerador-danfse), licença MIT), compilado para WebAssembly (`danfse.wasm`)
- Tabelas NBS × cClassTrib × cIndOp e regra de base IBS/CBS da NFS-e extraídas da calculadora oficial ([calculadora-rtc-regime-regular](https://github.com/receitafederal/calculadora-rtc-regime-regular), MIT)

Nenhuma DPS é transmitida e nenhum certificado real é lido.

## Modelos

- **Modelo atual (identidade visual v2):** `index.html` na raiz.
- **Modelo WebISS (layout do sistema mãe):** `webiss/index.html` (cabeçalho verde, menu lateral cinza, painéis, tabelas e emissor no padrão Gestão ISS). O tema fica em `webiss/tema-webiss.css` e `webiss/tema-webiss.js`, embutidos na página. Usa os mesmos `danfse.wasm` e `aliq/` da raiz e compartilha os dados salvos no navegador com o modelo atual.
