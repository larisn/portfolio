caseComponents.webhooks = {
  markup: `
<article class="case">
  <div class="case-cover" data-case="webhooks">
    <div class="cover-layer">
      <div class="cover cover-webhook">
        <div class="panel panel-card">
          <div class="panel-head">
            <b>Visão geral</b>
            <div class="actions">
              <span class="button-secondary">Copiar log</span
              ><span class="button-primary">Reenviar webhook</span>
            </div>
          </div>
          <div class="fields">
            <div>
              <small>ID do log</small
              ><span class="mono">9f41c2a7-1e0b-4d6a-b3c8-52e7a0d91f3c</span>
            </div>
            <div>
              <small>Tipo de execução</small><span class="badge automatic">Automático</span>
            </div>
            <div><small>Número do pedido</small><span class="mono">7841205563-01</span></div>
            <div>
              <small>Status HTTP</small><span class="badge success">Sucesso · 200</span>
            </div>
            <div><small>Evento</small><span class="badge event">pedido.atualizado</span></div>
            <div><small>Duração</small><span>343 ms</span></div>
            <div class="full-width">
              <small>URL do endpoint</small
              ><span class="mono">https://api.minhaloja.com.br/webhooks/pedidos</span>
            </div>
          </div>
          <div class="headers">{ "content-type": "application/json", "accept": "*/*" }</div>
        </div>
      </div>
    </div>
  </div>
  <div class="case-info">
    <small>Self-service</small>
    <h3>Logs de webhook para consulta do cliente</h3>
    <dl class="case-details">
      <dt>Desafio</dt>
      <dd>
        Para entender o que aconteceu com um pedido, o cliente precisava pedir o log ao time e
        esperar.
      </dd>
      <dt>Resultado</dt>
      <dd>
        Produto de consulta de status, visualização do log, tipo de execução e reenvio do
        webhook, levado para produção.
      </dd>
      <dt>Métricas</dt>
      <dd>
        Entre as contas que configuraram webhooks, 37% abriram os logs. Das contas que abriram,
        39% voltaram em mais de um mês. A base são só contas que usam webhook, já que muitos
        clientes atualizam o status pela API.
      </dd>
    </dl>
    <ul class="case-tags">
      <li>Self-service</li>
      <li>Prototipação</li>
      <li>Interface</li>
    </ul>
    <a class="case-link" href="logs.html">Ver estudo de caso →</a>
  </div>
</article>
`,

  async animate(cover, isRunning) {
    const resendButton = cover.querySelector(".button-primary");
    const statusBadge = cover.querySelector(".badge.success");
    const executionBadge = cover.querySelector(".badge.automatic");
    const duration = cover.querySelectorAll(".fields > div")[5].querySelector("span");

    while (isRunning()) {
      resendButton.classList.add("is-pressed");
      await wait(260);
      resendButton.classList.remove("is-pressed");

      executionBadge.textContent = "Manual";
      statusBadge.className = "badge pending";
      statusBadge.textContent = "Reenviando…";
      await wait(1100);
      if (!isRunning()) return;

      statusBadge.className = "badge success pop";
      statusBadge.textContent = "Sucesso · 200";
      duration.textContent = `${200 + Math.round(Math.random() * 180)} ms`;
      cover
        .querySelector(".cover")
        .insertAdjacentHTML("beforeend", '<div class="toast"><span>✓</span>Webhook reenviado</div>');
      await wait(2000);
      cover.querySelector(".toast")?.remove();
      await wait(500);
    }
  },
};
