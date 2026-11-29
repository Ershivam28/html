"use strict";

const portfolioData = {
  name: "Shivam Rawat",
  location: "Lucknow, Uttar Pradesh, India",
  degree: "B.Tech",
  email: "",
  profiles: [
    { name: "GitHub", url: "", note: "Add profile URL" },
    { name: "LinkedIn", url: "", note: "Add profile URL" },
    { name: "Portfolio", url: "", note: "This portfolio" }
  ],
  education: [
    { label: "College / university", value: "", empty: "Add your college or university" },
    { label: "Degree & branch", value: "B.Tech", empty: "Add your branch" },
    { label: "Academic year", value: "", empty: "Add your current academic year" },
    { label: "University roll number", value: "", empty: "Not displayed", note: "Optional · private by default" }
  ],
  skills: [
    { name: "Programming languages", symbol: "⌘", values: [] },
    { name: "Frontend development", symbol: "◧", values: [] },
    { name: "Backend development", symbol: "⌁", values: [] },
    { name: "Databases", symbol: "▤", values: [] },
    { name: "Tools & technologies", symbol: "⌬", values: [] },
    { name: "Design tools", symbol: "◇", values: [] }
  ],
  projects: [
    {
      title: "Modern Calculator",
      description: "A compact, keyboard-friendly calculator built in this workspace. Try the live version; the original project is preserved as a separate page.",
      technologies: ["HTML", "CSS", "JavaScript"],
      demoUrl: "calculator.html",
      repositoryUrl: "",
      preview: "calculator",
      status: "IN THIS WORKSPACE"
    },
    { title: "Project 02", description: "Project details coming soon. Replace this honest placeholder when you have a project to share.", technologies: [], demoUrl: "", repositoryUrl: "", preview: "placeholder", status: "PLACEHOLDER" },
    { title: "Project 03", description: "Project details coming soon. Replace this honest placeholder when you have a project to share.", technologies: [], demoUrl: "", repositoryUrl: "", preview: "placeholder", status: "PLACEHOLDER" },
    { title: "Project 04", description: "Project details coming soon. Replace this honest placeholder when you have a project to share.", technologies: [], demoUrl: "", repositoryUrl: "", preview: "placeholder", status: "PLACEHOLDER" },
    { title: "Project 05", description: "Project details coming soon. Replace this honest placeholder when you have a project to share.", technologies: [], demoUrl: "", repositoryUrl: "", preview: "placeholder", status: "PLACEHOLDER" }
  ]
};

const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[character]);

function renderEducation() {
  document.querySelector("#education-details").innerHTML = portfolioData.education.map((item) => {
    const value = item.value.trim();
    return `<article class="education-field">
      <div class="education-field-label mono">${escapeHTML(item.label)}</div>
      <div class="education-field-value${value ? "" : " is-placeholder"}">${escapeHTML(value || item.empty)}</div>
      ${item.note ? `<div class="education-field-note mono">${escapeHTML(item.note)}</div>` : ""}
    </article>`;
  }).join("");
}

function renderSkills() {
  document.querySelector("#skills-list").innerHTML = portfolioData.skills.map((group) => `
    <article class="skill-group">
      <div class="skill-group-head"><span class="skill-group-icon" aria-hidden="true">${escapeHTML(group.symbol)}</span><h3 class="skill-group-title">${escapeHTML(group.name)}</h3></div>
      ${group.values.length
        ? `<div class="skill-list">${group.values.map((skill) => `<span class="skill-tag">${escapeHTML(skill)}</span>`).join("")}</div>`
        : `<p class="skill-empty">Add confirmed skills in <span class="mono">script.js</span>.</p>`}
    </article>`).join("");
}

function projectArtwork(project, index) {
  const picture = project.preview === "calculator"
    ? `<div class="project-art art-calculator" role="img" aria-label="Abstract illustration of calculator buttons">
         <div class="mini-display">24.08</div>
         <div class="mini-keys">${Array.from({ length: 16 }, () => "<i></i>").join("")}</div>
       </div>`
    : `<div class="project-art art-placeholder" role="img" aria-label="Placeholder artwork, not a project screenshot"><span>+</span></div>`;
  return `<div class="project-visual">
    <span class="project-visual-index mono">0${index + 1} / 05</span>
    ${picture}
    <span class="project-visual-label mono">${project.preview === "calculator" ? "WORKSPACE PROJECT" : "ADD PROJECT PREVIEW"}</span>
  </div>`;
}

