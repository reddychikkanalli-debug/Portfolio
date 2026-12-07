const PROJECT_DETAILS = {
  mindsphere: {
    kicker: "AI & Mental Wellness Platform",
    title: "MindSphere",
    description:
      "MindSphere is an AI-powered mental wellness platform designed to monitor emotional well-being, identify stress triggers, and predict potential burnout. It offers personalized experiences for students, employees, and senior citizens based on their lifestyles and challenges. The platform aims to provide intelligent wellness recommendations, stress management strategies, and recovery intervals to promote proactive mental health awareness and a healthier work-life balance.",
    liveUrl: "https://mindsphere18.netlify.app",
    githubUrl: "https://github.com/ramneelegar/Mindsphere",
    stack: [
      { category: "Frontend", items: "React.js, HTML5, CSS3, JavaScript" },
      { category: "Backend", items: "Node.js, Express.js" },
      { category: "Database", items: "Supabase" },
      {
        category: "AI & Data Analysis",
        items: "Python, Pandas, NumPy, Scikit-learn, Google Colab",
      },
    ],
  },
  truthlens: {
    kicker: "AI Media Verification Platform",
    title: "TruthLens",
    description:
      "TruthLens is an AI-powered platform that detects manipulated or misleading digital content using media analysis. It helps users verify content authenticity and promotes digital trust with interactive reporting and downloadable PDF verification summaries.",
    liveUrl: "https://truthlense007.netlify.app",
    githubUrl: "https://github.com/rakeshmtawargeri07-svg/24hrs-hackethon.git",
    stack: [
      { category: "Frontend & Styling", items: "React 19, TypeScript, Tailwind CSS 4, Vite 8" },
      { category: "Backend", items: "Node.js, Express.js" },
      { category: "Database & ORM", items: "PostgreSQL, Supabase, Drizzle ORM" },
      { category: "Authentication", items: "Supabase Auth, Firebase" },
      { category: "AI Integration", items: "Google Gemini API (@google/genai)" },
      { category: "UI, Charts & Utilities", items: "Recharts, Motion, Lucide React, Multer, jsPDF" },
    ],
  },
  homeease: {
    kicker: "AI Home-Service Marketplace",
    title: "HomeEase",
    description:
      "HomeEase is a home-service marketplace that connects customers with nearby, verified service providers. It uses AI-powered problem diagnosis to recommend suitable services and supports service booking, real-time notifications, payments, and customer reviews—making finding and booking reliable home services simple and convenient.",
    liveUrl: "https://homease.ai.studio/",
    githubUrl: "https://github.com/rakeshmtawargeri07-svg/HomeEase-Final.git",
    stack: [
      { category: "Frontend & Routing", items: "React 19, TypeScript, Vite, Tailwind CSS 4, React Router 7" },
      { category: "Backend", items: "Node.js, Express.js" },
      { category: "Database & Realtime", items: "Supabase PostgreSQL, Supabase Auth, Supabase Realtime" },
      { category: "AI Integration", items: "Google Gemini API (@google/genai)" },
      { category: "Maps & Location", items: "Google Maps, Geolocation API, Nominatim" },
      { category: "Offline & Build", items: "LocalStorage fallback, TSX, esbuild" },
    ],
  },
  cloudtask: {
    kicker: "Cloud Task & Assignment Manager",
    title: "CloudTask",
    description:
      "CloudTask is a cloud-based application that helps students manage tasks and assignments. Built with React.js, Supabase, and Vercel, it uses GitHub Actions to automate testing, building, and deployment through a continuous CI/CD pipeline.",
    liveUrl: "https://cloud-task-ebon.vercel.app/login",
    githubUrl: "https://github.com/RahulKallappa/CloudTask.git",
    stack: [
      { category: "Frontend", items: "React.js, HTML, CSS" },
      { category: "Backend", items: "Node.js" },
      { category: "Database", items: "Supabase (PostgreSQL)" },
      { category: "Cloud & CI/CD", items: "Vercel, Git & GitHub, GitHub Actions, VS Code" },
    ],
  },
};

