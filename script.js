const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const moreToggle = document.querySelector(".more-toggle");
const moreMenu = document.querySelector(".more-menu");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const open = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!open));
    navLinks.classList.toggle("open", !open);
  });
}

if (moreToggle && moreMenu) {
  moreToggle.addEventListener("click", () => {
    const open = moreToggle.getAttribute("aria-expanded") === "true";
    moreToggle.setAttribute("aria-expanded", String(!open));
    moreMenu.classList.toggle("open", !open);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      moreToggle.setAttribute("aria-expanded", "false");
      moreMenu.classList.remove("open");
    }
  });
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".more")) {
      moreToggle.setAttribute("aria-expanded", "false");
      moreMenu.classList.remove("open");
    }
  });
}

const currentFile = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
document.querySelectorAll(".nav-links a, .more-menu a").forEach((link) => {
  const linkFile = (link.getAttribute("href") || "").split("/").pop().toLowerCase();
  if (linkFile === currentFile) {
    link.classList.add("active");
    link.setAttribute("aria-current", "page");
  }
});

const particleCanvas = document.querySelector("#pcb-particles");
const particleContext = particleCanvas?.getContext("2d");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (particleCanvas && particleContext && !reducedMotion.matches) {
  let particles = [];
  let frame = 0;
  const resizeParticles = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    particleCanvas.width = Math.floor(window.innerWidth * dpr);
    particleCanvas.height = Math.floor(window.innerHeight * dpr);
    particleCanvas.style.width = `${window.innerWidth}px`;
    particleCanvas.style.height = `${window.innerHeight}px`;
    particleContext.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(78, Math.max(48, Math.floor(window.innerWidth / 19)));
    particles = Array.from({ length: count }, (_, i) => ({
      x: (i / count) * window.innerWidth + Math.random() * 90,
      y: Math.random() * window.innerHeight,
      vx: 0.08 + Math.random() * 0.16,
      vy: (Math.random() - 0.5) * 0.09,
      length: 10 + Math.random() * 22,
      mint: i % 5 === 0
    }));
  };
  const draw = () => {
    particleContext.clearRect(0, 0, window.innerWidth, window.innerHeight);
    particles.forEach((p) => {
      p.x += p.vx; p.y += p.vy;
      if (p.x > window.innerWidth + p.length) p.x = -p.length;
      if (p.y < -20) p.y = window.innerHeight + 20;
      if (p.y > window.innerHeight + 20) p.y = -20;
      particleContext.strokeStyle = p.mint ? "rgba(98,211,177,.20)" : "rgba(212,175,55,.19)";
      particleContext.fillStyle = p.mint ? "rgba(98,211,177,.38)" : "rgba(212,175,55,.38)";
      particleContext.beginPath();
      particleContext.moveTo(p.x - p.length, p.y);
      particleContext.lineTo(p.x, p.y);
      particleContext.stroke();
      particleContext.beginPath();
      particleContext.arc(p.x, p.y, 1.2, 0, Math.PI * 2);
      particleContext.fill();
    });
    if (!document.hidden) frame = requestAnimationFrame(draw);
  };
  resizeParticles(); draw();
  window.addEventListener("resize", resizeParticles);
  document.addEventListener("visibilitychange", () => {
    cancelAnimationFrame(frame);
    if (!document.hidden) draw();
  });
}

async function loadJson(path) {
  const response = await fetch(path);
  if (!response.ok) throw new Error(`${path} request failed (${response.status})`);
  return response.json();
}

function listItems(items) {
  const ul = document.createElement("ul");
  items.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    ul.append(li);
  });
  return ul;
}

async function renderHistory() {
  const root = document.querySelector("#history-timeline");
  if (!root) return;
  try {
    const entries = await loadJson("./data/history.json");
    root.replaceChildren();
    entries.forEach((entry) => {
      const card = document.createElement("article");
      card.className = "timeline-entry";
      card.innerHTML = `<div class="timeline-year"></div><div><h3></h3><p class="era-summary"></p><p class="vlsi-takeaway"><strong>VLSI Engineer Takeaway:</strong> <span></span></p><details class="history-citations"><summary>Citations &amp; Reading</summary><div class="citation-columns"></div></details></div>`;
      card.querySelector(".timeline-year").textContent = entry.era;
      card.querySelector("h3").textContent = entry.title;
      card.querySelector(".era-summary").textContent = entry.summary;
      card.querySelector(".vlsi-takeaway span").textContent = entry.vlsiTakeaway;
      const columns = card.querySelector(".citation-columns");
      ["Primary Sources", "Further Reading"].forEach((label, i) => {
        const section = document.createElement("section");
        section.innerHTML = `<h4>${label}</h4>`;
        const values = i === 0 ? entry.primarySources : entry.furtherReading;
        section.append(values.length ? listItems(values) : (() => { const p=document.createElement("p"); p.textContent="No entries yet."; return p; })());
        columns.append(section);
      });
      root.append(card);
    });
  } catch (error) {
    root.innerHTML = '<p class="history-error">History could not be loaded. Serve the site over HTTP; file:// browsers may block JSON fetches.</p>';
  }
}

