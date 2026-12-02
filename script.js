
// ==========================================
// SHIVAM RAWAT - DEVELOPER PORTFOLIO
// ==========================================

// PERSONAL PROFILE
const personalInfo = {
  name: "Shivam Rawat",
  location: "Lucknow, Uttar Pradesh, India",
  education: "B.Tech - 2nd Year",
  university: "AKTU University, Lucknow",
  role: "Aspiring Software Developer",

  github: "https://github.com/ershivam28",

  linkedin:
    "https://www.linkedin.com/in/shivam-rawat-8b699b452/?utm_source=share_via&utm_content=profile&utm_medium=member_android"
};


// ==========================================
// SKILLS
// ==========================================

const skills = [
  { name: "HTML5", category: "Frontend" },
  { name: "CSS3", category: "Frontend" },
  { name: "JavaScript", category: "Programming" },
  { name: "Bootstrap", category: "Framework" },
  { name: "Python", category: "Programming" },
  { name: "C Language", category: "Programming" },
  { name: "Git", category: "Tools" },
  { name: "GitHub", category: "Tools" }
];


// ==========================================
// EDUCATION
// ==========================================

const education = [
  {
    degree: "Bachelor of Technology (B.Tech)",
    institution: "AKTU University, Lucknow",
    duration: "Currently Pursuing",
    status: "2nd Year"
  }
];


// ==========================================
// PROJECTS
// ==========================================

const projects = [
  {
    number: "01",
    title: "Premium Bakery Website",
    category: "Web Development",
    description:
      "A responsive bakery website where users can explore cakes, pastries, cookies and other bakery products.",
    technologies: "HTML • CSS • JavaScript • Bootstrap",
    link: "https://ershivam28.github.io/bakery-website/"
  },

  {
    number: "02",
    title: "Digital Clock & Stopwatch",
    category: "JavaScript Project",
    description:
      "A digital clock and stopwatch application with real-time time updates and stopwatch controls.",
    technologies: "HTML • CSS • JavaScript",
    link: "https://ershivam28.github.io/Digital-clock-and-stopwatch/"
  },

  {
    number: "03",
    title: "Chess Game",
    category: "Game Development",
    description:
      "An interactive chess game project designed to practise frontend development and game logic.",
    technologies: "HTML • CSS • JavaScript • Bootstrap",
    link: "https://ershivam28.github.io/Chess-game/"
  },

  {
    number: "04",
    title: "ID Card Generator",
    category: "Web Application",
    description:
      "An ID card generator that allows users to enter information and create a digital identity card.",
    technologies: "HTML • CSS • JavaScript • Bootstrap",
    link: "https://ershivam28.github.io/ID-CARD-GENERATOR/"
  },

  {
     number: "05",
    title: "calculator",
    category: "Web Application",
    description:
      "A simple and interactive calculator for basic mathematical operations",
    technologies: "HTML • CSS • JavaScript • Bootstrap",
    link: "https://ershivam28.github.io/html/calculator.html"
  }

  ];


// ==========================================
// PROFESSIONAL PROFILES
// ==========================================

const profiles = [
  {
    name: "LinkedIn",
    description: "Connect professionally",
    url: personalInfo.linkedin,
    symbol: "in"
  },

  {
    name: "GitHub",
    description: "Explore my coding projects",
    url: personalInfo.github,
    symbol: "GH"
  }
];


// ==========================================
// RENDER SKILLS
// ==========================================

const skillsContainer = document.getElementById("skills-list");

if (skillsContainer) {
  skills.forEach((skill, index) => {
    const item = document.createElement("div");

    item.className = "skill-item";
    item.innerHTML = `
      <span class="mono skill-number">
        ${String(index + 1).padStart(2, "0")}
      </span>

      <div class="skill-info">
        <h3>${skill.name}</h3>
        <p>${skill.category}</p>
      </div>

      <span class="skill-arrow">↗</span>
    `;

    skillsContainer.appendChild(item);
  });
}


// ==========================================
// RENDER EDUCATION
// ==========================================

const educationContainer =
  document.getElementById("education-details");

if (educationContainer) {
  education.forEach((item) => {
    const card = document.createElement("div");

    card.className = "education-item";

    card.innerHTML = `
      <div class="education-item-top">
        <span class="mono">ACADEMIC JOURNEY</span>
        <span class="education-status">${item.status}</span>
      </div>

      <h3>${item.degree}</h3>

      <p>${item.institution}</p>

      <div class="education-meta mono">
        ${item.duration}
      </div>
    `;

    educationContainer.appendChild(card);
  });
}


// ==========================================
// RENDER PROJECTS
// ==========================================

