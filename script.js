const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

// Keep mobile navigation keyboard-friendly and synchronized with its accessible state.
navToggle.addEventListener("click", () => {
  const isOpen = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!isOpen));
  navLinks.classList.toggle("open", !isOpen);
});

navLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    navToggle.setAttribute("aria-expanded", "false");
    navLinks.classList.remove("open");
  }
});

// Highlight the section nearest the top as the reader moves through the archive.
const sections = [...document.querySelectorAll("main section[id]")];
const links = [...document.querySelectorAll(".nav-links a")];

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    links.forEach((link) => {
      link.classList.toggle("active", link.hash === `#${entry.target.id}`);
    });
  });
}, { rootMargin: "-35% 0px -55%", threshold: 0 });

sections.forEach((section) => sectionObserver.observe(section));

// Lightweight ambient signal dots/traces shared across every page/section.
// The count is capped and the animation stops for reduced-motion or hidden tabs.
const particleCanvas = document.querySelector("#pcb-particles");
const particleContext = particleCanvas?.getContext("2d");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (particleCanvas && particleContext && !reducedMotion.matches) {
  let particles = [];
  let animationFrame = 0;

  const resizeParticles = () => {
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    particleCanvas.width = Math.floor(window.innerWidth * scale);
    particleCanvas.height = Math.floor(window.innerHeight * scale);
    particleCanvas.style.width = `${window.innerWidth}px`;
    particleCanvas.style.height = `${window.innerHeight}px`;
    particleContext.setTransform(scale, 0, 0, scale, 0, 0);

    const count = Math.min(78, Math.max(48, Math.floor(window.innerWidth / 19)));
    particles = Array.from({ length: count }, (_, index) => ({
      x: (index / count) * window.innerWidth + Math.random() * 90,
      y: Math.random() * window.innerHeight,
      vx: 0.08 + Math.random() * 0.16,
      vy: (Math.random() - 0.5) * 0.09,
      length: 10 + Math.random() * 22,
      mint: index % 5 === 0
    }));
  };

  const pulses = Array.from({ length: 5 }, (_, index) => ({
    axis: index % 2 === 0 ? "horizontal" : "vertical",
    position: 0.12 + ((index * 0.173) % 0.76),
    progress: (index * 0.19) % 1,
    speed: 0.0018 + (index % 3) * 0.0005
  }));

  const drawParticles = () => {
    particleContext.clearRect(0, 0, window.innerWidth, window.innerHeight);

    particles.forEach((particle) => {
      particle.x += particle.vx;
      particle.y += particle.vy;
      if (particle.x > window.innerWidth + particle.length) particle.x = -particle.length;
      if (particle.y < -20) particle.y = window.innerHeight + 20;
      if (particle.y > window.innerHeight + 20) particle.y = -20;

      particleContext.strokeStyle = particle.mint ? "rgba(98, 211, 177, 0.20)" : "rgba(212, 175, 55, 0.19)";
      particleContext.fillStyle = particle.mint ? "rgba(98, 211, 177, 0.38)" : "rgba(212, 175, 55, 0.38)";
      particleContext.beginPath();
      particleContext.moveTo(particle.x - particle.length, particle.y);
      particleContext.lineTo(particle.x, particle.y);
      particleContext.stroke();
      particleContext.beginPath();
      particleContext.arc(particle.x, particle.y, 1.2, 0, Math.PI * 2);
      particleContext.fill();
    });

    pulses.forEach((pulse) => {
      pulse.progress = (pulse.progress + pulse.speed) % 1;
      particleContext.fillStyle = "rgba(98, 211, 177, 0.16)";
      if (pulse.axis === "horizontal") {
        const y = pulse.position * window.innerHeight;
        const x = pulse.progress * window.innerWidth;
        particleContext.fillRect(x - 1, y - 1, 2, 2);
      } else {
        const x = pulse.position * window.innerWidth;
        const y = pulse.progress * window.innerHeight;
        particleContext.fillRect(x - 1, y - 1, 2, 2);
      }
    });

    if (!document.hidden) animationFrame = requestAnimationFrame(drawParticles);
  };

  resizeParticles();
  drawParticles();
  window.addEventListener("resize", resizeParticles);
  document.addEventListener("visibilitychange", () => {
    cancelAnimationFrame(animationFrame);
    if (!document.hidden) drawParticles();
  });
}

