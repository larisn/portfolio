# Portfólio Larissa Santos

Site estático (HTML, CSS e JS puros), sem build. Deploy automático na Vercel a cada push na `main`.

## Onde fica cada coisa
- `components/cases/*.js`: um arquivo por estudo de caso, com o markup do card (`markup`) e a animação do mockup (`animate`).
- `data/cases.js`: ordem dos cases (`caseOrder`), etapas de "Do problema à solução" (`processSteps`) e itens da "Trajetória" (`timeline`).
- `components/render.js`: monta cases, processo e trajetória no `index.html`.
- `script.js`: interações gerais (hero, scroll horizontal, lente de código, timeline). `logs.html` e `dce.html` também o usam.
- `styles.css`: estilos de todas as páginas.

## Regras
- Commits em Conventional Commits curtos, em inglês: `feat:`, `fix:`, `refactor:`, `docs:`.
- Commitar direto na `main` apenas os arquivos estritamente alterados.
- Não alterar textos, mockups ou visual existentes sem pedido explícito.
- Novo case: criar o arquivo em `components/cases/`, adicionar o id em `caseOrder` e incluir o script no `index.html` antes de `components/render.js`.
