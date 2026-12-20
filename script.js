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

  formStatus.textContent = "Subscribed — welcome to Silicon Current.";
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
    const response = await fetch("data/issues.json");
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
