const viewRoot = document.getElementById("view-root");
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear().toString();
}

const LEVEL_COLORS = {
  Beginner: "#22c55e",
  "Beginner Friendly": "#22c55e",
  Intermediate: "#eab308",
  Advanced: "#f97316",
};

const COURSES = [
  {
    id: "fullstack-js",
    title: "Full-Stack JavaScript Developer",
    // image: "assets/course-dev.svg",
    image: "assets/full.jpeg",
    category: "Development",
    level: "Intermediate",
    lessons: 120,
    hours: 45,
    projects: 6,
    students: "4.2k",
    rating: 4.8,
    price: 79,
    instructor: "Alex Carter",
    shortDescription:
      "Master React, Node.js, APIs, and databases to ship production apps.",
    learningPaths: ["React", "Node.js", "REST APIs", "PostgreSQL", "Auth"],
    outcomes: [
      "Ship a complete production-ready web app.",
      "Design and document RESTful APIs.",
      "Implement authentication, authorization, and sessions.",
      "Model relational data and write efficient queries.",
    ],
  },
  {
    id: "python-data",
    title: "Python for Data & AI",
    // image: "assets/course-data.svg",
    image: "assets/python.jpeg",
    category: "Data",
    level: "Beginner Friendly",
    lessons: 95,
    hours: 36,
    projects: 5,
    students: "3.6k",
    rating: 4.7,
    price: 69,
    instructor: "Dr. Mia Alvarez",
    shortDescription:
      "From zero to building data pipelines, dashboards, and ML models.",
    learningPaths: [
      "Python essentials",
      "Pandas & data cleaning",
      "Visualization",
      "Machine learning basics",
    ],
    outcomes: [
      "Write clean, idiomatic Python.",
      "Analyze datasets and communicate insights.",
      "Train and evaluate basic ML models.",
      "Build end‑to‑end analytics mini‑projects.",
    ],
  },
  {
    id: "ui-ux",
    title: "Product Design & UI/UX",
    // image: "assets/course-design.svg",
    image: "assets/ux.jpeg",
    category: "Design",
    level: "Beginner",
    lessons: 80,
    hours: 30,
    projects: 4,
    students: "2.8k",
    rating: 4.9,
    price: 59,
    instructor: "Jordan Lee",
    shortDescription:
      "Design delightful digital products with systems thinking and craft.",
    learningPaths: [
      "Design fundamentals",
      "Design systems",
      "Prototyping",
      "User research",
    ],
    outcomes: [
      "Map user journeys and flows.",
      "Design Figma prototypes.",
      "Ship accessible, responsive interfaces.",
      "Collaborate confidently with engineers.",
    ],
  },
  {
    id: "cloud-devops",
    title: "Cloud & DevOps Foundations",
    // image: "assets/course-cloud.svg",
    image: "assets/cloud.jpeg",
    category: "Cloud",
    level: "Advanced",
    lessons: 110,
    hours: 40,
    projects: 5,
    students: "1.9k",
    rating: 4.6,
    price: 89,
    instructor: "Priya Sharma",
    shortDescription:
      "Build, ship, and monitor modern apps on the cloud with confidence.",
    learningPaths: ["Docker", "CI/CD", "Kubernetes basics", "Monitoring"],
    outcomes: [
      "Containerize applications and services.",
      "Automate deployments with CI/CD.",
      "Deploy apps to managed Kubernetes.",
      "Instrument apps with logs and metrics.",
    ],
  },
];

let currentRoute = "home";
let currentCourseId = null;
let currentCategory = "All";
let currentSearch = "";

function setActiveNav(route) {
  document.querySelectorAll(".lh-nav-link").forEach((btn) => {
    if (btn.dataset.route === route) {
      btn.classList.add("is-active");
    } else {
      btn.classList.remove("is-active");
    }
  });
}

function navigate(route, options = {}) {
  currentRoute = route;
  currentCourseId = options.courseId ?? currentCourseId;
  setActiveNav(route === "course-detail" ? "courses" : route);

  switch (route) {
    case "home":
      renderHome();
      break;
    case "courses":
      renderCourses();
      break;
    case "course-detail":
      renderCourseDetail(currentCourseId);
      break;
    case "login":
      renderAuth("login");
      break;
    case "register":
      renderAuth("register");
      break;
    case "dashboard":
      renderDashboard();
      break;
    default:
      renderHome();
  }
}

