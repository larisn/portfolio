caseComponents.onboarding = {
  markup: `
<article class="case">
  <div class="case-cover is-yellow" data-case="onboarding">
    <div class="cover-layer">
      <div class="cover cover-onboarding">
        <div class="panel wizard">
          <div class="wizard-progress">
            <div class="progress-meta"><span>Etapa 1 de 3</span><span>34% concluído</span></div>
            <div class="progress-track"><i></i></div>
            <div class="wizard-steps">
              <span class="is-done">Dados da empresa</span>/<span>Responsáveis</span>/<span
                >Operação</span
              >
            </div>
          </div>
          <b class="question">Qual é o modelo de operação de vocês?</b>
          <div class="option">
            <span class="radio"></span>
            <div>
              <b>Um único ponto</b><small>Uma unidade, é só informar um endereço.</small>
            </div>
          </div>
          <div class="option is-active">
            <span class="radio"></span>
            <div>
              <b>Rede de unidades</b><small>Várias filiais, cada uma com seu CNPJ.</small>
            </div>
          </div>
          <div class="option">
            <span class="radio"></span>
            <div>
              <b>Marketplace</b><small>Os pedidos saem dos endereços dos sellers.</small>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div class="case-info">
    <small>User Onboarding</small>
    <h3>Onboarding guiado para novos clientes</h3>
    <dl class="case-details">
      <dt>Desafio</dt>
      <dd>Informações chegavam fragmentadas e atrasavam o início dos projetos.</dd>
      <dt>Resultado</dt>
      <dd>
        Fluxo guiado e protótipo funcional apresentados ao time, para já ter em mãos as
        informações necessárias do cliente.
      </dd>
    </dl>
    <ul class="case-tags">
      <li>Discovery</li>
      <li>User Flow</li>
      <li>Prototipação</li>
    </ul>
  </div>
</article>
`,

  async animate(cover, isRunning) {
    const options = [...cover.querySelectorAll(".option")];
    const progressLabels = cover.querySelectorAll(".progress-meta span");
    const progressFill = cover.querySelector(".progress-track i");
    const steps = cover.querySelectorAll(".wizard-steps span");
    const stages = [
      ["Etapa 1 de 3", "34%"],
      ["Etapa 2 de 3", "67%"],
      ["Etapa 3 de 3", "100%"],
    ];
    let stage = 0;

    while (isRunning()) {
      for (let i = 0; i < options.length && isRunning(); i++) {
        options.forEach((option) => option.classList.remove("is-active"));
        options[i].classList.add("is-active");
        await wait(650);
      }
      if (!isRunning()) return;

      stage = (stage + 1) % stages.length;
      const [label, percentage] = stages[stage];
      progressLabels[0].textContent = label;
      progressLabels[1].textContent = `${percentage} concluído`;
      progressFill.style.width = percentage;
      steps.forEach((step, index) => step.classList.toggle("is-done", index <= stage));
      await wait(500);
    }
  },
};
