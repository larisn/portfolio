const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const MOBILE_BREAKPOINT = 860;
const MOBILE_LENS_RADIUS = 56;

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const isMobileLayout = () => window.innerWidth <= MOBILE_BREAKPOINT;
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

/* ---------- Hero ---------- */

function setupHeroGlow() {
  const hero = document.getElementById("home");
  const glow = document.getElementById("grid-glow");

  hero.addEventListener("pointermove", (event) => {
    const bounds = hero.getBoundingClientRect();
    glow.style.setProperty("--mouse-x", `${event.clientX - bounds.left}px`);
    glow.style.setProperty("--mouse-y", `${event.clientY - bounds.top}px`);
  });
}

function setupHeroCursorTour() {
  const hero = document.getElementById("home");
  const cursor = hero.querySelector(".hero-cursor");
  const find = (selector) => hero.querySelector(`.hero-canvas ${selector}`);

  const tagsCard = find(".card-tags");
  const synthesisCard = find(".card-synthesis");
  const commentCard = find(".card-comment");
  const frameCard = find(".card-frame");
  const toggleCard = find(".card-toggle");
  const comment = commentCard.querySelector("p");
  const commentText = comment.textContent;

  if (prefersReducedMotion) {
    [synthesisCard, frameCard, toggleCard].forEach((card) => card.classList.add("is-active"));
    return;
  }

  const isVisible = (element) => element && element.offsetParent !== null;

  const moveCursorTo = async (element) => {
    const heroBounds = hero.getBoundingClientRect();
    const target = element.getBoundingClientRect();
    cursor.style.left = `${target.right - heroBounds.left - target.width * 0.25}px`;
    cursor.style.top = `${target.bottom - heroBounds.top - target.height * 0.3}px`;
    await wait(1150);
    cursor.classList.add("is-clicking");
    await wait(140);
    cursor.classList.remove("is-clicking");
  };

  const typeComment = async () => {
    comment.textContent = "";
    for (let length = 1; length <= commentText.length; length++) {
      comment.textContent = commentText.slice(0, length);
      await wait(38);
    }
  };

  const resetCards = () => {
    [tagsCard, synthesisCard, frameCard, toggleCard].forEach((card) => card.classList.remove("is-active"));
  };

  comment.textContent = "";

  (async () => {
    await wait(900);

    while (true) {
      if (isVisible(tagsCard)) {
        await moveCursorTo(tagsCard);
        tagsCard.classList.add("is-active");
        await wait(900);
        tagsCard.classList.remove("is-active");
      }
      if (isVisible(commentCard)) {
        await moveCursorTo(commentCard);
        await typeComment();
        await wait(700);
      }
      if (isVisible(synthesisCard)) {
        await moveCursorTo(synthesisCard);
        synthesisCard.classList.add("is-active");
        await wait(1500);
      }
      if (isVisible(frameCard)) {
        await moveCursorTo(frameCard);
        frameCard.classList.add("is-active");
        await wait(1500);
      }
      if (isVisible(toggleCard)) {
        await moveCursorTo(toggleCard);
        toggleCard.classList.add("is-active");
        await wait(2200);
      }

      resetCards();
      comment.textContent = "";
      await wait(400);
    }
  })();
}

/* ---------- Case cover animations ---------- */

