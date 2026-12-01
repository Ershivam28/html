
"use strict";

// ==========================================
// PORTFOLIO DATA
// ==========================================

const portfolioData = {
  name: "Shivam Rawat",
  location: "Lucknow, Uttar Pradesh, India",
  degree: "B.Tech",
  email: "",

  profiles: [
    {
      name: "GitHub",
      url: "https://github.com/ershivam28",
      note: "GitHub profile"
    },
    {
      name: "LinkedIn",
      url: "",
      note: "Add LinkedIn URL"
    },
    {
      name: "Portfolio",
      url: "",
      note: "This portfolio"
    }
  ],

  education: [
    {
      label: "College / university",
      value: "AKTU University, Lucknow",
      empty: "Add your college or university"
    },
    {
      label: "Degree",
      value: "B.Tech",
      empty: "Add your degree"
    },
    {
      label: "Academic year",
      value: "2nd Year",
      empty: "Add your current academic year"
    },
    {
      label: "University roll number",
      value: "",
      empty: "Not displayed",
      note: "Optional · private by default"
    }
  ],

  skills: [
    {
      name: "Programming languages",
      symbol: "⌘",
      values: ["Python", "C"]
    },
    {
      name: "Frontend development",
      symbol: "◧",
      values: ["HTML5", "CSS3", "JavaScript", "Bootstrap"]
    },
    {
      name: "Backend development",
      symbol: "⌁",
      values: []
    },
    {
      name: "Databases",
      symbol: "▤",
      values: []
    },
    {
      name: "Tools & technologies",
      symbol: "⌬",
      values: ["Git", "GitHub", "VS Code"]
    },
    {
      name: "Design tools",
      symbol: "◇",
      values: []
    }
  ],

  // ==========================================
  // YOUR FIVE PROJECTS
  // ==========================================

  projects: [
    {
      title: "Modern Calculator",
      description:
        "A compact, keyboard-friendly calculator with a clean interface for everyday arithmetic.",

      technologies: ["HTML", "CSS", "JavaScript"],

      demoUrl: "calculator.html",
      repositoryUrl: "",

      preview: "calculator",
      status: "LIVE DEMO"
    },

    {
      title: "Sweet Crumbs — Bakery Website",
      description:
        "A responsive bakery storefront featuring cakes, pastries, product highlights and a simple shopping cart experience.",

      technologies: ["HTML", "CSS", "Bootstrap", "JavaScript"],

      demoUrl: "https://ershivam28.github.io/bakery-website/",
      repositoryUrl: "",

      preview: "bakery",
      status: "LIVE DEMO"
    },

    {
      title: "Digital Clock & Stopwatch",
      description:
        "A time utility with a live digital clock, stopwatch, lap records and countdown timer.",

      technologies: ["HTML", "CSS", "Bootstrap", "JavaScript"],

      demoUrl: "https://ershivam28.github.io/Digital-clock-and-stopwatch/",
      repositoryUrl: "",

      preview: "clock",
      status: "LIVE DEMO"
    },

    {
      title: "Chess Game",
      description:
        "A browser-based chess game project with a clean board interface for playing chess.",

      technologies: ["HTML", "CSS", "Bootstrap", "JavaScript"],

      demoUrl: "https://ershivam28.github.io//Chess-game/",
      repositoryUrl: "",

      preview: "chess",
      status: "LIVE DEMO"
    },

    {
      title: "ID Card Generator",
      description:
        "Create a personalized student or professional ID card by entering details, choosing a card color and adding a profile photo.",

      technologies: ["HTML", "CSS", "Bootstrap", "JavaScript"],

      demoUrl: "https://ershivam28.github.io/ID-CARD-GENERATOR/",
      repositoryUrl: "",

      preview: "idcard",
      status: "LIVE DEMO"
    }
  ]
};


// ==========================================
// HTML SECURITY HELPER
// ==========================================

const escapeHTML = (value) =>
  String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);


