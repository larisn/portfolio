
<h1 align="center">
<img src="assets/favicon.svg" width="50px"><br>Portfólio - Larissa Santos
</h1>
<br>

![Desktop](https://github.com/larisn/portfolio/blob/main/assets/img/preview-pc.png)

<br>

<div align="center">
  <p><a href="https://larisn.vercel.app/">Clique para ir para o portfólio</a></p>
</div>

## ✨ Seções
O site possui sete partes:

- **Home:** Apresentação como Product Designer, com cards animados que simulam um arquivo de design em andamento.
- **Na prática:** Situações reais da rotina de produto, com desafio e resultado de cada uma. Os cards rolam na horizontal e as capas se animam conforme a navegação.
- **Do problema à solução:** O processo de trabalho, da pesquisa com usuários à evolução contínua do produto.
- **Validar antes de construir:** Como a base em desenvolvimento ajuda a validar soluções, com uma lente que revela o código por trás da interface.
- **Tecnologias:** Faixa animada com as ferramentas e tecnologias que uso.
- **Trajetória:** Linha do tempo com experiências e formação.
- **Contato:** E-mail e links para LinkedIn e GitHub.
<br>

---

## 💻 Tecnologias utilizadas:

Para o desenvolvimento deste site utilizei as seguintes tecnologias:

* HTML
* CSS
* JavaScript
* Figma

---

## 🚀 Como rodar localmente

O site é estático, sem etapa de build. Na raiz do projeto, rode um servidor local:

```bash
npx serve .
# ou
python3 -m http.server 8000
```

Depois abra `http://localhost:3000` (serve) ou `http://localhost:8000` (Python).

---

## 🗂️ Estrutura

```
index.html                 Página principal
logs.html, dce.html        Páginas dos estudos de caso
styles.css                 Estilos de todas as páginas
script.js                  Interações e animações gerais
data/cases.js              Ordem dos cases, "Do problema à solução" e "Trajetória"
components/cases/*.js      Um arquivo por case: markup do card e animação do mockup
components/render.js       Monta cases, processo e trajetória no index.html
assets/                    Favicon e imagens
```

### Adicionar um novo estudo de caso

1. Crie `components/cases/<nome>.js` registrando `caseComponents.<id>` com `markup` e, se houver, `animate`.
2. Adicione o `<id>` em `caseOrder` dentro de `data/cases.js`.
3. Inclua o novo arquivo no `index.html`, antes de `components/render.js`.
4. Se o case tiver página própria, crie o `.html` e aponte o `case-link` do card para ela.

---

## ☁️ Deploy

O deploy é automático na Vercel a cada push na branch `main`. Não há comando de build nem diretório de saída: a Vercel publica os arquivos da raiz.

---

## 🎐 Licença
Esse projeto está sob licença. Clique no arquivo [LICENÇA](https://github.com/larisn/larisn/blob/main/LICENSE.md) para ver mais detalhes.

<br>

---

Feito com 💛 by larisn