// Pastes the declaration key, then fills series and number from it, like the real order form.
async function playContentDeclaration(container, isRunning) {
  const keyField = container.querySelector(".key-value");
  const fullKey = keyField.textContent.trim();
  const autoFields = [...container.querySelectorAll(".auto-field")];
  const autoValues = autoFields.map((field) => field.querySelector("span").textContent);
  const notes = [".auto-note", ".valid-badge"].map((selector) => container.querySelector(selector));

  while (isRunning()) {
    keyField.textContent = "";
    autoFields.forEach((field) => {
      field.classList.remove("is-filled");
      field.querySelector("span").textContent = "";
    });
    notes.forEach((note) => note.classList.add("is-hidden"));
    await wait(500);

    // The key is pasted in one go, as nobody types 44 digits by hand.
    keyField.classList.add("is-typing");
    await wait(450);
    if (!isRunning()) return;
    keyField.textContent = fullKey;
    await wait(250);
    keyField.classList.remove("is-typing");
    await wait(300);

    for (const [index, field] of autoFields.entries()) {
      if (!isRunning()) return;
      field.querySelector("span").textContent = autoValues[index];
      field.classList.add("is-filled");
      await wait(350);
    }
    for (const note of notes) {
      if (!isRunning()) return;
      note.classList.remove("is-hidden");
      await wait(500);
    }
    await wait(2600);
  }
}

// On the case study page the same form plays while it is on screen.
function setupDeclarationDemo() {
  const figure = document.querySelector(".dce-figure");
  const initialMarkup = figure.innerHTML;
  let runId = 0;

  new IntersectionObserver(
    ([entry]) => {
      runId++;
      figure.innerHTML = initialMarkup;
      if (!entry.isIntersecting || prefersReducedMotion) return;
      const currentRun = runId;
      playContentDeclaration(figure, () => currentRun === runId);
    },
    { threshold: 0.4 },
  ).observe(figure);
}