const BLOG_ARTICLES = {
  hackathons: {
    kicker: "Hackathons · 4 min read",
    title: "What 8–9 Hackathons Taught Me About Shipping Under Pressure",
    paragraphs: [
      "Participating in around 8 to 9 hackathons, ideathons, and expos — spanning fast 8-hour sprints and overnight 24-hour builds like Smart India Hackathon (college-level round), BTI Ideathon, and the Google Solution Challenge — completely changed how I approach software development.",
      "In a normal college assignment, you have weeks to polish details. In an 8-hour or 24-hour hackathon, time forces clarity. The first lesson is picking one core user problem and trimming everything that doesn't directly serve the live demo.",
      "Second, reliable tooling matters more than novelty. Pairing familiar web fundamentals with rapid backend services like Supabase and clean UI layouts lets a small team focus on the real differentiator — whether that's AI-assisted diagnosis in HomeEase or media verification in TruthLens.",
      "Finally, presenting at expos and ideathons taught me that good engineering also needs clear storytelling: if someone understands your product in 30 seconds, your interface is doing its job.",
    ],
  },
  "ai-products": {
    kicker: "AI & Web · 3 min read",
    title: "Integrating AI into Practical Web Apps: TruthLens & HomeEase",
    paragraphs: [
      "A common trap when building with AI APIs is stopping at a plain chat box. With both TruthLens and HomeEase, the goal was to weave AI directly into structured, trustworthy user workflows.",
      "In TruthLens, media uploads flow through Express and Multer into Gemini-powered analysis, returning structured authenticity insights visualized with Recharts and exportable as PDF reports via jsPDF.",
      "In HomeEase, AI acts as a practical first step before booking: diagnosing a household issue from the user's description, recommending the right service category, and connecting smoothly to location-aware provider discovery and Supabase Realtime updates.",
      "These builds reinforced how important backend validation, database modeling, and clean UI states are around any AI feature.",
    ],
  },
  "burnout-data": {
    kicker: "Data & Wellness · 3 min read",
    title: "Designing MindSphere for Students, Employees & Seniors",
    paragraphs: [
      "Mental wellness isn't one-size-fits-all. A third-year engineering student preparing for exams faces completely different stress patterns than a full-time employee or a senior citizen.",
      "When building MindSphere, we combined a React.js and Express/Supabase web application with Python data analysis (Pandas, NumPy, and Scikit-learn prototyped in Google Colab) to detect stress triggers and estimate burnout risk.",
      "The biggest design challenge was keeping the interface calm and encouraging rather than overwhelming — turning raw metrics into simple recovery intervals and actionable daily strategies.",
    ],
  },
};

const SKILL_NOTES = {
  JavaScript:
    "Used to build interactive web interfaces and full-stack logic across MindSphere, CloudTask, and the Spotify Clone mini project.",
  Python:
    "Applied in AI & data analysis workflows including MindSphere's burnout prediction, Grid Sense AI, and exploratory data analysis.",
  "Java (Core, OOPs)":
    "Strong grounding in Core Java and Object-Oriented Programming principles including classes, inheritance, polymorphism, abstraction, and encapsulation.",
  SQL:
    "Used for relational schema design and querying in HomeEase (DBMS Mini Project) and PostgreSQL-backed platforms.",
  HTML:
    "Core semantic structure across MindSphere, CloudTask, Spotify Clone, and this interactive portfolio.",
  CSS:
    "Custom responsive layouts, animations, and editorial styling across web projects including MindSphere, CloudTask, and Spotify Clone.",
  DBMS:
    "Applied in the HomeEase DBMS Mini Project to model home services, bookings, and customer records cleanly.",
  MongoDB:
    "NoSQL document-oriented database skills for flexible schema design, collections, and modern full-stack web backends.",
  "Web Development":
    "Focus of my current 2-week AI Web Development internship at Inamegos and multiple deployed web applications.",
  "IoT Basics":
    "Applied in the IoT Water Turbidity Sensor project to monitor and analyze real-time water quality.",
  "Cybersecurity Fundamentals":
    "Reinforced through the Cisco Networking Academy Cybersecurity Essentials certification.",
  "VS Code":
    "Primary code editor used across web development, Python experiments, and CloudTask workflows.",
  GitHub:
    "Used for version control, hackathon team collaboration, and automated CI/CD workflows with GitHub Actions.",
  Antigravity:
    "Used in my modern development workflow for building, iterating, and shipping projects quickly.",
};

document.addEventListener("DOMContentLoaded", () => {
  initProfileImageFallback();
  initInteractiveSplitHero();
  initScrollProgress();
  initScrollReveals();
  initMobileMenu();
  initProjectFilters();
  initProjectCardTilt();
  initInteractiveSkills();
  initBlogFilters();
  initModals();
  initCopyEmail();
  initContactForm();
  initScrollSpy();
});

