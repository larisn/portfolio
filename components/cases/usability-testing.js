caseComponents.usability = {
  markup: `
<article class="case">
  <div class="case-cover is-yellow" data-case="usability">
    <div class="cover-layer">
      <div class="cover cover-usability">
        <div class="session-pill"><i></i>Gravando<span class="timer">14:13</span></div>
        <div class="task-pill">Tarefa: compartilhar a visualização só com a Ana</div>
        <div class="prototype-screen">
          <div class="screen-header">
            <b>Minha visualização</b
            ><span class="share-button">Compartilhar<i class="click">1</i></span>
          </div>
          <div class="saved-columns">
            <span>Nome</span><span>Status</span><span>Responsável</span><span>Prazo</span>
          </div>
          <div class="share-panel">
            <small>Quem pode usar esta visualização?</small>
            <span class="share-option"
              ><i class="radio-dot"></i>Somente eu<i class="click">2</i></span
            >
            <span class="share-option"
              ><i class="radio-dot"></i>Todos da equipe<i class="click">3</i></span
            >
            <span class="missing-option"
              ><i class="radio-dot"></i>Escolher pessoas<i class="click is-hot">4</i
              ><em class="hesitation">essa opção não existia</em></span
            >
          </div>
        </div>
        <div class="user-quote">“Como eu compartilho só com uma pessoa?”</div>
      </div>
    </div>
  </div>
  <div class="case-info">
    <small>Usability Testing</small>
    <h3>Teste de usabilidade com o usuário</h3>
    <dl class="case-details">
      <dt>Desafio</dt>
      <dd>
        Entender se um novo fluxo era claro para o cliente antes de seguir para o
        desenvolvimento.
      </dd>
      <dt>Resultado</dt>
      <dd>
        Pontos de confusão identificados no uso do protótipo e ajustados antes da entrega para a
        engenharia.
      </dd>
    </dl>
    <ul class="case-tags">
      <li>Protótipo funcional</li>
      <li>Observação</li>
      <li>Iteração</li>
    </ul>
  </div>
</article>
`,

  async animate(cover, isRunning) {
    const clicks = [...cover.querySelectorAll(".click")];
    const notes = [".hesitation", ".user-quote"].map((selector) => cover.querySelector(selector));
    const timer = cover.querySelector(".timer");
    const hide = (element) => element.classList.add("is-hidden");
    const show = (element) => element.classList.remove("is-hidden");

    // The recording timer keeps counting while the session plays.
    let seconds = 14 * 60 + 13;
    const showTime = () => {
      const minutes = String(Math.floor(seconds / 60)).padStart(2, "0");
      timer.textContent = `${minutes}:${String(seconds % 60).padStart(2, "0")}`;
    };
    const clock = setInterval(() => {
      if (!isRunning()) return clearInterval(clock);
      seconds++;
      showTime();
    }, 1000);

    while (isRunning()) {
      [...clicks, ...notes].forEach(hide);
      await wait(500);

      for (const click of clicks) {
        if (!isRunning()) return;
        show(click);
        await wait(click.classList.contains("is-hot") ? 900 : 550);
      }

      for (const note of notes) {
        if (!isRunning()) return;
        show(note);
        await wait(900);
      }
      await wait(2200);
    }
  },
};
