/* =========================================================
   EDIT THIS SECTION: your links, CV and projects
   ========================================================= */
const GITHUB_URL = "https://github.com/jay-singh-dev/Portfolio"; // e.g. "https://github.com/your-username"
const LINKEDIN_URL = "https://www.linkedin.com/in/jay-singh-419a20425?utm_source=share_via&utm_content=profile&utm_medium=member_android"; // e.g. "https://www.linkedin.com/in/your-profile"
const CV_URL = "resume.pdf"; // e.g. "Jay-Singh-CV.pdf" (put the PDF next to index.html)

// Add projects here. Each one becomes a card automatically.
// When the list has at least one project, the "Coming Soon" box hides.
const PROJECTS = [
  {
    name: "Calculator",
    description: "A simple calculator built using HTML, CSS and JavaScript.",
    image: "calc.png",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "YOUR_CALCULATOR_GITHUB_LINK",
    demo: "https://dazzling-bavarois-3acb5c.netlify.app"
  },
  {
    name: "Rock Paper Scissors",
    description: "An interactive Rock Paper Scissors game built using HTML, CSS and JavaScript.",
    image: "RPS.png",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "YOUR_ROCK_PAPER_SCISSORS_GITHUB_LINK",
    demo: "https://jay-singh-dev.github.io/Games/"
  },
  {
    name: "ID Card Generator",
    description: "A custom ID Card Generator built using HTML, CSS and JavaScript.",
    image: "JS-ID-Card.png",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/jay-singh-dev/ID-card-generator",
    demo: "https://incomparable-puffpuff-b51bb6.netlify.app"
  },
{
  name: "AI Resume Analyzer",
  description: "An AI-inspired resume analyzer that checks skills, keywords and resume relevance against a job description.",
  image: "resume-analyzer.png",
  tech: ["HTML", "CSS", "JavaScript"],
  github: "YOUR_RESUME_ANALYZER_GITHUB_LINK",
  demo: "https://dreamy-druid-f5c35c.netlify.app"
},
{
  name: "Weather Detector",
  description: "A weather app that shows real-time weather conditions, temperature and humidity for any city.",
  image: "weather.png",
  tech: ["HTML", "CSS", "JavaScript", "Weather API"],
  github: "YOUR_WEATHER_GITHUB_LINK",
  demo: "https://aquamarine-yeot-71af85.netlify.app"
},
];

const TYPING_WORDS = ["Web Developer", "Programmer", "Tech Enthusiast"];

/* ========================================================= */
const root = document.documentElement;
const $ = (id) => document.getElementById(id);

/* ---------- Toast message ---------- */
let toastTimer;
function showToast(text) {
  const t = $("toast");
  t.textContent = text;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
}

/* ---------- 1. THEME TOGGLE (default: light, saved in localStorage) ---------- */
const themeToggle = $("theme-toggle");
const themeIcon = $("theme-icon");

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  const dark = theme === "dark";
  themeIcon.className = dark ? "fa-solid fa-sun" : "fa-solid fa-moon";
  themeToggle.setAttribute(
    "aria-label",
    dark ? "Switch to light mode" : "Switch to dark mode",
  );
}
let savedTheme = "light";
try {
  savedTheme = localStorage.getItem("theme") || "light";
} catch (e) {}
applyTheme(savedTheme === "dark" ? "dark" : "light");

themeToggle.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
  try {
    localStorage.setItem("theme", next);
  } catch (e) {}
});

/* ---------- 2. MOBILE MENU ---------- */
const menuToggle = $("menu-toggle");
const navMenu = $("nav-menu");

function setMenu(open) {
  navMenu.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", open);
  menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  $("menu-icon").className = open ? "fa-solid fa-xmark" : "fa-solid fa-bars";
}
menuToggle.addEventListener("click", () =>
  setMenu(!navMenu.classList.contains("open")),
);
navMenu
  .querySelectorAll("a")
  .forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setMenu(false);
});
window.addEventListener("resize", () => {
  if (window.innerWidth > 768) setMenu(false);
});

/* ---------- 3. HEADER SHADOW + ACTIVE LINK ---------- */
const header = $("header");
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-link");