// ==========================================
// EDUCATION SECTION
// ==========================================

function renderEducation() {
  const container = document.querySelector("#education-details");

  container.innerHTML = portfolioData.education.map((item) => {
    const value = item.value.trim();

    return `
      <article class="education-field">

        <div class="education-field-label mono">
          ${escapeHTML(item.label)}
        </div>

        <div class="education-field-value${value ? "" : " is-placeholder"}">
          ${escapeHTML(value || item.empty)}
        </div>

        ${item.note ? `
          <div class="education-field-note mono">
            ${escapeHTML(item.note)}
          </div>
        ` : ""}

      </article>
    `;
  }).join("");
}


// ==========================================
// SKILLS SECTION
// ==========================================

function renderSkills() {
  const container = document.querySelector("#skills-list");

  container.innerHTML = portfolioData.skills.map((group) => `
    <article class="skill-group">

      <div class="skill-group-head">

        <span class="skill-group-icon" aria-hidden="true">
          ${escapeHTML(group.symbol)}
        </span>

        <h3 class="skill-group-title">
          ${escapeHTML(group.name)}
        </h3>

      </div>

      ${group.values.length
        ? `
          <div class="skill-list">
            ${group.values.map((skill) => `
              <span class="skill-tag">
                ${escapeHTML(skill)}
              </span>
            `).join("")}
          </div>
        `
        : `
          <p class="skill-empty">
            Add confirmed skills in
            <span class="mono">script.js</span>.
          </p>
        `
      }

    </article>
  `).join("");
}


// ==========================================
// PROJECT ARTWORK
// ==========================================

function projectArtwork(project, index) {

  const artwork = {

    calculator: `
      <div class="project-art art-calculator" role="img" aria-label="Calculator artwork">

        <div class="mini-display">24.08</div>

        <div class="mini-keys">
          ${Array.from({ length: 16 }, () => "<i></i>").join("")}
        </div>

      </div>
    `,

    bakery: `
      <div class="project-art art-bakery" role="img" aria-label="Bakery artwork">

        <span class="art-eyebrow">SWEET CRUMBS</span>

        <strong>
          BAKED<br>
          WITH LOVE.
        </strong>

        <span class="art-symbol">✳</span>

      </div>
    `,

    clock: `
      <div class="project-art art-clock" role="img" aria-label="Digital clock artwork">

        <span class="clock-time">12:48:09</span>

        <span class="clock-caption">
          TIME / STOPWATCH / TIMER
        </span>

        <span class="clock-orbit"></span>

      </div>
    `,

    chess: `
      <div class="project-art art-chess" role="img" aria-label="Chess game artwork">

        <span>♜ ♞ ♝ ♛</span>

        <strong>CHESS</strong>

        <span>♙ ♗ ♘ ♖</span>

      </div>
    `,

    idcard: `
      <div class="project-art art-idcard" role="img" aria-label="ID card generator artwork">

        <div class="idcard-mini">

          <span class="idcard-mark">SR</span>

          <span class="idcard-lines">
            <i></i>
            <i></i>
            <i></i>
          </span>

          <b>IDENTITY CARD</b>

        </div>

      </div>
    `
  };

  return `
    <div class="project-visual project-visual-${escapeHTML(project.preview)}">

      <span class="project-visual-index mono">
        0${index + 1} / 05
      </span>

      ${artwork[project.preview] || `
        <div class="project-art art-placeholder">
          <span>+</span>
        </div>
      `}

      <span class="project-visual-label mono">
        ${project.preview === "calculator" ? "WORKSPACE PROJECT" : "SELECTED WORK"}
      </span>

    </div>
  `;
}


// ==========================================
// PROJECTS SECTION
// ==========================================