function renderHome() {
  viewRoot.innerHTML = `
    <section class="lh-hero">
      <div class="lh-hero-copy">
        <div class="lh-hero-copy-eyebrow">
          <span class="lh-pill-dot"></span>
          <span class="lh-pill-text">
            New • <span class="lh-pill-highlight">Career‑ready learning paths</span> just dropped
          </span>
        </div>
        <h1 class="lh-hero-title">
          Master new skills. 
          <span class="lh-hero-gradient">Transform your career.</span>
        </h1>
        <p class="lh-hero-subtitle">
          Learn with structured paths, real‑world projects, and mentor‑quality explanations.
          Build a portfolio that actually gets callbacks.
        </p>
        <div class="lh-hero-ctas">
          <button class="lh-btn lh-btn-primary" id="cta-browse">
            Browse courses
          </button>
          <button class="lh-btn lh-btn-ghost" id="cta-dashboard">
            Go to dashboard
          </button>
        </div>
        <div class="lh-hero-meta">
          <div class="lh-hero-metric">
            10k+
            <span>Learners advancing their careers</span>
          </div>
          <div class="lh-hero-metric">
            Project‑first
            <span>Every path ships something real</span>
          </div>
          <div class="lh-hero-metric">
            Lifetime access
            <span>Learn on your own schedule</span>
          </div>
        </div>
      </div>
      <div class="lh-hero-visual">
        <div class="lh-orbit">
          <div class="lh-orbit-tag">Learning activity • Live</div>
          <div class="lh-orbit-title">Your week at a glance</div>
          <div class="lh-orbit-grid">
            <div class="lh-orbit-card">
              <span class="lh-orbit-label">This week&apos;s focus</span>
              <span class="lh-orbit-value">React & API design</span>
              <span class="lh-orbit-pill">
                <span class="lh-orbit-pill-dot"></span>
                3 active sprints
              </span>
            </div>
            <div class="lh-orbit-card">
              <span class="lh-orbit-label">Time invested</span>
              <span class="lh-orbit-value">5h 24m</span>
              <span class="lh-orbit-pill">
                <span class="lh-orbit-pill-dot"></span>
                +42% vs last week
              </span>
            </div>
            <div class="lh-orbit-card">
              <span class="lh-orbit-label">Streak</span>
              <span class="lh-orbit-value">7 days</span>
            </div>
            <div class="lh-orbit-card">
              <span class="lh-orbit-label">Next milestone</span>
              <span class="lh-orbit-value">API‑backed dashboard</span>
            </div>
          </div>
          <div class="lh-orbit-floater"></div>
        </div>
      </div>
    </section>
    <section class="lh-section">
      <div class="lh-section-header">
        <div>
          <h2 class="lh-section-title">Featured paths</h2>
          <p class="lh-section-subtitle">
            Curated sequences designed to take you from where you are to where you want to be.
          </p>
        </div>
        <div class="lh-section-actions">
          <button class="lh-btn lh-btn-ghost" id="home-all-courses">
            View all courses
          </button>
        </div>
      </div>
      <div class="lh-card-grid">
        ${COURSES.slice(0, 3)
          .map((course) => renderCourseCard(course))
          .join("")}
      </div>
    </section>
  `;

  document.getElementById("cta-browse")?.addEventListener("click", () => {
    navigate("courses");
  });
  document.getElementById("cta-dashboard")?.addEventListener("click", () => {
    navigate("dashboard");
  });
  document
    .getElementById("home-all-courses")
    ?.addEventListener("click", () => navigate("courses"));

  attachCourseCardHandlers();
}

function renderCourseCard(course) {
  const levelColor = LEVEL_COLORS[course.level] ?? "#22c55e";
  return `
    <article class="lh-course-card" data-course-id="${course.id}">
      <div class="lh-course-image-wrap">
        <img class="lh-course-image" src="${course.image}" alt="${course.title}" loading="lazy" />
      </div>
      <div class="lh-course-level">
        <span class="lh-course-level-dot" style="background:${levelColor}"></span>
        ${course.level} • ${course.category}
      </div>
      <h3 class="lh-course-title">${course.title}</h3>
      <p class="lh-section-subtitle">${course.shortDescription}</p>
      <div class="lh-course-meta">
        <span>${course.lessons} lessons • ${course.hours}h</span>
        <span>${course.projects} projects</span>
        <span>${course.students} learners</span>
        <span>★ ${course.rating}</span>
      </div>
      <div class="lh-course-footer">
        <span class="lh-course-price">$${course.price}</span>
        <span>By ${course.instructor}</span>
      </div>
    </article>
  `;
}