async function renderIssues() {
  const root = document.querySelector("#issue-grid");
  if (!root) return;
  try {
    const issues = await loadJson("./data/issues.json");
    root.replaceChildren();
    issues.sort((a,b) => new Date(b.date) - new Date(a.date)).forEach((issue) => {
      const card = document.createElement("article");
      card.className = "issue-card";
      card.innerHTML = "<time></time><h3></h3><p></p><a>Edition link [DRAFT]</a>";
      card.querySelector("time").textContent = issue.date;
      card.querySelector("time").dateTime = issue.date;
      card.querySelector("h3").textContent = issue.title;
      card.querySelector("p").textContent = issue.summary;
      const link = card.querySelector("a");
      if (issue.url) { link.href = issue.url; link.textContent = "Read edition"; }
      else { link.removeAttribute("href"); link.setAttribute("aria-disabled","true"); }
      root.append(card);
    });
  } catch (error) {
    root.innerHTML = '<p class="issue-error">Newsletter archive could not be loaded. Serve the site over HTTP.</p>';
  }
}

async function renderJsonCards(containerId, path, kind) {
  const root = document.querySelector(`#${containerId}`);
  if (!root) return;
  try {
    const entries = await loadJson(path);
    root.replaceChildren();
    entries.forEach((entry) => {
      const card = document.createElement("article");
      card.className = "data-card";
      if (kind === "glossary") card.innerHTML = `<h2></h2><p></p><p class="takeaway"></p>`;
      else if (kind === "supply") card.innerHTML = `<h2></h2><p></p><p><strong>Dependencies:</strong> <span></span></p>`;
      else if (kind === "projects") card.innerHTML = `<h2></h2><p class="status"></p><p></p><div class="tag-row"></div>`;
      else card.innerHTML = `<h2></h2><div class="resource-items"></div>`;

      if (kind === "glossary") {
        card.querySelector("h2").textContent = entry.term;
        card.querySelectorAll("p")[0].textContent = entry.definition;
        card.querySelector(".takeaway").textContent = entry.takeaway;
      } else if (kind === "supply") {
        card.querySelector("h2").textContent = entry.category;
        card.querySelectorAll("p")[0].textContent = entry.summary;
        card.querySelector("span").textContent = entry.dependencies;
      } else if (kind === "projects") {
        card.querySelector("h2").textContent = entry.title;
        card.querySelector(".status").textContent = entry.status;
        card.querySelectorAll("p")[1].textContent = entry.summary;
        entry.topics.forEach(topic => { const span=document.createElement("span"); span.textContent=topic; card.querySelector(".tag-row").append(span); });
      } else {
        card.querySelector("h2").textContent = entry.category;
        card.querySelector(".resource-items").append(listItems(entry.items));
      }
      root.append(card);
    });
  } catch (error) {
    root.innerHTML = '<p class="data-error">Content could not be loaded. Serve the site over HTTP.</p>';
  }
}

renderHistory();
renderIssues();
renderJsonCards("glossary-grid", "./data/glossary.json", "glossary");
renderJsonCards("supply-grid", "./data/supply-chain.json", "supply");
renderJsonCards("projects-grid", "./data/projects.json", "projects");
renderJsonCards("resources-grid", "./data/resources.json", "resources");

const signupForm = document.querySelector(".signup-form");
if (signupForm) {
  signupForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const input = signupForm.querySelector("input[type=email]");
    const status = signupForm.querySelector(".form-status");
    if (!input.validity.valid) { status.textContent = "Please enter a valid email address."; input.focus(); return; }
    status.textContent = "Subscribed — welcome to Semiconductors Lately.";
    signupForm.reset();
  });
}