function onScroll() {
  header.classList.toggle("scrolled", window.scrollY > 10);
  let current = "home";
  sections.forEach((s) => {
    if (window.scrollY >= s.offsetTop - 140) current = s.id;
  });
  navLinks.forEach((l) =>
    l.classList.toggle("active", l.getAttribute("href") === "#" + current),
  );
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ---------- 4. SOCIAL LINKS + CV BUTTON ---------- */
const socialUrls = { github: GITHUB_URL, linkedin: LINKEDIN_URL };
document.querySelectorAll("[data-social]").forEach((link) => {
  const key = link.dataset.social;
  const url = socialUrls[key];
  if (url) {
    link.href = url;
    const p = link.querySelector("p");
    if (p) p.textContent = url.replace(/^https?:\/\/(www\.)?/, "");
  } else {
    link.removeAttribute("target");
    link.addEventListener("click", (e) => {
      e.preventDefault();
      showToast(
        (key === "github" ? "GitHub" : "LinkedIn") +
          " link will be added soon.",
      );
    });
  }
});

const cvBtn = $("cv-btn");
if (CV_URL) {
  cvBtn.href = CV_URL;
  cvBtn.setAttribute("download", "");
} else {
  cvBtn.addEventListener("click", (e) => {
    e.preventDefault();
    showToast("My CV will be available soon.");
  });
}

/* ---------- 5. TYPING ANIMATION ---------- */
const typingEl = $("typing");
let wordIndex = 0,
  charIndex = 0,
  deleting = false;
const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

function type() {
  const word = TYPING_WORDS[wordIndex];
  if (reduceMotion) {
    typingEl.textContent = TYPING_WORDS.join(", ");
    return;
  }
  charIndex += deleting ? -1 : 1;
  typingEl.textContent = word.slice(0, charIndex);
  let delay = deleting ? 50 : 100;
  if (!deleting && charIndex === word.length) {
    deleting = true;
    delay = 1400;
  } else if (deleting && charIndex === 0) {
    deleting = false;
    wordIndex = (wordIndex + 1) % TYPING_WORDS.length;
    delay = 400;
  }
  setTimeout(type, delay);
}
type();

/* ---------- 6. PROJECT CARDS ---------- */
function escapeHTML(s) {
  return String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
}

if (PROJECTS.length) {
  $("projects-empty").hidden = true;
  $("projects-empty").style.display = "none";
  $("project-grid").innerHTML = PROJECTS.map(
    (p) => `
    <article class="card project reveal">
      <div class="project-img">${p.image ? `<img src="${escapeHTML(p.image)}" alt="${escapeHTML(p.name)}" />` : '<i class="fa-regular fa-image"></i>'}</div>
      <div class="project-body">
        <h3>${escapeHTML(p.name)}</h3>
        <p>${escapeHTML(p.description || "")}</p>
        <div class="tags">${(p.tech || []).map((t) => `<span>${escapeHTML(t)}</span>`).join("")}</div>
        <div class="project-links">
          ${p.github ? `<a href="${escapeHTML(p.github)}" target="_blank" rel="noopener"><i class="fa-brands fa-github"></i> GitHub</a>` : ""}
          ${p.demo ? `<a href="${escapeHTML(p.demo)}" target="_blank" rel="noopener"><i class="fa-solid fa-arrow-up-right-from-square"></i> Live Demo</a>` : ""}
        </div>
      </div>
    </article>`,
  ).join("");
}

/* ---------- 7. SCROLL REVEAL (runs after cards exist) ---------- */
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );
  revealItems.forEach((item, i) => {
    item.style.transitionDelay = (i % 3) * 80 + "ms";
    observer.observe(item);
  });
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}

/* ---------- 8. CONTACT FORM (validation + opens email app) ---------- */
const form = $("contact-form");
const statusText = $("form-status");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  let valid = true;
  form.querySelectorAll(".field").forEach((field) => {
    const input = field.querySelector("input, textarea");
    const ok = input.value.trim() !== "" && input.checkValidity();
    field.classList.toggle("invalid", !ok);
    if (!ok) valid = false;
  });
  if (!valid) {
    statusText.textContent =
      "Please fill in every field and enter a valid email.";
    return;
  }

  const body = `${$("message").value.trim()}\n\nFrom: ${$("name").value.trim()} (${$("email").value.trim()})`;
  statusText.textContent =
    "Opening your email app. The message is not sent until you send it there.";
  window.location.href = `mailto:jaysingh731732@gmail.com?subject=${encodeURIComponent($("subject").value.trim())}&body=${encodeURIComponent(body)}`;
  form.reset();
});

/* ---------- 9. FOOTER YEAR ---------- */
$("year").textContent = new Date().getFullYear();