function initProfileImageFallback() {
  const img = document.getElementById("profileImg");
  const mono = document.getElementById("profileImgMono");
  const splitLine = document.getElementById("portraitSplitLine");
  const fallback = document.getElementById("portraitFallback");
  if (!img || !fallback) return;

  const showFallback = () => {
    img.style.display = "none";
    if (mono) mono.style.display = "none";
    if (splitLine) splitLine.style.display = "none";
    fallback.classList.add("visible");
  };

  img.addEventListener("error", showFallback);
  if (img.complete && img.naturalWidth === 0) {
    showFallback();
  }
}

function initInteractiveSplitHero() {
  const hero = document.getElementById("heroSection");
  const modeBtns = document.querySelectorAll(".mode-btn");
  const leftSide = document.querySelector(".hero-side-left");
  const rightSide = document.querySelector(".hero-side-right");
  if (!hero) return;

  let lockedMode = null;

  const applyMode = (mode, splitPercent) => {
    hero.classList.remove("mode-builder", "mode-coder");
    if (mode === "builder") hero.classList.add("mode-builder");
    if (mode === "coder") hero.classList.add("mode-coder");
    hero.style.setProperty("--split", `${splitPercent}%`);

    modeBtns.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.splitMode === mode);
    });
  };

  hero.addEventListener("mousemove", (e) => {
    if (lockedMode) return;
    const rect = hero.getBoundingClientRect();
    const relX = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const relY = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));

    // Moving left highlights builder (color expands rightward); moving right highlights <coder>
    const splitPercent = Math.round(14 + (1 - relX) * 72);
    hero.style.setProperty("--split", `${splitPercent}%`);

    const tiltX = ((relX - 0.5) * 10).toFixed(2);
    const tiltY = ((0.5 - relY) * 10).toFixed(2);
    hero.style.setProperty("--tilt-x", `${tiltX}deg`);
    hero.style.setProperty("--tilt-y", `${tiltY}deg`);

    hero.classList.remove("mode-builder", "mode-coder");
    if (relX < 0.42) {
      hero.classList.add("mode-builder");
    } else if (relX > 0.58) {
      hero.classList.add("mode-coder");
    }
  });

  hero.addEventListener("mouseleave", () => {
    hero.style.setProperty("--tilt-x", "0deg");
    hero.style.setProperty("--tilt-y", "0deg");
    if (lockedMode) return;
    applyMode("balanced", 50);
  });

  const selectMode = (mode) => {
    if (mode === "balanced") {
      lockedMode = null;
      applyMode("balanced", 50);
      return;
    }
    lockedMode = mode;
    applyMode(mode, mode === "builder" ? 86 : 14);
  };

  modeBtns.forEach((btn) => {
    btn.addEventListener("click", () => selectMode(btn.dataset.splitMode));
  });

  if (leftSide) leftSide.addEventListener("click", () => selectMode("builder"));
  if (rightSide) rightSide.addEventListener("click", () => selectMode("coder"));
}

function initScrollProgress() {
  const bar = document.getElementById("scrollProgress");
  if (!bar) return;

  const update = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    bar.style.width = `${pct}%`;
  };

  window.addEventListener("scroll", update, { passive: true });
  update();
}

