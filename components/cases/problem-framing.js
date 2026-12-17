caseComponents.framing = {
  markup: `
<article class="case">
  <div class="case-cover" data-case="framing">
    <div class="cover-layer">
      <div class="cover cover-framing">
        <div class="framing-board">
          <div class="request-card" data-step>
            <small>Pedido do cliente</small>
            <p>“Quero receber um e-mail a cada atualização”</p>
          </div>
          <div class="framing-question" data-step>
            <span class="question">Para quê?</span
            ><span class="answer">Saber quando algo trava</span>
          </div>
          <div class="framing-question" data-step>
            <span class="question">Quando isso importa?</span
            ><span class="answer">Só quando dá problema</span>
          </div>
          <div class="framing-result" data-step>
            <div>
              <small>Dor real</small>
              <p>Não deixar passar um problema no meio de tantas atualizações</p>
            </div>
            <div class="is-solution">
              <small>Solução proposta</small>
              <p>Alerta só quando algo dá errado, com o próximo passo</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div class="case-info">
    <small>Problem Framing</small>
    <h3>Entender o pedido por trás do pedido</h3>
    <dl class="case-details">
      <dt>Desafio</dt>
      <dd>
        Um cliente pediu uma funcionalidade específica, mas o pedido não explicava qual problema
        ele queria resolver.
      </dd>
      <dt>Resultado</dt>
      <dd>
        Investigação da necessidade real, que levou a uma solução mais simples do que a pedida
        inicialmente.
      </dd>
    </dl>
    <ul class="case-tags">
      <li>Entrevista</li>
      <li>Definição de problema</li>
      <li>Simplificação</li>
    </ul>
  </div>
</article>
`,

  async animate(cover, isRunning) {
    const steps = [...cover.querySelectorAll("[data-step]")];

    while (isRunning()) {
      steps.forEach((step) => step.classList.add("is-hidden"));
      await wait(400);

      for (const step of steps) {
        if (!isRunning()) return;
        step.classList.remove("is-hidden");
        await wait(900);
      }
      await wait(2600);
    }
  },
};
