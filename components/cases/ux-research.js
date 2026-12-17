caseComponents.research = {
  markup: `
<article class="case">
  <div class="case-cover is-yellow" data-case="research">
    <div class="cover-layer">
      <div class="cover cover-research">
        <div class="board">
          <div class="note-cluster"><span>Conferência manual</span></div>
          <div
            class="sticky-note"
            style="left: 4%; top: 10%; background: #fff; transform: rotate(-4deg)"
          >
            "Exporto tudo pra planilha pra conferir"
          </div>
          <div
            class="sticky-note"
            style="left: 30%; top: 8%; background: #ffdfe6; transform: rotate(3deg)"
          >
            "Toda segunda faço isso na mão"
          </div>
          <div
            class="sticky-note"
            style="left: 6%; top: 52%; background: #d9f2e4; transform: rotate(2deg)"
          >
            "Não confio no número da tela"
          </div>
          <div
            class="sticky-note"
            style="left: 31%; top: 50%; background: #e5e0ff; transform: rotate(-3deg)"
          >
            "Perco uma manhã só nisso"
          </div>
          <i class="connector"></i>
          <div class="panel insight">
            <b>Padrão encontrado</b
            ><small>3 de 4 clientes conferem os dados fora do produto</small>
            <div class="match-bar"><i></i></div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div class="case-info">
    <small>UX Research</small>
    <h3>Pesquisa contínua com clientes</h3>
    <dl class="case-details">
      <dt>Desafio</dt>
      <dd>
        Feedbacks de 18 clientes B2B dispersos entre pesquisas, apresentações e treinamentos.
      </dd>
      <dt>Resultado</dt>
      <dd>
        Cada dor avaliada para definir o melhor caminho: automatizar, virar produto ou corrigir
        como problema de usabilidade.
      </dd>
    </dl>
    <ul class="case-tags">
      <li>Entrevistas</li>
      <li>Síntese de insights</li>
      <li>Priorização</li>
    </ul>
  </div>
</article>
`,

  async animate(cover, isRunning) {
    const notes = [...cover.querySelectorAll(".sticky-note")];
    const matchBar = cover.querySelector(".match-bar i");
    const insight = cover.querySelector(".insight");
    const insightText = insight.querySelector("small");
    const describe = (count) => `${count} de 4 clientes conferem os dados fora do produto`;

    while (isRunning()) {
      matchBar.style.width = "0%";
      insightText.textContent = describe(0);
      insight.classList.remove("pop");

      for (let i = 0; i < notes.length && isRunning(); i++) {
        notes[i].classList.add("is-lifted");
        await wait(420);
        notes[i].classList.remove("is-lifted");
        if (i < 3) {
          matchBar.style.width = `${25 * (i + 1)}%`;
          insightText.textContent = describe(i + 1);
        }
      }
      if (!isRunning()) return;

      insight.classList.add("pop");
      await wait(2200);
    }
  },
};
