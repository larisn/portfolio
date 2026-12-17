function renderCases(container) {
  container.innerHTML = portfolioData.caseOrder.map((id) => caseComponents[id].markup).join("");
}

function renderProcessSteps(container) {
  container.innerHTML = portfolioData.processSteps
    .map(
      ({ title, description }) => `
        <div class="process-step">
          <b>${title}</b>
          <p>${description}</p>
        </div>`,
    )
    .join("");
}

function renderTimeline(container) {
  const items = portfolioData.timeline
    .map(
      ({ period, title, description }) => `
        <div class="timeline-item">
          <time>${period}</time>
          <div>
            <b>${title}</b>
            <p>${description}</p>
          </div>
        </div>`,
    )
    .join("");
  container.insertAdjacentHTML("beforeend", items);
}

renderCases(document.getElementById("cases"));
renderProcessSteps(document.getElementById("process"));
renderTimeline(document.getElementById("timeline"));
