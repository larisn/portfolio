caseComponents.fiscal = {
  markup: `
<article class="case">
  <div class="case-cover" data-case="fiscal">
    <div class="cover-layer">
      <div class="cover cover-fiscal">
        <div class="declaration-form">
          <div class="form-head">
            <b>Novo pedido</b><span class="form-note">Envio sem nota fiscal</span>
          </div>
          <label class="declaration-toggle"
            ><i class="checkbox"></i>Informar dados da DC-e manualmente</label
          >
          <div class="key-field">
            <small>Chave da DC-e</small>
            <span class="mono key-value"
              >3526 0400 0000 0000 0000 9900 1000 0001 9110 0000 0000</span
            >
          </div>
          <div class="split-fields">
            <div class="auto-field"><small>Série</small><span class="mono">001</span></div>
            <div class="auto-field">
              <small>Número</small><span class="mono">000000191</span>
            </div>
          </div>
          <span class="auto-note">Série e número preenchidos pela chave</span>
          <span class="valid-badge">✓ DC-e válida</span>
        </div>
      </div>
    </div>
  </div>
  <div class="case-info">
    <small>Product Requirements</small>
    <h3>Nova exigência fiscal em todos os canais de pedido</h3>
    <dl class="case-details">
      <dt>Desafio</dt>
      <dd>
        Uma regra da SEFAZ passou a exigir a Declaração de Conteúdo Eletrônica em envios sem
        nota fiscal, com urgência: pedidos já estavam travando na transportadora.
      </dd>
      <dt>Resultado</dt>
      <dd>
        Regra mapeada do zero e transformada em requisitos para API, painel, planilhas e
        integrações, hoje em produção.
      </dd>
    </dl>
    <ul class="case-tags">
      <li>Requisitos</li>
      <li>Regras de negócio</li>
      <li>Handoff</li>
    </ul>
    <a class="case-link" href="dce.html">Ver estudo de caso →</a>
  </div>
</article>
`,

  animate: (cover, isRunning) => playContentDeclaration(cover, isRunning),
};