// This lightweight demo validates input and confirms submission locally; a production
// newsletter would POST the address to a consent-aware mailing provider or backend.
const signupForm = document.querySelector(".signup-form");
const emailInput = signupForm.querySelector("#email");
const formStatus = signupForm.querySelector(".form-status");

signupForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!emailInput.validity.valid) {
    formStatus.textContent = "Please enter a valid email address.";
    emailInput.focus();
    return;
  }

  formStatus.textContent = "Subscribed — welcome to Semiconductors Lately.";
  signupForm.reset();
});

// Starter VLSI entries are centralized here. Duplicate an object to add a new log
// card; the HTML template keeps the presentation consistent.
const vlsiEntries = [
  {
    date: "2026-12-20",
    dateLabel: "Entry 001 · 2026-12-20",
    topic: "RTL design",
    takeaway: "RTL describes intended hardware behavior; writing synthesizable, unambiguous state and combinational logic makes verification and synthesis outcomes easier to reason about.",
    snippet: "// [DRAFT] Paste a short SystemVerilog example here\n// e.g., a registered sum or a small FSM state update",
    relatedLabel: "Related: advanced-node field notes [DRAFT]",
    relatedUrl: "#issue-archive-title"
  },
  {
    date: "2026-12-20",
    dateLabel: "Entry 002 · 2026-12-20",
    topic: "Logic synthesis",
    takeaway: "Synthesis maps RTL to target technology gates while respecting constraints. Review warnings and compare the resulting structure with the intent rather than trusting a clean log alone.",
    snippet: "// [DRAFT] Paste a short combinational or sequential Verilog example\n// e.g., assign y = (sel) ? a : b;",
    relatedLabel: "Related: semiconductor ecosystem issue [DRAFT]",
    relatedUrl: "#issue-archive-title"
  },
  {
    date: "2026-12-20",
    dateLabel: "Entry 003 · 2026-12-20",
    topic: "STA / Physical design",
    takeaway: "Timing analysis and physical design connect logical correctness to route delays, clock behavior, congestion, and signoff margins. A pass/fail timing report should be traced back to realistic constraints.",
    snippet: "// [DRAFT] Paste a timing-relevant SystemVerilog example\n// e.g., a clocked transfer or reset strategy",
    relatedLabel: "Related: [DRAFT] semiconductor news source",
    relatedUrl: "#issue-archive-title"
  }
];

const vlsiLog = document.querySelector("#vlsi-log");
const vlsiTemplate = document.querySelector("#vlsi-entry-template");

vlsiEntries.forEach((entry) => {
  const card = vlsiTemplate.content.firstElementChild.cloneNode(true);
  const time = card.querySelector("time");
  time.dateTime = entry.date;
  time.textContent = entry.dateLabel;
  card.querySelector(".log-topic").textContent = entry.topic;
  card.querySelector(".log-takeaway").textContent = entry.takeaway;
  card.querySelector(".log-snippet").textContent = entry.snippet;

  const relatedLink = card.querySelector(".log-related");
  relatedLink.textContent = entry.relatedLabel;
  relatedLink.href = entry.relatedUrl;
  if (entry.relatedUrl.startsWith("#")) relatedLink.removeAttribute("target");
  vlsiLog.append(card);
});

const issueGrid = document.querySelector("#issue-grid");