function renderProjects() {
  const container = document.querySelector("#projects-list");

  container.innerHTML = portfolioData.projects.map((project, index) => {

    const hasDemo = project.demoUrl.trim();
    const hasRepository = project.repositoryUrl.trim();

    const tags = project.technologies.length
      ? `
        <div class="project-tags">
          ${project.technologies.map((technology) => `
            <span class="project-tag">
              ${escapeHTML(technology)}
            </span>
          `).join("")}
        </div>
      `
      : `
        <div class="project-tags">
          <span class="project-tag">TECH STACK TO ADD</span>
        </div>
      `;

    return `
      <article class="project-card reveal">

        ${projectArtwork(project, index)}

        <div class="project-content">

          <div class="project-heading-row">

            <h3 class="project-title">
              ${escapeHTML(project.title)}
            </h3>

            <span class="project-status mono">
              ${escapeHTML(project.status)}
            </span>

          </div>

          <p class="project-description">
            ${escapeHTML(project.description)}
          </p>

          ${tags}

          <div class="project-links">

            ${hasDemo
              ? `
                <a
                  class="project-link"
                  href="${escapeHTML(project.demoUrl)}"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live demo ↗
                </a>
              `
              : `
                <span class="project-link-disabled">
                  Live link not added
                </span>
              `
            }

            ${hasRepository
              ? `
                <a
                  class="project-link"
                  href="${escapeHTML(project.repositoryUrl)}"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Source code ↗
                </a>
              `
              : `
                <span class="project-link-disabled">
                  Repository not added
                </span>
              `
            }

          </div>

        </div>

      </article>
    `;

  }).join("");
}


// ==========================================
// PROFILE LINKS
// ==========================================

function renderProfileLinks() {

  const activeProfiles = portfolioData.profiles.filter(
    (profile) => profile.url.trim()
  );

  // Hero social links
  document.querySelector("#hero-socials").innerHTML =
    activeProfiles.length
      ? activeProfiles.map((profile) => `
          <a
            class="profile-inline"
            href="${escapeHTML(profile.url)}"
            target="_blank"
            rel="noopener noreferrer"
          >
            ${escapeHTML(profile.name)} ↗
          </a>
        `).join("")
      : `
          <span class="profile-inline profile-placeholder">
            GitHub · LinkedIn — add profile URLs
          </span>
        `;


  // Profile section
  document.querySelector("#profile-list").innerHTML =
    portfolioData.profiles.map((profile) => {

      const url = profile.url.trim();

      return `
        <div class="profile-row">

          <span class="profile-row-name">
            ${escapeHTML(profile.name)}
          </span>

          ${url
            ? `
              <a
                class="profile-row-state"
                href="${escapeHTML(url)}"
                target="_blank"
                rel="noopener noreferrer"
              >
                ↗
              </a>
            `
            : `
              <span class="profile-row-state">
                ${escapeHTML(profile.name === "Portfolio" ? "YOU’RE HERE" : profile.note)}
              </span>
            `
          }

        </div>
      `;

    }).join("");


  // Footer profile links
  document.querySelector("#footer-socials").innerHTML =
    portfolioData.profiles
      .filter((profile) => profile.name !== "Portfolio")
      .map((profile) => {

        return profile.url.trim()
          ? `
            <a
              href="${escapeHTML(profile.url)}"
              target="_blank"
              rel="noopener noreferrer"
            >
              ${escapeHTML(profile.name)} ↗
            </a>
          `
          : `
            <span>
              ${escapeHTML(profile.name)} · add URL
            </span>
          `;

      }).join("");


  // Contact details
  const contactDetails = [];

  if (portfolioData.email.trim()) {

    contactDetails.push(`
      <a
        class="contact-detail"
        href="mailto:${escapeHTML(portfolioData.email)}"
      >
        <span class="contact-detail-mark">↗</span>
        ${escapeHTML(portfolioData.email)}
      </a>
    `);

  } else {

    contactDetails.push(`
      <span class="contact-detail">
        <span class="contact-detail-mark">↗</span>
        Email address — add in script.js
      </span>
    `);

  }

  activeProfiles.forEach((profile) => {

    contactDetails.push(`
      <a
        class="contact-detail"
        href="${escapeHTML(profile.url)}"
        target="_blank"
        rel="noopener noreferrer"
      >
        <span class="contact-detail-mark">↗</span>
        ${escapeHTML(profile.name)}
      </a>
    `);

  });

  document.querySelector("#contact-details").innerHTML =
    contactDetails.join("");
}