function initScrollReveals() {
  const autoSelectors = [
    ".section-header",
    ".about-copy-card",
    ".education-card",
    ".experience-card",
    ".project-card",
    ".mini-card",
    ".skill-group",
    ".credential-card",
    ".blog-card",
    ".editorial-post",
    ".contact-box",
  ];

  const targets = new Set(document.querySelectorAll("[data-reveal]"));
  autoSelectors.forEach((selector) => {
    document.querySelectorAll(selector).forEach((el, idx) => {
      el.setAttribute("data-reveal", "");
      el.style.transitionDelay = `${Math.min(idx % 4, 3) * 70}ms`;
      targets.add(el);
    });
  });

  if (!("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("revealed"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("revealed");
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );

  targets.forEach((el) => observer.observe(el));
}

function animateCounter(container) {
  const numEl = container.querySelector("[data-count-target]");
  if (!numEl || numEl.dataset.counted) return;
  numEl.dataset.counted = "1";

  const target = Number(numEl.dataset.countTarget);
  const suffix = numEl.dataset.countSuffix || "";
  if (Number.isNaN(target)) return;

  const start = performance.now();
  const duration = 650;

  const tick = (now) => {
    const progress = Math.min(1, (now - start) / duration);
    const val = Math.round(progress * target);
    numEl.textContent = `${val}${suffix}`;
    if (progress < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

function initProjectCardTilt() {
  const cards = document.querySelectorAll(".project-card");
  if (!cards.length || window.matchMedia("(pointer: coarse)").matches) return;

  cards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `translateY(-4px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

function initInteractiveSkills() {
  const buttons = document.querySelectorAll(".interactive-skill");
  const nameEl = document.getElementById("skillDetailName");
  const textEl = document.getElementById("skillDetailText");
  if (!buttons.length || !nameEl || !textEl) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const skill = btn.dataset.skill;
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      nameEl.textContent = skill;
      textEl.textContent = SKILL_NOTES[skill] || "";
    });
  });
}

function initBlogFilters() {
  const tabs = document.querySelectorAll("[data-blog-filter]");
  const posts = document.querySelectorAll(".editorial-post");
  if (!tabs.length || !posts.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.dataset.blogFilter;
      tabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");

      posts.forEach((post) => {
        const show = filter === "all" || post.dataset.blogCat === filter;
        post.classList.toggle("hidden-card", !show);
      });
    });
  });
}

function initMobileMenu() {
  const btn = document.getElementById("mobileMenuBtn");
  const nav = document.getElementById("mobileNav");
  if (!btn || !nav) return;

  btn.addEventListener("click", () => {
    const isOpen = !nav.hidden;
    nav.hidden = isOpen;
    btn.setAttribute("aria-expanded", String(!isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.hidden = true;
      btn.setAttribute("aria-expanded", "false");
    });
  });
}

function initProjectFilters() {
  const tabs = document.querySelectorAll(".filter-tab[data-filter]");
  const cards = document.querySelectorAll(".project-card");
  if (!tabs.length || !cards.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.dataset.filter;

      tabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");

      cards.forEach((card) => {
        const categories = (card.dataset.category || "").split(" ");
        const shouldShow = filter === "all" || categories.includes(filter);
        card.classList.toggle("hidden-card", !shouldShow);
      });
    });
  });
}

function initModals() {
  const backdrop = document.getElementById("modalBackdrop");
  const content = document.getElementById("modalContent");
  const closeBtn = document.getElementById("modalCloseBtn");
  if (!backdrop || !content || !closeBtn) return;

  const openModal = (html) => {
    content.innerHTML = html;
    backdrop.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  };

  const closeModal = () => {
    backdrop.hidden = true;
    document.body.style.overflow = "";
  };

  document.querySelectorAll("[data-open-project]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const key = btn.dataset.openProject;
      const project = PROJECT_DETAILS[key];
      if (!project) return;

      const stackHtml = project.stack
        .map(
          (item) => `
          <div class="modal-stack-box">
            <h4>${escapeHtml(item.category)}</h4>
            <p>${escapeHtml(item.items)}</p>
          </div>`
        )
        .join("");

      openModal(`
        <span class="modal-kicker">${escapeHtml(project.kicker)}</span>
        <h2 class="modal-title" id="modalTitle">${escapeHtml(project.title)}</h2>
        <p class="modal-lead">${escapeHtml(project.description)}</p>
        <div class="modal-stack-grid">${stackHtml}</div>
        <div class="modal-actions">
          <a href="${escapeAttr(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Open Live App ↗</a>
          <a href="${escapeAttr(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">View GitHub Repo ↗</a>
        </div>
      `);
    });
  });

  document.querySelectorAll("[data-open-article]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      const key = el.dataset.openArticle;
      const article = BLOG_ARTICLES[key];
      if (!article) return;

      const bodyHtml = article.paragraphs
        .map((p) => `<p>${escapeHtml(p)}</p>`)
        .join("");
      const storageKey = `portfolio_applaud_${key}`;
      const savedCount = Number(localStorage.getItem(storageKey) || "12");

      openModal(`
        <span class="modal-kicker">${escapeHtml(article.kicker)}</span>
        <h2 class="modal-title" id="modalTitle">${escapeHtml(article.title)}</h2>
        <div class="article-prose">${bodyHtml}</div>
        <div class="modal-applaud-row">
          <span style="font-size:0.84rem;color:var(--text-muted);">Enjoyed this note?</span>
          <button type="button" class="applaud-btn" id="applaudBtn">👏 <span id="applaudCount">${savedCount}</span></button>
        </div>
      `);

      const applaudBtn = document.getElementById("applaudBtn");
      const countEl = document.getElementById("applaudCount");
      if (applaudBtn && countEl) {
        applaudBtn.addEventListener("click", () => {
          const next = Number(countEl.textContent) + 1;
          countEl.textContent = String(next);
          localStorage.setItem(storageKey, String(next));
          applaudBtn.classList.add("applauded");
        });
      }
    });
  });

  closeBtn.addEventListener("click", closeModal);
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !backdrop.hidden) closeModal();
  });
}

async function copyTextSafe(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  document.body.removeChild(ta);
  return ok;
}

function initCopyEmail() {
  const btn = document.getElementById("copyEmailBtn");
  if (!btn) return;

  btn.addEventListener("click", async () => {
    const email = "reddychikkanalli@gmail.com";
    const ok = await copyTextSafe(email);
    showToast(ok ? "Email copied to clipboard" : "Email: " + email);
  });
}

function initContactForm() {
  const form = document.getElementById("contactForm");
  const statusEl = document.getElementById("contactStatus");
  const submitBtn = document.getElementById("contactSubmitBtn");
  if (!form || !statusEl || !submitBtn) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("senderName").value.trim();
    const email = document.getElementById("senderEmail").value.trim();
    const message = document.getElementById("senderMessage").value.trim();

    const recipient = "reddychikkanalli@gmail.com";
    const subjectText = `Portfolio Inquiry from ${name}`;
    const bodyText = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(recipient)}&su=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText)}`;
    const mailtoUrl = `mailto:${recipient}?subject=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText)}`;

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";
    statusEl.hidden = true;
    statusEl.className = "contact-status";

    let delivered = false;
    let needsActivation = false;

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${recipient}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: subjectText,
          _template: "table",
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && (data.success === true || data.success === "true")) {
        delivered = true;
      } else if (
        typeof data.message === "string" &&
        data.message.toLowerCase().includes("activat")
      ) {
        needsActivation = true;
      }
    } catch {
      delivered = false;
    }

    submitBtn.disabled = false;
    submitBtn.textContent = "Send Message";

    if (delivered) {
      statusEl.classList.add("is-success");
      statusEl.innerHTML = `
        <strong>Message sent!</strong>
        <p>Your note has been delivered directly to <code>${recipient}</code>.</p>
      `;
      statusEl.hidden = false;
      form.reset();
      showToast("Message sent successfully!");
      return;
    }

    const noteText = needsActivation
      ? `One-time FormSubmit activation is pending for ${recipient}. Meanwhile, send instantly using Gmail Web, your mail app, or copy the message below:`
      : `Direct browser delivery isn't available here—send immediately via Gmail Web, your mail app, or copy your formatted message:`;

    statusEl.classList.add("is-fallback");
    statusEl.innerHTML = `
      <strong>Ready to send</strong>
      <p>${escapeHtml(noteText)}</p>
      <div class="contact-status-actions">
        <a href="${escapeAttr(gmailUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Open in Gmail ↗</a>
        <a href="${escapeAttr(mailtoUrl)}" class="btn btn-secondary btn-sm">Open Mail App</a>
        <button type="button" class="btn btn-secondary btn-sm" id="copyFormMsgBtn">Copy Message</button>
      </div>
    `;
    statusEl.hidden = false;

    const copyMsgBtn = document.getElementById("copyFormMsgBtn");
    if (copyMsgBtn) {
      copyMsgBtn.addEventListener("click", async () => {
        const formatted = `To: ${recipient}\nSubject: ${subjectText}\n\n${bodyText}`;
        const ok = await copyTextSafe(formatted);
        showToast(ok ? "Formatted message copied!" : "Copy failed — select manually");
      });
    }

    showToast("Ready to send via Gmail or Mail App");
  });
}

function initScrollSpy() {
  const links = document.querySelectorAll(".main-nav .nav-link[href^='#']");
  const sections = [...links]
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if (!sections.length) return;

  const updateActive = () => {
    const scrollPos = window.scrollY + 140;
    let currentId = "";

    sections.forEach((sec) => {
      if (sec.offsetTop <= scrollPos) {
        currentId = sec.id;
      }
    });

    links.forEach((link) => {
      const targetId = link.getAttribute("href").slice(1);
      link.classList.toggle("active", targetId === currentId);
    });
  };

  window.addEventListener("scroll", updateActive, { passive: true });
  updateActive();
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2400);
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function escapeAttr(str) {
  return escapeHtml(str);
}