// Newsletter editions live in data/issues.json. Each object supplies the card fields;
// the renderer keeps the page layout and markup consistent for future issues.
async function renderIssues() {
  try {
    const response = await fetch("./data/issues.json");
    if (!response.ok) throw new Error(`Archive request failed (${response.status})`);

    const issues = await response.json();
    if (!Array.isArray(issues)) throw new Error("Archive data must be an array");

    issueGrid.replaceChildren();
    issues
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .forEach((issue) => {
        const card = document.createElement("article");
        card.className = "issue-card";

        const time = document.createElement("time");
        time.dateTime = issue.date;
        time.textContent = new Intl.DateTimeFormat("en", {
          year: "numeric",
          month: "long",
          day: "numeric",
          timeZone: "UTC"
        }).format(new Date(`${issue.date}T00:00:00Z`));

        const title = document.createElement("h3");
        title.textContent = issue.title;

        const summary = document.createElement("p");
        summary.textContent = issue.summary;

        const link = document.createElement("a");
        link.href = issue.url || "#";
        link.textContent = issue.url ? "Read edition" : "Edition link [DRAFT]";
        if (!issue.url) link.setAttribute("aria-disabled", "true");

        card.append(time, title, summary, link);
        issueGrid.append(card);
      });
  } catch (error) {
    issueGrid.innerHTML = '<p class="issue-error">The newsletter archive could not be loaded. Serve the site over HTTP and check data/issues.json.</p>';
    console.error(error);
  }
}

renderIssues();

// History is data-driven so eras can be maintained independently of presentation.
// Relative fetch paths preserve GitHub Pages subdirectory hosting.
async function renderHistory() {
  const timeline = document.querySelector("#history-timeline");
  if (!timeline) return;

  try {
    const response = await fetch("./data/history.json");
    if (!response.ok) throw new Error(`History request failed (${response.status})`);
    const entries = await response.json();
    if (!Array.isArray(entries)) throw new Error("History data must be an array");

    timeline.replaceChildren();
    entries.forEach((entry) => {
      const card = document.createElement("article");
      card.className = "timeline-entry";
      card.dataset.entryId = entry.id;

      const era = document.createElement("div");
      era.className = "timeline-year";
      era.textContent = entry.era;

      const content = document.createElement("div");
      const title = document.createElement("h3");
      title.textContent = entry.title;
      const summary = document.createElement("p");
      summary.textContent = entry.summary;

      const takeaway = document.createElement("p");
      takeaway.className = "vlsi-takeaway";
      const takeawayLabel = document.createElement("strong");
      takeawayLabel.textContent = "VLSI Engineer Takeaway:";
      takeaway.append(takeawayLabel, document.createTextNode(` ${entry.vlsiTakeaway}`));

      const citations = document.createElement("details");
      citations.className = "history-citations";
      const citationLabel = document.createElement("summary");
      citationLabel.textContent = "Citations & Reading";
      citations.append(citationLabel);

      const sources = document.createElement("div");
      sources.className = "citation-columns";
      const primary = document.createElement("section");
      const primaryLabel = document.createElement("h4");
      primaryLabel.textContent = "Primary Sources";
      const primaryList = document.createElement("ul");
      entry.primarySources.forEach((source) => {
        const item = document.createElement("li");
        item.textContent = source;
        primaryList.append(item);
      });
      primary.append(primaryLabel, primaryList);

      const further = document.createElement("section");
      const furtherLabel = document.createElement("h4");
      furtherLabel.textContent = "Further Reading";
      const furtherList = document.createElement("ul");
      if (entry.furtherReading.length) {
        entry.furtherReading.forEach((source) => {
          const item = document.createElement("li");
          item.textContent = source;
          furtherList.append(item);
        });
      } else {
        const item = document.createElement("li");
        item.textContent = "Selected architecture archives to be added.";
        furtherList.append(item);
      }
      further.append(furtherLabel, furtherList);
      sources.append(primary, further);
      citations.append(sources);

      content.append(title, summary, takeaway, citations);
      card.append(era, content);
      timeline.append(card);
    });
  } catch (error) {
    timeline.innerHTML = '<p class="history-error">History could not be loaded. Serve this static site over HTTP (for example with a local server); <code>file://</code> browsers may block JSON fetches.</p>';
    console.error(error);
  }
}

renderHistory();
