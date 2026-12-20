(function () {
  "use strict";

  const data = window.SITE_DATA;
  const qs = (selector, parent = document) => parent.querySelector(selector);
  const qsa = (selector, parent = document) => [...parent.querySelectorAll(selector)];

  window.addEventListener("load", () => {
    const preloader = qs("#preloader");
    if (preloader) setTimeout(() => preloader.classList.add("hidden"), 180);
  });

  const header = qs("#header");
  const backToTop = qs("#back-to-top");
  const updateScrollUi = () => {
    const scrolled = window.scrollY > 60;
    header.classList.toggle("scrolled", scrolled);
    backToTop.classList.toggle("active", window.scrollY > 500);
  };
  window.addEventListener("scroll", updateScrollUi, { passive: true });
  updateScrollUi();

  const navToggle = qs(".nav-toggle");
  const navMenu = qs(".nav-menu");
  navToggle.addEventListener("click", () => {
    const open = navMenu.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    document.body.classList.toggle("menu-open", open);
  });
  qsa(".nav-menu a").forEach(link => link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
  }));

  const sections = qsa("main section[id]");
  const navLinks = qsa(".nav-menu a");
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id));
      }
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  sections.forEach(section => sectionObserver.observe(section));

  const themeToggle = qs("#theme-toggle");
  const savedTheme = localStorage.getItem("baramia-theme");
  if (savedTheme) document.documentElement.dataset.theme = savedTheme;
  const syncThemeButton = () => {
    const isLight = document.documentElement.dataset.theme === "light";
    themeToggle.innerHTML = `<i class="bi ${isLight ? "bi-sun" : "bi-moon-stars"}" aria-hidden="true"></i>`;
    themeToggle.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
  };
  syncThemeButton();
  themeToggle.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("baramia-theme", next);
    syncThemeButton();
  });

  const roles = ["Technology Enthusiast", "Aspiring AI Engineer", "Software Developer", "IT Professional"];
  const roleElement = qs("#typed-role");
  let roleIndex = 0;
  let charIndex = roles[0].length;
  let deleting = true;
  const typeRole = () => {
    const role = roles[roleIndex];
    if (deleting) {
      charIndex--;
      roleElement.textContent = role.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(typeRole, 350);
        return;
      }
    } else {
      charIndex++;
      roleElement.textContent = roles[roleIndex].slice(0, charIndex);
      if (charIndex === roles[roleIndex].length) {
        deleting = true;
        setTimeout(typeRole, 1800);
        return;
      }
    }
    setTimeout(typeRole, deleting ? 42 : 82);
  };
  setTimeout(typeRole, 1800);

  const timeline = qs("#education-timeline");
  timeline.innerHTML = data.education.map(item => `
    <article class="timeline-item${item.current ? " current" : ""} reveal">
      <div class="timeline-node" aria-hidden="true"><i class="bi ${item.icon}"></i></div>
      <div class="timeline-card">
        <div>
          <span class="section-label">${item.year}</span>
          <h3>${item.qualification}</h3>
          <p>${item.institution}${item.duration ? " · " + item.duration : ""}</p>
        </div>
        <div class="timeline-status">${item.status === "Currently Studying" ? "Current" : "Status"}<strong>${item.status}</strong></div>
      </div>
    </article>
  `).join("");

  qs("#skills-grid").innerHTML = data.skills.map(skill => `
    <article class="skill-card reveal">
      <div class="skill-card-icon"><i class="bi ${skill.icon}" aria-hidden="true"></i></div>
      <h3>${skill.title}</h3>
      <div class="skill-tags">${skill.items.map(item => `<span>${item}</span>`).join("")}</div>
    </article>
  `).join("");

  const projectsGrid = qs("#projects-grid");
  projectsGrid.innerHTML = data.projects.map(project => `
    <article class="project-card reveal" data-category="${project.category}">
      <div class="project-image">
        <img src="${project.image}" alt="${project.title} project preview" loading="lazy" width="900" height="600">
      </div>
      <div class="project-content">
        <div class="project-meta"><span>${project.category}</span><span>${project.date}</span></div>
        <h3>${project.title}</h3>
        <p>${project.description}</p>
      </div>
    </article>
  `).join("");

  qsa("#project-filters button").forEach(button => button.addEventListener("click", () => {
    qsa("#project-filters button").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    qsa(".project-card", projectsGrid).forEach(card => {
      card.classList.toggle("hidden", filter !== "All" && card.dataset.category !== filter);
    });
  }));

  qs("#social-links").innerHTML = data.social.map(item => `
    <a class="social-link" href="${item.url}" ${item.url.startsWith("mailto:") ? "" : 'target="_blank" rel="noopener noreferrer"'} aria-label="${item.url.startsWith("mailto:") ? "Email" : "Visit"} Baramia Abdul-Salami${item.url.startsWith("mailto:") ? " by email" : " on " + item.name}">
      <i class="bi ${item.icon}" aria-hidden="true"></i>
    </a>
  `).join("");

  if (data.personal.email) {
    const emailLink = qs("#contact-email");
    emailLink.textContent = data.personal.email;
    emailLink.href = "mailto:" + data.personal.email;
  }

  qs("#contact-form").addEventListener("submit", event => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const values = new FormData(form);
    const text = [
      "Hello Baramia,",
      "",
      `Name: ${values.get("name")}`,
      `Email: ${values.get("email")}`,
      `Subject: ${values.get("subject")}`,
      "",
      `Message: ${values.get("message")}`
    ].join("\n");
    window.open(`https://wa.me/${data.personal.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  });

  const faqItems = [
    ["Who is Baramia Abdul-Salami?", "Baramia Abdul-Salami is an Information Technology student and technology enthusiast from Zanzibar, Tanzania."],
    ["Where does Baramia study?", "Baramia is currently studying for a Bachelor's Degree in Information Technology at Abdulrahman Al-Sumait University."],
    ["What did Baramia study?", "He completed Secondary Education in 2020 and a Diploma in Information and Communication Technology with Business in 2024."],
    ["What are his professional interests?", "His interests include Information Technology, Artificial Intelligence, software development, programming, Machine Learning and digital innovation."],
    ["What is his educational background?", "Secondary Education at AL-Madrasatul-Huda Islamiyya, a diploma at Karume Institute of Science and Technology, and a bachelor's degree currently in progress."],
    ["How can I contact Baramia?", "Use the WhatsApp button or LinkedIn profile in the contact section."],
    ["Where can I find his projects?", "The Projects section displays his school, travel, dashboard, technology and management system work."]
  ];
  const faqQuestions = qs("#faq-questions");
  faqQuestions.innerHTML = faqItems.map((item, index) => `<button type="button" data-faq="${index}">${item[0]}</button>`).join("");
  const faqToggle = qs("#faq-toggle");
  const faqPanel = qs("#faq-panel");
  const faqClose = qs("#faq-close");
  const faqMessages = qs("#faq-messages");
  const setFaqOpen = open => {
    faqPanel.hidden = !open;
    faqToggle.setAttribute("aria-expanded", String(open));
  };
  faqToggle.addEventListener("click", () => setFaqOpen(faqPanel.hidden));
  faqClose.addEventListener("click", () => setFaqOpen(false));
  qsa("[data-faq]", faqQuestions).forEach(button => button.addEventListener("click", () => {
    const item = faqItems[Number(button.dataset.faq)];
    faqMessages.insertAdjacentHTML("beforeend", `<p class="faq-bubble faq-question">${item[0]}</p><p class="faq-bubble faq-answer">${item[1]}</p>`);
    faqMessages.scrollTop = faqMessages.scrollHeight;
  }));

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  qsa(".reveal").forEach(element => revealObserver.observe(element));

  qs("#current-year").textContent = new Date().getFullYear();
})();