const projectsContainer =
  document.getElementById("projects-list");

if (projectsContainer) {
  projects.forEach((project) => {
    const card = document.createElement("article");

    card.className = "project-card";

    card.innerHTML = `
      <div class="project-card-top">
        <span class="mono project-number">
          ${project.number}
        </span>

        <span class="project-category">
          ${project.category}
        </span>
      </div>

      <div class="project-card-content">
        <h3 class="project-title">
          ${project.title}
        </h3>

        <p class="project-description">
          ${project.description}
        </p>

        <p class="project-tech mono">
          ${project.technologies}
        </p>

        <a
          class="project-link"
          href="${project.link}"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View ${project.title} live project"
        >
          View live project ↗
        </a>
      </div>
    `;

    projectsContainer.appendChild(card);
  });
}


// ==========================================
// RENDER PROFESSIONAL PROFILES
// ==========================================

const profileContainer =
  document.getElementById("profile-list");

if (profileContainer) {
  profiles.forEach((profile) => {
    const link = document.createElement("a");

    link.className = "profile-item";
    link.href = profile.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    link.innerHTML = `
      <span class="profile-symbol">
        ${profile.symbol}
      </span>

      <span class="profile-info">
        <strong>${profile.name}</strong>
        <small>${profile.description}</small>
      </span>

      <span class="profile-arrow">↗</span>
    `;

    profileContainer.appendChild(link);
  });
}


// ==========================================
// RENDER HERO SOCIAL LINKS
// ==========================================

function renderHeroSocials() {
  const container = document.getElementById("hero-socials");

  if (!container) return;

  container.innerHTML = `
    <a href="${personalInfo.github}"
       target="_blank"
       rel="noopener noreferrer">
       GitHub ↗
    </a>

    <a href="${personalInfo.linkedin}"
       target="_blank"
       rel="noopener noreferrer">
       LinkedIn ↗
    </a>
  `;
}

renderHeroSocials();


// ==========================================
// RENDER FOOTER SOCIAL LINKS
// ==========================================

function renderFooterSocials() {
  const container = document.getElementById("footer-socials");

  if (!container) return;

  container.innerHTML = `
    <a href="${personalInfo.github}"
       target="_blank"
       rel="noopener noreferrer">
       GitHub
    </a>

    <a href="${personalInfo.linkedin}"
       target="_blank"
       rel="noopener noreferrer">
       LinkedIn
    </a>
  `;
}

renderFooterSocials();


// ==========================================
// CONTACT DETAILS
// ==========================================

const contactContainer =
  document.getElementById("contact-details");

if (contactContainer) {
  contactContainer.innerHTML = `
    <a href="${personalInfo.linkedin}"
       target="_blank"
       rel="noopener noreferrer">
      LinkedIn ↗
    </a>

    <a href="${personalInfo.github}"
       target="_blank"
       rel="noopener noreferrer">
      GitHub ↗
    </a>

    <p>${personalInfo.location}</p>
  `;
}


// ==========================================
// MOBILE NAVIGATION
// ==========================================

const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector(".primary-nav");

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen =
      menuToggle.getAttribute("aria-expanded") === "true";

    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Open navigation" : "Close navigation"
    );

    primaryNav.classList.toggle("is-open", !isOpen);
  });

  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      primaryNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    });
  });
}


// ==========================================
// ACTIVE NAVIGATION
// ==========================================

const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-link");

if ("IntersectionObserver" in window) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => {
            link.classList.toggle(
              "is-active",
              link.getAttribute("href") === `#${entry.target.id}`
            );
          });
        }
      });
    },
    {
      rootMargin: "-35% 0px -55% 0px"
    }
  );

  sections.forEach((section) => {
    navObserver.observe(section);
  });
}


// ==========================================
// BACK TO TOP BUTTON
// ==========================================

const backToTop = document.querySelector(".back-to-top");

if (backToTop) {
  window.addEventListener("scroll", () => {
    backToTop.classList.toggle(
      "is-visible",
      window.scrollY > 500
    );
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}


// ==========================================
// CONTACT FORM
// ==========================================

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!contactForm.reportValidity()) return;

    if (formStatus) {
      formStatus.textContent =
        "Thanks for your message! This demo form needs a backend or email service to deliver messages.";
    }

    contactForm.reset();
  });
}


// ==========================================
// CURRENT YEAR
// ==========================================

const yearElement = document.getElementById("current-year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


// ==========================================
// CONSOLE MESSAGE
// ==========================================

console.log(
  "%cWelcome to Shivam Rawat's Portfolio!",
  "color: #c5a46d; font-size: 16px; font-weight: bold;"
);