const caseAnimations = {
  fiscal: playContentDeclaration,

  async onboarding(cover, isRunning) {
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

  async webhooks(cover, isRunning) {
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

  async research(cover, isRunning) {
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

  async framing(cover, isRunning) {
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
  async usability(cover, isRunning) {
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

function setupCaseAnimations() {
  const covers = [...document.querySelectorAll("#cases .case-cover")];
  const pinWrapper = document.querySelector(".pin-wrapper");

  const players = covers.map((cover) => {
    const layer = cover.querySelector(".cover-layer");
    const initialMarkup = layer.innerHTML;
    const animation = caseAnimations[cover.dataset.case];
    let runId = 0;

    return {
      start() {
        if (prefersReducedMotion || !animation) return;
        const currentRun = ++runId;
        cover.classList.add("is-playing");
        animation(layer, () => currentRun === runId);
      },
      stop() {
        runId++;
        cover.classList.remove("is-playing");
        layer.innerHTML = initialMarkup;
      },
    };
  });

  let activeIndex = -1;
  let hoveredIndex = -1;
  let frameRequested = false;

  const play = (index) => {
    if (index === activeIndex) return;
    if (activeIndex >= 0) players[activeIndex].stop();
    activeIndex = index;
    if (index >= 0) players[index].start();
  };

  // Plays the visible cover closest to a focus point that moves left to right with the scroll.
  const playCoverInFocus = () => {
    frameRequested = false;
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    const section = pinWrapper.parentElement.getBoundingClientRect();
    const pinTop = parseFloat(pinWrapper.style.top) || 0;
    const scrollProgress = clamp(
      (pinTop - section.top) / Math.max(1, section.height - pinWrapper.offsetHeight),
      0,
      1,
    );
    const focusX = viewportWidth * (0.2 + 0.6 * scrollProgress);

    let closestIndex = -1;
    let closestDistance = Infinity;

    covers.forEach((cover, index) => {
      const rect = cover.getBoundingClientRect();
      const visibleWidth = Math.max(0, Math.min(rect.right, viewportWidth) - Math.max(rect.left, 0));
      const visibleHeight = Math.max(0, Math.min(rect.bottom, viewportHeight) - Math.max(rect.top, 0));
      if ((visibleWidth * visibleHeight) / (rect.width * rect.height) < 0.55) return;

      const distance =
        Math.abs(rect.left + rect.width / 2 - focusX) +
        Math.abs(rect.top + rect.height / 2 - viewportHeight / 2);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    play(closestIndex);
  };

  const requestUpdate = () => {
    if (frameRequested || hoveredIndex >= 0) return;
    frameRequested = true;
    requestAnimationFrame(playCoverInFocus);
  };

  covers.forEach((cover, index) => {
    cover.addEventListener("mouseenter", () => {
      hoveredIndex = index;
      play(index);
    });
    cover.addEventListener("mouseleave", () => {
      hoveredIndex = -1;
      playCoverInFocus();
    });
  });

  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate);
  playCoverInFocus();
}

/* ---------- Horizontal scroll ---------- */

function setupHorizontalScroll() {
  const section = document.getElementById("practice");
  const pinWrapper = section.querySelector(".pin-wrapper");
  const track = document.getElementById("track");
  const trackEnd = track.querySelector(".track-end");
  const covers = [...document.querySelectorAll("#cases .case-cover")];
  const COVER_DESIGN_HEIGHT = 340;
  const TOP_GAP = 24;
  let pinTop = 0;

  // Short covers scale their content down instead of cropping it.
  const fitCovers = () => {
    covers.forEach((cover) => {
      const scale = cover.clientHeight / COVER_DESIGN_HEIGHT;
      cover.classList.toggle("is-scaled", scale < 1);
      if (scale < 1) cover.style.setProperty("--cover-scale", scale.toFixed(3));
      else cover.style.removeProperty("--cover-scale");
    });
  };

  const scrollableWidth = () =>
    Math.max(0, trackEnd.offsetLeft + trackEnd.offsetWidth - track.parentElement.clientWidth);

  const updateTrackPosition = () => {
    if (isMobileLayout()) return;
    const maxOffset = scrollableWidth();
    const progress = clamp((pinTop - section.getBoundingClientRect().top) / (maxOffset || 1), 0, 1);
    // Round to whole device pixels so text stays sharp.
    const offset = Math.round(progress * maxOffset * window.devicePixelRatio) / window.devicePixelRatio;
    track.style.transform = `translateX(${-offset}px)`;
  };

  const updateLayout = () => {
    if (isMobileLayout()) {
      section.style.height = "";
      pinWrapper.style.top = "";
      return;
    }

    section.classList.remove("is-compact");
    pinTop = 0;

    // On short screens, pin the section so the covers keep a small gap from the top.
    if (pinWrapper.offsetHeight > window.innerHeight) {
      const alignCoversToTop = () => {
        const coverOffset = covers[0].getBoundingClientRect().top - pinWrapper.getBoundingClientRect().top;
        pinTop = Math.min(0, TOP_GAP - coverOffset);
      };
      alignCoversToTop();
      if (pinTop + pinWrapper.offsetHeight > window.innerHeight + 2) {
        section.classList.add("is-compact");
        alignCoversToTop();
      }
    }

    pinWrapper.style.top = `${pinTop}px`;
    section.style.height = `${scrollableWidth() + pinWrapper.offsetHeight}px`;
    updateTrackPosition();
  };

  fitCovers();
  updateLayout();
  window.addEventListener("resize", fitCovers);
  window.addEventListener("resize", updateLayout);
  window.addEventListener("scroll", updateTrackPosition, { passive: true });
  new ResizeObserver(updateLayout).observe(track);
}

/* ---------- Prototype ---------- */

function setupLogsPreview() {
  const screens = document.querySelectorAll(".logs-screen");
  const DESIGN_WIDTH = 1320;
  // Scales each screen to its card width and centers it vertically when there is space left.
  const fit = () => {
    screens.forEach((screen) => {
      const card = screen.parentElement;
      const scale = card.clientWidth / DESIGN_WIDTH;
      const offsetY = Math.max(0, (card.clientHeight - screen.offsetHeight * scale) / 2);
      screen.style.transform = `translateY(${offsetY}px) scale(${scale})`;
    });
  };
  fit();
  window.addEventListener("resize", fit);
}

// A lens that follows the pointer and reveals the code behind the interface.
function setupCodeLens() {
  const card = document.getElementById("prototype");
  const codeLayer = card.querySelector(".reveal-layer");
  const ring = card.querySelector(".lens-ring");

  const moveLens = (x, y) => {
    const radius = window.innerWidth < MOBILE_BREAKPOINT ? MOBILE_LENS_RADIUS : 110;
    codeLayer.style.clipPath = `circle(${radius}px at ${x}px ${y}px)`;
    ring.style.transform = `translate(${x}px, ${y}px)`;
  };

  card.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse") return;
    const bounds = card.getBoundingClientRect();
    card.classList.add("is-active");
    moveLens(event.clientX - bounds.left, event.clientY - bounds.top);
  });

  card.addEventListener("pointerleave", (event) => {
    if (event.pointerType !== "mouse") return;
    card.classList.remove("is-active");
    codeLayer.style.clipPath = "circle(0 at 50% 50%)";
  });

  // On touch screens the lens drifts on its own until a finger takes over.
  if (window.matchMedia("(hover: hover)").matches || prefersReducedMotion) return;
  card.classList.add("is-active");

  const RESUME_DELAY = 1500;
  let angle = Math.random() * 6;
  let lastTouchTime = 0;
  let lens = { x: card.clientWidth / 2, y: card.clientHeight / 2 };

  // Dragging starts only when the finger lands on the lens, so the page still scrolls everywhere else.
  const GRAB_MARGIN = 16;
  let isDragging = false;

  const touchPoint = (touch) => {
    const bounds = card.getBoundingClientRect();
    return { x: touch.clientX - bounds.left, y: touch.clientY - bounds.top };
  };

  card.addEventListener(
    "touchstart",
    (event) => {
      const point = touchPoint(event.touches[0]);
      isDragging = Math.hypot(point.x - lens.x, point.y - lens.y) <= MOBILE_LENS_RADIUS + GRAB_MARGIN;
      if (isDragging) lastTouchTime = Date.now();
    },
    { passive: true },
  );

  card.addEventListener(
    "touchmove",
    (event) => {
      if (!isDragging) return;
      event.preventDefault();
      lens = touchPoint(event.touches[0]);
      lastTouchTime = Date.now();
      moveLens(lens.x, lens.y);
    },
    { passive: false },
  );

  const stopDragging = () => {
    isDragging = false;
  };
  card.addEventListener("touchend", stopDragging);
  card.addEventListener("touchcancel", stopDragging);

  setInterval(() => {
    if (Date.now() - lastTouchTime < RESUME_DELAY) return;
    angle += 0.03;
    const width = card.clientWidth;
    const height = card.clientHeight;
    const target = {
      x: width / 2 + Math.cos(angle) * width * 0.28,
      y: height / 2 + Math.sin(angle * 1.3) * height * 0.22,
    };
    lens = { x: lens.x + (target.x - lens.x) * 0.08, y: lens.y + (target.y - lens.y) * 0.08 };
    moveLens(lens.x, lens.y);
  }, 40);
}

/* ---------- Process and timeline ---------- */

function setupScrollHighlights() {
  const timeline = document.getElementById("timeline");
  const timelineProgress = document.getElementById("timeline-progress");
  const process = document.getElementById("process");

  const highlightVisible = (container, selector) => {
    container.querySelectorAll(selector).forEach((item) => {
      item.classList.toggle("is-active", item.getBoundingClientRect().top < window.innerHeight * 0.7);
    });
  };

  const update = () => {
    const bounds = timeline.getBoundingClientRect();
    const progress = clamp((window.innerHeight * 0.7 - bounds.top) / bounds.height, 0, 1);
    timelineProgress.style.height = `${progress * 100}%`;
    highlightVisible(timeline, ".timeline-item");
    highlightVisible(process, ".process-step");
  };

  window.addEventListener("scroll", update, { passive: true });
  update();
}

function setupThemeToggle() {
  const button = document.querySelector(".theme-toggle");
  const root = document.documentElement;
  const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)");
  const currentTheme = () => root.dataset.theme || (systemPrefersDark.matches ? "dark" : "light");

  const showIcon = () => {
    const isDark = currentTheme() === "dark";
    button.classList.toggle("is-dark", isDark);
    button.setAttribute("aria-label", isDark ? "Mudar para o tema claro" : "Mudar para o tema escuro");
  };

  button.addEventListener("click", () => {
    const nextTheme = currentTheme() === "dark" ? "light" : "dark";
    root.dataset.theme = nextTheme;
    sessionStorage.setItem("theme", nextTheme);
    showIcon();
  });

  systemPrefersDark.addEventListener("change", showIcon);
  showIcon();
}

// Each floating card moves inside its own unrotated layer: the movement stays smooth
// and the rotated text is drawn sharp inside that layer.
function setupHeroFloat() {
  const hero = document.getElementById("home");
  const cards = hero.querySelectorAll(".hero-canvas .floating-card, .hero-canvas .frame");

  cards.forEach((card) => {
    const { animationDuration, animationDelay } = getComputedStyle(card);
    const layer = document.createElement("div");
    layer.className = "float-layer";
    layer.style.animationDuration = animationDuration;
    layer.style.animationDelay = animationDelay;
    card.before(layer);
    layer.append(card);
  });

  hero.classList.add("has-float-layers");

  new IntersectionObserver(([entry]) => {
    hero.classList.toggle("is-paused", !entry.isIntersecting);
  }).observe(hero);
}

// The support message types itself, then the attachment and the manual steps appear one by one.
function setupManualFlowAnimation() {
  const flow = document.querySelector(".before-flow");
  const message = flow.querySelector(".chat-message p");
  const fullText = message.textContent.trim();
  const revealItems = [
    flow.querySelector(".attachment"),
    ...flow.querySelectorAll(".manual-steps li"),
    flow.querySelector(".repeat-count"),
  ];
  const TYPING_SPEED = 28;
  const STEP_DELAY = 320;

  const typedText = document.createElement("span");
  const pendingText = document.createElement("span");
  pendingText.className = "pending-text";
  message.replaceChildren(typedText, pendingText);

  let timers = [];
  const clearTimers = () => {
    timers.forEach(clearTimeout);
    timers = [];
  };

  const showText = (length) => {
    typedText.textContent = fullText.slice(0, length);
    pendingText.textContent = fullText.slice(length);
  };

  const reset = () => {
    clearTimers();
    showText(0);
    revealItems.forEach((item) => item.classList.remove("is-shown"));
  };

  const play = () => {
    reset();
    for (let length = 1; length <= fullText.length; length++) {
      timers.push(setTimeout(() => showText(length), length * TYPING_SPEED));
    }
    const typingEnd = fullText.length * TYPING_SPEED + 250;
    revealItems.forEach((item, index) => {
      timers.push(setTimeout(() => item.classList.add("is-shown"), typingEnd + index * STEP_DELAY));
    });
  };

  if (prefersReducedMotion) {
    showText(fullText.length);
    revealItems.forEach((item) => item.classList.add("is-shown"));
    return;
  }

  flow.classList.add("is-animated");
  reset();
  new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) play();
      else reset();
    },
    { threshold: 0.45 },
  ).observe(flow);
}

const runWhenPresent = (selector, setup) => {
  if (document.querySelector(selector)) setup();
};

runWhenPresent(".theme-toggle", setupThemeToggle);
runWhenPresent("#home", setupHeroGlow);
runWhenPresent("#home", setupHeroCursorTour);
runWhenPresent("#home", setupHeroFloat);
runWhenPresent(".logs-screen", setupLogsPreview);
runWhenPresent(".before-flow", setupManualFlowAnimation);
runWhenPresent(".dce-figure", setupDeclarationDemo);
runWhenPresent("#prototype", setupCodeLens);
runWhenPresent("#practice", setupHorizontalScroll);
runWhenPresent("#cases", setupCaseAnimations);
runWhenPresent("#timeline", setupScrollHighlights);
