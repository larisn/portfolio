const journeyDemo = (() => {
  const NODE_WIDTH = 150;
  const HALF_HEIGHT = { start: 21, end: 21, step: 21, error: 21, decision: 36 };
  const STEP_DELAY = 170;
  const RESULT_HOLD = 6000;

  const prompt =
    "Crie o fluxograma da jornada da Ana, 34 anos, que precisa remarcar uma consulta pelo celular. " +
    "Inclua as decisões, os caminhos de erro e aponte onde ela pode desistir.";

  const tasks = [
    { label: "Etapas da jornada", doneAt: 3 },
    { label: "Decisões e erros", doneAt: 10 },
    { label: "Ponto de atrito", doneAt: 14 },
  ];

  // Listed in drawing order. Each edge is drawn together with the node it arrives at.
  const nodes = [
    { id: "open", type: "start", lines: ["Abre o lembrete"] },
    { id: "view", type: "step", lines: ["Vê a consulta"], from: ["open"] },
    { id: "change", type: "step", lines: ["Toca em remarcar"], from: ["view"] },
    { id: "deadline", type: "decision", lines: ["Faltam mais", "de 24 horas?"], from: ["change"] },
    { id: "call", type: "error", lines: ["Precisa ligar", "para a clínica"], from: ["deadline"], answer: "Não" },
    { id: "support", type: "end", lines: ["Atendimento"], from: ["call"] },
    { id: "day", type: "step", lines: ["Escolhe outro dia"], from: ["deadline"], answer: "Sim" },
    { id: "slot", type: "decision", lines: ["Tem horário", "livre?"], from: ["day"] },
    { id: "waitlist", type: "error", lines: ["Entra na lista", "de espera"], from: ["slot"], answer: "Não", flagged: true },
    { id: "notice", type: "step", lines: ["Recebe aviso", "de vaga"], from: ["waitlist"] },
    { id: "confirm", type: "step", lines: ["Confirma o horário"], from: ["slot", "notice"], answer: "Sim" },
    { id: "receipt", type: "step", lines: ["Recebe o", "comprovante"], from: ["confirm"] },
    { id: "done", type: "end", lines: ["Consulta remarcada"], from: ["receipt"] },
  ];

  const layouts = {
    wide: {
      size: [560, 424],
      note: [7, 372],
      positions: {
        open: [82, 28], view: [280, 28], change: [478, 28],
        support: [82, 122], call: [280, 122], deadline: [478, 122],
        waitlist: [82, 222], slot: [280, 222], day: [478, 222],
        notice: [82, 314], confirm: [280, 314], receipt: [478, 314],
        done: [478, 396],
      },
    },
    narrow: {
      size: [340, 584],
      note: [5, 530],
      positions: {
        open: [80, 28], view: [260, 28],
        change: [260, 98],
        call: [80, 184], deadline: [260, 184],
        support: [80, 264], day: [260, 264],
        waitlist: [80, 350], slot: [260, 350],
        notice: [80, 430], confirm: [260, 430],
        done: [80, 496], receipt: [260, 496],
      },
    },
  };

  const nodeById = Object.fromEntries(nodes.map((node) => [node.id, node]));

  function edgeMarkup(sourceId, target, positions) {
    const [x1, y1] = positions[sourceId];
    const [x2, y2] = positions[target.id];
    const isHorizontal = y1 === y2;
    const direction = Math.sign(isHorizontal ? x2 - x1 : y2 - y1);
    const inset = (node) => (isHorizontal ? NODE_WIDTH / 2 : HALF_HEIGHT[node.type]);
    const start = (isHorizontal ? x1 : y1) + direction * inset(nodeById[sourceId]);
    const tip = (isHorizontal ? x2 : y2) - direction * (inset(target) + 2);
    const point = (along, across = 0) =>
      isHorizontal ? `${along} ${y1 + across}` : `${x1 + across} ${along}`;
    const isAnswer = target.answer && nodeById[sourceId].type === "decision";
    const middle = (start + tip) / 2;
    const [labelX, labelY] = isHorizontal ? [middle, y1 - 10] : [x1 + 18, middle];

    return `
      <path class="journey-line" pathLength="1" d="M${point(start)} L${point(tip)}"></path>
      <path class="journey-arrow" d="M${point(tip - direction * 6, -4)} L${point(tip)} L${point(tip - direction * 6, 4)}"></path>
      ${isAnswer ? `<text class="journey-answer" x="${labelX}" y="${labelY}">${target.answer}</text>` : ""}`;
  }

  function nodeMarkup(node, index, positions) {
    const [x, y] = positions[node.id];
    const halfWidth = NODE_WIDTH / 2;
    const halfHeight = HALF_HEIGHT[node.type];
    const radius = node.type === "start" || node.type === "end" ? halfHeight : 10;
    const shape =
      node.type === "decision"
        ? `<path class="journey-shape" d="M${x} ${y - halfHeight} L${x + halfWidth} ${y} L${x} ${y + halfHeight} L${x - halfWidth} ${y} Z"></path>`
        : `<rect class="journey-shape" x="${x - halfWidth}" y="${y - halfHeight}" width="${NODE_WIDTH}" height="${halfHeight * 2}" rx="${radius}"></rect>`;
    const label = node.lines
      .map((line, i) => `<text x="${x}" y="${y + (i - (node.lines.length - 1) / 2) * 14}">${line}</text>`)
      .join("");
    const flag = node.flagged
      ? `<g class="journey-flag"><circle cx="${x - halfWidth + 4}" cy="${y - halfHeight}" r="10"></circle><text x="${x - halfWidth + 4}" y="${y - halfHeight}">!</text></g>`
      : "";

    return `
      <g class="journey-part is-${node.type}" data-step="${index + 1}">
        ${(node.from ?? []).map((id) => edgeMarkup(id, node, positions)).join("")}
        <g class="journey-node">${shape}${label}</g>${flag}
      </g>`;
  }

  function chartMarkup(name) {
    const { size, note, positions } = layouts[name];
    const [x, y] = note;
    return `
      <svg class="journey-chart is-${name}" viewBox="0 0 ${size[0]} ${size[1]}">
        ${nodes.map((node, index) => nodeMarkup(node, index, positions)).join("")}
        <g class="journey-part journey-note" data-step="${nodes.length + 1}">
          <g class="journey-node">
            <rect x="${x}" y="${y}" width="330" height="48" rx="10"></rect>
            <circle cx="${x + 24}" cy="${y + 24}" r="10"></circle>
            <text class="journey-note-mark" x="${x + 24}" y="${y + 24}">!</text>
            <text class="journey-note-title" x="${x + 46}" y="${y + 17}">Ponto de atrito</text>
            <text x="${x + 46}" y="${y + 33}">Sem horário livre, a Ana pode desistir aqui.</text>
          </g>
        </g>
      </svg>`;
  }

  const markup = `
    <div class="journey-window">
      <div class="journey-chat">
        <div class="journey-prompt"><span class="journey-typed">${prompt}</span><span class="journey-untyped"></span></div>
        <div class="journey-reply">
          <div class="journey-author">
            <svg viewBox="0 0 24 24"><use href="#claude-mark"></use></svg><b>Claude</b>
          </div>
          <ul class="journey-tasks">
            ${tasks.map(({ label, doneAt }) => `<li data-done-at="${doneAt}"><i></i>${label}</li>`).join("")}
          </ul>
          <div class="journey-summary">
            A falta de horário é o maior risco. A lista de espera mantém a Ana no fluxo.
          </div>
        </div>
        <div class="journey-composer"><span>Peça um ajuste</span><i>↑</i></div>
      </div>
      <div class="journey-canvas">
        <div class="journey-toolbar"><b>Jornada da Ana</b><span>Remarcar consulta</span></div>
        ${chartMarkup("wide")}${chartMarkup("narrow")}
      </div>
    </div>`;

  async function animate(stage, isRunning) {
    const typed = stage.querySelector(".journey-typed");
    const untyped = stage.querySelector(".journey-untyped");
    const reply = stage.querySelector(".journey-reply");
    const summary = stage.querySelector(".journey-summary");
    const taskItems = [...stage.querySelectorAll(".journey-tasks li")];
    const parts = [...stage.querySelectorAll(".journey-part")];
    const demo = stage.querySelector(".journey-window");

    const showUntil = (step) => {
      parts.forEach((part) => part.classList.toggle("is-visible", Number(part.dataset.step) <= step));
      taskItems.forEach((item) => item.classList.toggle("is-done", step >= Number(item.dataset.doneAt)));
    };

    while (isRunning()) {
      demo.classList.add("is-animated");
      demo.classList.remove("is-complete");
      demo.classList.add("is-typing");
      reply.classList.remove("is-visible");
      summary.classList.remove("is-visible");
      showUntil(0);
      typed.textContent = "";
      untyped.textContent = prompt;
      await wait(350);

      for (let end = 2; isRunning() && end < prompt.length + 2; end += 2) {
        typed.textContent = prompt.slice(0, end);
        untyped.textContent = prompt.slice(end);
        await wait(22);
      }
      if (!isRunning()) return;
      demo.classList.remove("is-typing");
      await wait(250);
      reply.classList.add("is-visible");
      await wait(450);

      for (let step = 1; isRunning() && step <= nodes.length + 1; step++) {
        showUntil(step);
        await wait(STEP_DELAY);
      }
      if (!isRunning()) return;
      summary.classList.add("is-visible");
      demo.classList.add("is-complete");
      await wait(RESULT_HOLD);
    }
  }

  return { markup, animate };
})();