function attachCourseCardHandlers() {
  document.querySelectorAll(".lh-course-card").forEach((card) => {
    card.addEventListener("click", () => {
      const id = card.getAttribute("data-course-id");
      if (id) {
        navigate("course-detail", { courseId: id });
      }
    });
  });
}

function renderCourses() {
  const categories = ["All", ...new Set(COURSES.map((c) => c.category))];

  const filtered = COURSES.filter((course) => {
    const matchCategory =
      currentCategory === "All" || course.category === currentCategory;
    const matchSearch =
      !currentSearch ||
      course.title.toLowerCase().includes(currentSearch.toLowerCase()) ||
      course.shortDescription
        .toLowerCase()
        .includes(currentSearch.toLowerCase());
    return matchCategory && matchSearch;
  });

  viewRoot.innerHTML = `
    <section class="lh-section">
      <div class="lh-section-header">
        <div>
          <h2 class="lh-section-title">All courses</h2>
          <p class="lh-section-subtitle">
            Explore structured paths across development, data, design, and cloud.
          </p>
        </div>
        <div class="lh-section-actions">
          <input
            id="course-search"
            class="lh-search-input"
            type="search"
            placeholder="Search by title or topic"
            value="${currentSearch}"
          />
        </div>
      </div>
      <div class="lh-chip-group" id="category-chips">
        ${categories
          .map(
            (cat) => `
          <button class="lh-chip ${
            currentCategory === cat ? "is-active" : ""
          }" data-category="${cat}">
            <span class="lh-chip-dot"></span>
            ${cat}
          </button>
        `,
          )
          .join("")}
      </div>
      <div class="lh-section" style="margin-top:1.1rem">
        <div class="lh-card-grid">
          ${
            filtered.length === 0
              ? `<div class="lh-empty-state">
                   No courses match that yet. Try a different search or category.
                 </div>`
              : filtered.map((course) => renderCourseCard(course)).join("")
          }
        </div>
      </div>
    </section>
  `;

  document
    .getElementById("course-search")
    ?.addEventListener("input", (event) => {
      const target = event.target;
      if (target) {
        currentSearch = target.value;
        renderCourses();
      }
    });

  document.querySelectorAll("#category-chips .lh-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const cat = chip.getAttribute("data-category");
      currentCategory = cat ?? "All";
      renderCourses();
    });
  });

  attachCourseCardHandlers();
}

function renderCourseDetail(courseId) {
  const course = COURSES.find((c) => c.id === courseId) ?? COURSES[0];
  if (!course) {
    renderCourses();
    return;
  }

  viewRoot.innerHTML = `
    <section class="lh-section">
      <button class="lh-btn lh-btn-ghost" id="back-to-courses">
        ← Back to all courses
      </button>
      <div class="lh-detail-layout">
        <div class="lh-detail-main">
          <h1 class="lh-detail-title">${course.title}</h1>
          <p class="lh-detail-subtitle">${course.shortDescription}</p>
          <div class="lh-course-meta">
            <span>${course.category}</span>
            <span>${course.level}</span>
            <span>${course.lessons} lessons</span>
            <span>${course.hours}h of content</span>
            <span>${course.projects} hands‑on projects</span>
          </div>
          <h3 class="lh-detail-section-title">What you&apos;ll build</h3>
          <ul class="lh-detail-list">
            ${course.outcomes
              .map((item) => `<li>• ${item}</li>`)
              .join("")}
          </ul>
          <h3 class="lh-detail-section-title">Included learning paths</h3>
          <div class="lh-chip-group" style="margin-top:0.35rem">
            ${course.learningPaths
              .map(
                (path) => `
              <span class="lh-badge-pill">${path}</span>
            `,
              )
              .join("")}
          </div>
        </div>
        <aside class="lh-detail-side">
          <div class="lh-detail-side-price">$${course.price}</div>
          <div class="lh-detail-tagline">
            One‑time payment. Lifetime access. No subscription.
          </div>
          <button class="lh-btn lh-btn-primary" id="enroll-now">
            Enroll now
          </button>
          <div class="lh-detail-meta">
            <div>
              <span class="lh-detail-meta-label">Instructor</span>
              <span class="lh-detail-meta-value">${course.instructor}</span>
            </div>
            <div>
              <span class="lh-detail-meta-label">Students</span>
              <span class="lh-detail-meta-value">${course.students}+ enrolled</span>
            </div>
            <div>
              <span class="lh-detail-meta-label">Rating</span>
              <span class="lh-detail-meta-value">★ ${course.rating} / 5.0</span>
            </div>
            <div>
              <span class="lh-detail-meta-label">Projects</span>
              <span class="lh-detail-meta-value">${course.projects} included</span>
            </div>
          </div>
          <div class="lh-empty-state">
            Enroll to unlock modules, assignments, and completion certificates.
            Hook this action up to your real checkout and enrollment logic.
          </div>
        </aside>
      </div>
    </section>
  `;

  document
    .getElementById("back-to-courses")
    ?.addEventListener("click", () => navigate("courses"));
  document.getElementById("enroll-now")?.addEventListener("click", () => {
    alert(
      "This is a demo. Connect this button to your payment / enrollment flow.",
    );
  });
}