// ==========================================
// NAVIGATION
// ==========================================

function setupNavigation() {

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".primary-nav");

  const closeMenu = () => {

    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation");

    nav.classList.remove("is-open");

  };

  // Mobile menu
  toggle.addEventListener("click", () => {

    const expanded =
      toggle.getAttribute("aria-expanded") === "true";

    toggle.setAttribute("aria-expanded", String(!expanded));

    toggle.setAttribute(
      "aria-label",
      expanded ? "Open navigation" : "Close navigation"
    );

    nav.classList.toggle("is-open", !expanded);

  });


  // Close menu after selecting a link
  nav.addEventListener("click", (event) => {

    if (event.target.closest("a")) {
      closeMenu();
    }

  });


  // Escape key
  document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
      closeMenu();
    }

  });


  // Active navigation link
  const links = Array.from(
    document.querySelectorAll(".nav-link")
  );

  const sections = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver((entries) => {

      entries.forEach((entry) => {

        if (!entry.isIntersecting) return;

        links.forEach((link) => {

          link.classList.toggle(
            "is-active",
            link.getAttribute("href") === `#${entry.target.id}`
          );

        });

      });

    }, {
      rootMargin: "-30% 0px -60% 0px"
    });

    sections.forEach((section) => observer.observe(section));

  }


  // Back to top
  const backToTop = document.querySelector(".back-to-top");

  const updateScrollControls = () => {

    backToTop.classList.toggle(
      "is-visible",
      window.scrollY > 560
    );

  };

  window.addEventListener(
    "scroll",
    updateScrollControls,
    { passive: true }
  );

  updateScrollControls();

  backToTop.addEventListener("click", () => {

    window.scrollTo({
      top: 0,
      behavior: window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches ? "auto" : "smooth"
    });

  });

}


// ==========================================
// SCROLL REVEAL ANIMATION
// ==========================================

function setupReveal() {

  const cards = document.querySelectorAll(".reveal");

  if (
    !("IntersectionObserver" in window) ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {

    cards.forEach((card) => {
      card.classList.add("is-visible");
    });

    return;

  }

  document.documentElement.classList.add("reveal-ready");

  const observer = new IntersectionObserver(
    (entries, instance) => {

      entries.forEach((entry) => {

        if (!entry.isIntersecting) return;

        entry.target.classList.add("is-visible");

        instance.unobserve(entry.target);

      });

    },
    {
      threshold: 0.12
    }
  );

  cards.forEach((card) => observer.observe(card));

}


// ==========================================
// CONTACT FORM
// ==========================================

function setupContactForm() {

  const form = document.querySelector("#contact-form");
  const status = document.querySelector("#form-status");

  form.addEventListener("submit", (event) => {

    event.preventDefault();

    status.classList.remove("is-error", "is-ready");

    if (!form.reportValidity()) {

      status.textContent =
        "Please check the highlighted fields before continuing.";

      status.classList.add("is-error");

      return;

    }

    status.textContent =
      "Your message looks complete, but has not been sent. This demo form has no email or form service connected.";

    status.classList.add("is-ready");

  });


  form.addEventListener("input", () => {

    status.classList.remove("is-error", "is-ready");

  });

}


// ==========================================
// INITIALIZE PORTFOLIO
// ==========================================

renderEducation();

renderSkills();

renderProjects();

renderProfileLinks();

document.querySelector("#current-year").textContent =
  String(new Date().getFullYear());

setupNavigation();

setupReveal();

setupContactForm();