function renderProjects() {
  document.querySelector("#projects-list").innerHTML = portfolioData.projects.map((project, index) => {
    const hasDemo = project.demoUrl.trim();
    const hasRepository = project.repositoryUrl.trim();
    const tags = project.technologies.length
      ? `<div class="project-tags">${project.technologies.map((technology) => `<span class="project-tag">${escapeHTML(technology)}</span>`).join("")}</div>`
      : `<div class="project-tags"><span class="project-tag">TECH STACK TO ADD</span></div>`;
    return `<article class="project-card reveal">
      ${projectArtwork(project, index)}
      <div class="project-content">
        <div class="project-heading-row"><h3 class="project-title">${escapeHTML(project.title)}</h3><span class="project-status mono">${escapeHTML(project.status)}</span></div>
        <p class="project-description">${escapeHTML(project.description)}</p>
        ${tags}
        <div class="project-links">
          ${hasDemo ? `<a class="project-link" href="${escapeHTML(project.demoUrl)}">View project ↗</a>` : `<span class="project-link-disabled">Live link not added</span>`}
          ${hasRepository ? `<a class="project-link" href="${escapeHTML(project.repositoryUrl)}" target="_blank" rel="noopener noreferrer">Source code ↗</a>` : `<span class="project-link-disabled">Repository not added</span>`}
        </div>
      </div>
    </article>`;
  }).join("");
}

function renderProfileLinks() {
  const activeProfiles = portfolioData.profiles.filter((profile) => profile.url.trim());
  document.querySelector("#hero-socials").innerHTML = activeProfiles.length
    ? activeProfiles.map((profile) => `<a class="profile-inline" href="${escapeHTML(profile.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(profile.name)} ↗</a>`).join("")
    : `<span class="profile-inline profile-placeholder">GitHub · LinkedIn <span class="profile-placeholder">— add profile URLs</span></span>`;

  document.querySelector("#profile-list").innerHTML = portfolioData.profiles.map((profile) => {
    const url = profile.url.trim();
    return `<div class="profile-row">
      <span class="profile-row-name">${escapeHTML(profile.name)}</span>
      ${url
        ? `<a class="profile-row-state" href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer" aria-label="Open ${escapeHTML(profile.name)} profile"><span aria-hidden="true">↗</span></a>`
        : `<span class="profile-row-state">${escapeHTML(profile.name === "Portfolio" ? "YOU’RE HERE" : profile.note)}</span>`}
    </div>`;
  }).join("");

  document.querySelector("#footer-socials").innerHTML = portfolioData.profiles
    .filter((profile) => profile.name !== "Portfolio")
    .map((profile) => profile.url.trim()
      ? `<a href="${escapeHTML(profile.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(profile.name)} ↗</a>`
      : `<span>${escapeHTML(profile.name)} · add URL</span>`)
    .join("");

  const contactDetails = [];
  if (portfolioData.email.trim()) {
    contactDetails.push(`<a class="contact-detail" href="mailto:${escapeHTML(portfolioData.email)}"><span class="contact-detail-mark" aria-hidden="true">↗</span>${escapeHTML(portfolioData.email)}</a>`);
  } else {
    contactDetails.push(`<span class="contact-detail"><span class="contact-detail-mark" aria-hidden="true">↗</span>Email address — add in <span class="mono">script.js</span></span>`);
  }
  activeProfiles.forEach((profile) => {
    contactDetails.push(`<a class="contact-detail" href="${escapeHTML(profile.url)}" target="_blank" rel="noopener noreferrer"><span class="contact-detail-mark" aria-hidden="true">↗</span>${escapeHTML(profile.name)}</a>`);
  });
  document.querySelector("#contact-details").innerHTML = contactDetails.join("");
}

function setupNavigation() {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".primary-nav");
  const closeMenu = () => {
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation");
    nav.classList.remove("is-open");
  };
  toggle.addEventListener("click", () => {
    const expanded = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!expanded));
    toggle.setAttribute("aria-label", expanded ? "Open navigation" : "Close navigation");
    nav.classList.toggle("is-open", !expanded);
  });
  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeMenu();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  const links = Array.from(document.querySelectorAll(".nav-link"));
  const sections = links.map((link) => document.querySelector(link.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`));
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    sections.forEach((section) => observer.observe(section));
  }

  const backToTop = document.querySelector(".back-to-top");
  const updateScrollControls = () => backToTop.classList.toggle("is-visible", window.scrollY > 560);
  window.addEventListener("scroll", updateScrollControls, { passive: true });
  updateScrollControls();
  backToTop.addEventListener("click", () => window.scrollTo({
    top: 0,
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
  }));
}

function setupReveal() {
  const cards = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    cards.forEach((card) => card.classList.add("is-visible"));
    return;
  }
  document.documentElement.classList.add("reveal-ready");
  const observer = new IntersectionObserver((entries, instance) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      instance.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  cards.forEach((card) => observer.observe(card));
}

function setupContactForm() {
  const form = document.querySelector("#contact-form");
  const status = document.querySelector("#form-status");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    status.classList.remove("is-error", "is-ready");
    if (!form.reportValidity()) {
      status.textContent = "Please check the highlighted fields before continuing.";
      status.classList.add("is-error");
      return;
    }
    status.textContent = "Your message looks complete, but has not been sent. This demo form has no email or form service connected.";
    status.classList.add("is-ready");
  });
  form.addEventListener("input", () => status.classList.remove("is-error", "is-ready"));
}

renderEducation();
renderSkills();
renderProjects();
renderProfileLinks();
document.querySelector("#current-year").textContent = String(new Date().getFullYear());
setupNavigation();
setupReveal();
setupContactForm();