function renderAuth(mode) {
  const isLogin = mode === "login";
  viewRoot.innerHTML = `
    <section class="lh-auth-shell">
      <div class="lh-auth-card">
        <h1 class="lh-auth-title">
          ${isLogin ? "Welcome back" : "Create your account"}
        </h1>
        <p class="lh-auth-subtitle">
          ${isLogin ? "Sign in to access your courses and progress." : "Join LearnHub to unlock career‑ready learning paths."}
        </p>
        <form id="auth-form">
          <div class="lh-form-group">
            <label class="lh-label" for="email">Email</label>
            <input id="email" class="lh-input" type="email" placeholder="you@example.com" required />
          </div>
          <div class="lh-form-group">
            <label class="lh-label" for="password">Password</label>
            <input id="password" class="lh-input" type="password" placeholder="••••••••" required />
            <p class="lh-field-help">
              ${isLogin ? "Use any value for this demo. Replace with real auth later." : "At least 8 characters. In a real app, validate this on the server."}
            </p>
          </div>
          ${
            isLogin
              ? ""
              : `
            <div class="lh-form-group">
              <label class="lh-label" for="name">Full name</label>
              <input id="name" class="lh-input" type="text" placeholder="Jane Doe" />
            </div>
          `
          }
          <button class="lh-btn lh-btn-primary" type="submit">
            ${isLogin ? "Log in" : "Sign up"}
          </button>
        </form>
        <div class="lh-auth-footer">
          ${
            isLogin
              ? `New here? <button type="button" id="go-register">Create an account</button>`
              : `Already have an account? <button type="button" id="go-login">Sign in</button>`
          }
        </div>
      </div>
    </section>
  `;

  document.getElementById("auth-form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    alert(
      "This is a UI‑only demo. Wire this form up to your real authentication backend.",
    );
  });

  document.getElementById("go-register")?.addEventListener("click", () => {
    navigate("register");
  });
  document.getElementById("go-login")?.addEventListener("click", () => {
    navigate("login");
  });
}

function renderDashboard() {
  viewRoot.innerHTML = `
    <section class="lh-section">
      <div class="lh-section-header">
        <div>
          <h2 class="lh-section-title">Your dashboard</h2>
          <p class="lh-section-subtitle">
            Track progress, resume where you left off, and see what&apos;s next.
          </p>
        </div>
        <div class="lh-section-actions">
          <button class="lh-btn lh-btn-ghost" id="dashboard-browse">
            Browse courses
          </button>
        </div>
      </div>
      <div class="lh-dashboard-grid">
        <div class="lh-stat-card">
          <span class="lh-stat-label">Time spent this week</span>
          <span class="lh-stat-value">0h</span>
          <span class="lh-stat-trend">Sign in and enroll to start tracking.</span>
        </div>
        <div class="lh-stat-card">
          <span class="lh-stat-label">Active streak</span>
          <span class="lh-stat-value">0 days</span>
          <span class="lh-stat-trend">Show up tomorrow and start a streak.</span>
        </div>
      </div>
      <div class="lh-section" style="margin-top:1.4rem">
        <h3 class="lh-detail-section-title">In‑progress courses</h3>
        <div class="lh-empty-state">
          You haven&apos;t enrolled in any courses yet. Connect this area to your
          real enrollment data to surface active and recommended courses.
        </div>
      </div>
    </section>
  `;

  document
    .getElementById("dashboard-browse")
    ?.addEventListener("click", () => navigate("courses"));
}

document.querySelectorAll("[data-route]").forEach((element) => {
  element.addEventListener("click", () => {
    const route = element.getAttribute("data-route");
    if (route) {
      navigate(route);
    }
  });
});

navigate("home");

