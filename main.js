/* =========================================================
   CONTENU DU PORTFOLIO — modifiez uniquement cette section
   ========================================================= */
const PROJECTS = [
  {
    title: "EduPlatform — plateforme éducative intelligente",
    cat: "IA & Big Data",
    meta: "Projet personnel · Master IA & Big Data",
    art: "edu",
    link: "https://github.com/mRmohammedammari/EduPlatform",
    desc: "Plateforme d'apprentissage en ligne propulsée par le Big Data et l'IA : parcours de cours, tests QCM, chatbot pédagogique et recommandations personnalisées.",
    points: ["API ASP.NET Core 8, JWT, Swagger", "Interface Blazor Server (.NET 8)", "Kafka, Cassandra, Redis, ML.NET, OpenAI", "Docker, CI et monitoring"],
    tags: ["ASP.NET Core 8", "Blazor", "Kafka", "Cassandra", "Redis", "ML.NET"]
  },
  {
    title: "Site web d'assurance en Espagne",
    cat: "Web",
    meta: "WordPress · Assurance santé",
    art: "wordpress",
    desc: "Site vitrine WordPress pour un agent d'assurance en Espagne : offres par profil (étudiant, résident), tarifs mensuels, garanties et contact rapide, en espagnol.",
    points: ["Pages de tarifs et de garanties", "Parcours de souscription clair", "Site multilingue, adapté mobile"],
    tags: ["WordPress", "HTML", "CSS", "PHP", "SEO"]
  },
  {
    title: "Ajini — application mobile pour les artisans",
    cat: "Mobile",
    meta: "Projet de fin d'études · Flutter",
    art: "mobile",
    link: "https://github.com/mRmohammedammari/Mobile",
    desc: "Application mobile multiplateforme mettant en relation les artisans et leurs clients, développée avec Flutter et complétée par un back-end en JavaScript.",
    points: ["Application Flutter / Dart", "Android, iOS et web depuis un seul code", "Back-end JavaScript (Node.js)"],
    tags: ["Flutter", "Dart", "JavaScript", "Node.js"]
  },
  {
    title: "Refonte de modules Quadra Paie",
    cat: "Paie",
    meta: "Matys-CEGID · 2025 – présent",
    art: "payroll",
    desc: "Modernisation progressive de modules du logiciel de paie vers des standards .NET récents, en conservant la fiabilité des calculs métier.",
    points: ["Migration vers C# / .NET Core", "Procédures stockées SQL Server optimisées", "Intégration via ADO.NET"],
    tags: ["C#", ".NET Core", "VB.NET", "SQL Server"]
  },
  {
    title: "Gestion clients & contrats d'assurance",
    cat: "Assurance",
    meta: "Wafa Assurance · 2013 – 2021",
    art: "insurance",
    desc: "Outils internes de gestion des clients et des contrats utilisés au quotidien par les équipes, avec maintenance évolutive et support niveau 2/3.",
    points: ["Applications ASP.NET multicouches", "Maintenance du parc applicatif interne", "Support technique N2 / N3"],
    tags: ["ASP.NET", "C#", "VB.NET", "VB6"]
  },
  {
    title: "Application web Full Stack",
    cat: "Web",
    meta: "Freelance · 2020 – 2024",
    art: "web",
    desc: "Applications web sur mesure avec une API ASP.NET côté serveur et une interface Angular 17 moderne et réactive côté client.",
    points: ["API RESTful en C# / ASP.NET", "Front Angular 17 + TypeScript", "Base SQL Server, Entity Framework"],
    tags: ["Angular 17", "TypeScript", "Web API", "EF"]
  },
  {
    title: "Supervision & tableaux de bord",
    cat: "Infra",
    meta: "Eurafric-Informatique · 2021 – 2025",
    art: "monitoring",
    desc: "Supervision des infrastructures et applications de production : suivi des alertes, indicateurs de disponibilité et rapports pour les clients.",
    points: ["Centreon, Grafana, Xymon, Vigilo", "Suivi des alertes en production", "Rapports de disponibilité"],
    tags: ["Centreon", "Grafana", "Xymon", "Vigilo"]
  },
  {
    title: "Migration de code legacy",
    cat: "Desktop",
    meta: "Freelance · 2020 – 2024",
    art: "migration",
    desc: "Reprise d'applications Windows Forms existantes : correction de bugs, maintenance évolutive et migration vers des versions récentes du framework .NET.",
    points: ["Interfaces Windows Forms", "De .NET Framework 3.5 vers 4.8", "Intégration SQL Server"],
    tags: ["Windows Forms", "VB.NET", "C#", "Legacy"]
  }
];

const EXPERIENCE = [
  { role: "Ingénieur Étude & Développement .NET", co: "Matys-CEGID (équipe Paie)", date: "07/2025 – Présent", place: "Rabat, Maroc",
    items: ["Développement d'applications et de services métier en C#, .NET Core et VB.NET.", "Refonte progressive de modules de Quadra Paie vers des standards .NET modernes.", "Modélisation SQL Server, procédures stockées et intégration via ADO.NET."] },
  { role: "Technicien en Supervision Systèmes", co: "Eurafric-Informatique", date: "06/2021 – 07/2025", place: "Casablanca, Maroc",
    items: ["Supervision des infrastructures avec Centreon, Grafana, Xymon et Vigilo.", "Suivi des alertes de production, maintenance et rapports de disponibilité.", "Projets web avec Angular et TypeScript."] },
  { role: "Développeur .NET Freelance", co: "Indépendant", date: "2020 – 2024", place: "Casablanca, Maroc",
    items: ["Applications web full stack (ASP.NET / C# + Angular 17) et desktop.", "Solutions de gestion sur mesure en C# et VB.NET (Framework 3.5 à 4.8, Entity Framework).", "Migration de code legacy vers le framework .NET."] },
  { role: "Développeur .NET", co: "Wafa Assurance", date: "03/2013 – 05/2021", place: "Oujda, Maroc",
    items: ["Outils de gestion clients/contrats en ASP.NET et .NET Framework 3.5 à 4.8.", "Support technique de niveau 2/3 et maintenance du parc applicatif."] }
];

const SKILLS = {
  "Back-end": ["C#", "ASP.NET", "Web API / REST", ".NET Core / .NET 8", "VB.NET", ".NET Framework 3.5–4.8", "Entity Framework", "ADO.NET", "LINQ", "Java / Spring Boot", "Python", "Node.js"],
  "Front-end": ["Angular", "Blazor", "TypeScript", "JavaScript", "HTML / CSS", "Windows Forms", "WPF", "WordPress"],
  "Mobile": ["Flutter", "Dart"],
  "Bases de données": ["SQL Server", "T-SQL", "Procédures stockées", "Cassandra", "Redis", "Modélisation", "Optimisation de requêtes"],
  "Big Data & IA": ["Kafka", "ML.NET", "OpenAI API", "Python (data & IA)"],
  "Outils & méthodes": ["Visual Studio", "Git / GitHub", "CI/CD", "Docker", "Agile / Scrum", "Architecture N-Tier"],
  "Supervision": ["Centreon", "Grafana", "Xymon", "Vigilo"]
};

const EDU = [
  ["Master Européen — Intelligence Artificielle & Big Data", "FEDE – MIAGE Casablanca · 2024 – 2026 (en cours)"],
  ["Bachelor Européen — Développement & Bases de Données", "FEDE – MIAGE Casablanca · 2022 – 2023"],
  ["Technicien Spécialisé en Développement Informatique", "ISTA Lazaret, Oujda · 2010 – 2012"],
  ["Baccalauréat — Sciences de la Vie et de la Terre", "Oujda · 2010"]
];

/* =========================================================
   ILLUSTRATIONS SVG (générées, aux couleurs du thème)
   ========================================================= */
const C = { a: "#7c5cff", b: "#22d3ee" };
const svg = (id, body) => `<svg viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
  <defs><linearGradient id="g${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.a}"/><stop offset="1" stop-color="${C.b}"/></linearGradient></defs>
  <rect width="400" height="250" fill="var(--ill1)"/>
  <circle cx="350" cy="30" r="90" fill="url(#g${id})" opacity=".12"/><circle cx="30" cy="240" r="80" fill="url(#g${id})" opacity=".1"/>
  ${body}</svg>`;
const win = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="var(--card)" stroke="var(--line)" stroke-width="1.5"/>
  <circle cx="${x + 16}" cy="${y + 15}" r="4" fill="#ff6b6b"/><circle cx="${x + 30}" cy="${y + 15}" r="4" fill="#fbbf24"/><circle cx="${x + 44}" cy="${y + 15}" r="4" fill="#34d399"/>`;

const ART = {
  edu: () => svg("e", `${win(30, 28, 340, 196)}
    ${[0, 1, 2].map(i => `<rect x="${44 + i * 100}" y="58" width="90" height="62" rx="8" fill="${i === 0 ? "url(#ge)" : "var(--ill2)"}" opacity="${i === 0 ? .9 : 1}"/>
      <rect x="${52 + i * 100}" y="102" width="${56 - i * 8}" height="6" rx="3" fill="${i === 0 ? "#fff" : "var(--ill3)"}"/>`).join("")}
    <path d="M70 80 l16 -9 l16 9 l-16 9z M78 86 v10 c0 6 16 6 16 0 v-10" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>
    <rect x="44" y="134" width="190" height="78" rx="8" fill="var(--ill2)" opacity=".7"/>
    ${[0, 1, 2, 3, 4].map(i => `<rect x="${58 + i * 34}" y="${196 - [30, 48, 36, 56, 44][i]}" width="20" height="${[30, 48, 36, 56, 44][i]}" rx="4" fill="url(#ge)"/>`).join("")}
    <rect x="246" y="134" width="110" height="78" rx="8" fill="var(--ill2)" opacity=".7"/>
    <rect x="256" y="144" width="70" height="16" rx="8" fill="url(#ge)"/><rect x="286" y="166" width="60" height="16" rx="8" fill="var(--ill3)"/><rect x="256" y="188" width="52" height="16" rx="8" fill="url(#ge)" opacity=".7"/>`),

  wordpress: () => svg("wp", `${win(30, 28, 340, 196)}
    <rect x="30" y="50" width="340" height="22" fill="var(--ill2)"/><rect x="44" y="57" width="40" height="8" rx="3" fill="url(#gwp)"/>
    ${[0, 1, 2].map(i => `<rect x="${200 + i * 50}" y="58" width="36" height="6" rx="3" fill="var(--ill3)"/>`).join("")}
    ${[0, 1].map(i => `<rect x="${58 + i * 156}" y="86" width="132" height="124" rx="10" fill="var(--card)" stroke="var(--line)" stroke-width="1.5"/>
      <rect x="${58 + i * 156}" y="86" width="132" height="34" rx="10" fill="url(#gwp)" opacity=".9"/>
      <text x="${124 + i * 156}" y="108" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">${["38 €","46 €"][i]}</text>
      ${[0, 1, 2].map(j => `<path d="M${72 + i * 156} ${138 + j * 16} l4 4 l8 -8" fill="none" stroke="${C.b}" stroke-width="2.5" stroke-linecap="round"/><rect x="${92 + i * 156}" y="${134 + j * 16}" width="${72 - j * 8}" height="6" rx="3" fill="var(--ill3)"/>`).join("")}
      <rect x="${78 + i * 156}" y="188" width="92" height="14" rx="7" fill="url(#gwp)"/>`).join("")}`),

  mobile: () => svg("mo", `
    <rect x="140" y="14" width="120" height="222" rx="22" fill="var(--card)" stroke="url(#gmo)" stroke-width="3"/>
    <rect x="186" y="22" width="28" height="6" rx="3" fill="var(--ill3)"/>
    <rect x="152" y="40" width="96" height="36" rx="8" fill="url(#gmo)" opacity=".9"/>
    ${[0, 1, 2].map(i => `<rect x="152" y="${88 + i * 42}" width="96" height="34" rx="8" fill="var(--ill2)"/><circle cx="170" cy="${105 + i * 42}" r="9" fill="url(#gmo)" opacity="${1 - i * .2}"/><rect x="186" y="${98 + i * 42}" width="52" height="6" rx="3" fill="var(--ill3)"/><rect x="186" y="${109 + i * 42}" width="36" height="5" rx="2.5" fill="var(--ill3)" opacity=".6"/>`).join("")}
    <rect x="152" y="214" width="96" height="12" rx="6" fill="var(--ill2)"/>
    <rect x="52" y="70" width="70" height="46" rx="10" fill="var(--card)" stroke="var(--line)" stroke-width="1.5"/><text x="87" y="99" text-anchor="middle" font-size="12" font-weight="700" fill="${C.b}" font-family="monospace">Dart</text>
    <rect x="278" y="130" width="76" height="46" rx="10" fill="var(--card)" stroke="var(--line)" stroke-width="1.5"/><text x="316" y="159" text-anchor="middle" font-size="12" font-weight="700" fill="${C.a}" font-family="monospace">Flutter</text>`),

  payroll: () => svg("p", `${win(40, 30, 320, 190)}
    <rect x="58" y="62" width="284" height="20" rx="5" fill="url(#gp)" opacity=".9"/>
    ${[0, 1, 2, 3].map(i => `<rect x="58" y="${92 + i * 24}" width="284" height="18" rx="4" fill="var(--ill2)" opacity="${i % 2 ? .5 : .9}"/>
      <rect x="66" y="${97 + i * 24}" width="${60 + i * 12}" height="8" rx="3" fill="var(--ill3)"/>
      <rect x="290" y="${97 + i * 24}" width="44" height="8" rx="3" fill="url(#gp)"/>`).join("")}
    <circle cx="326" cy="196" r="14" fill="url(#gp)"/><text x="326" y="201" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">€</text>`),

  insurance: () => svg("i", `
    <path d="M200 30 L290 62 V120 C290 168 252 200 200 222 C148 200 110 168 110 120 V62 Z" fill="var(--card)" stroke="url(#gi)" stroke-width="4"/>
    <path d="M200 52 L270 76 V120 C270 156 242 182 200 200 C158 182 130 156 130 120 V76 Z" fill="url(#gi)" opacity=".15"/>
    <path d="M168 120 l24 24 l42 -50" fill="none" stroke="url(#gi)" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="30" y="70" width="64" height="84" rx="8" fill="var(--card)" stroke="var(--line)" stroke-width="1.5" transform="rotate(-8 62 112)"/>
    ${[0, 1, 2, 3].map(i => `<rect x="${40}" y="${86 + i * 16}" width="${44 - i * 5}" height="6" rx="3" fill="var(--ill3)" transform="rotate(-8 62 112)"/>`).join("")}
    <rect x="306" y="96" width="64" height="84" rx="8" fill="var(--card)" stroke="var(--line)" stroke-width="1.5" transform="rotate(8 338 138)"/>
    ${[0, 1, 2, 3].map(i => `<rect x="316" y="${112 + i * 16}" width="${44 - i * 6}" height="6" rx="3" fill="var(--ill3)" transform="rotate(8 338 138)"/>`).join("")}`),

  web: () => svg("w", `${win(30, 28, 340, 196)}
    <rect x="30" y="52" width="76" height="172" fill="var(--ill2)" opacity=".6"/>
    ${[0, 1, 2, 3].map(i => `<rect x="42" y="${68 + i * 22}" width="52" height="10" rx="4" fill="${i === 0 ? "url(#gw)" : "var(--ill3)"}"/>`).join("")}
    <rect x="120" y="64" width="110" height="52" rx="8" fill="url(#gw)" opacity=".9"/>
    <rect x="240" y="64" width="116" height="52" rx="8" fill="var(--ill2)"/>
    <rect x="120" y="128" width="236" height="84" rx="8" fill="var(--ill2)" opacity=".7"/>
    <polyline points="132,196 164,168 196,184 232,150 270,166 306,140 344,152" fill="none" stroke="url(#gw)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="175" y="96" text-anchor="middle" font-size="13" font-weight="700" fill="#fff" font-family="monospace">&lt;/&gt;</text>`),

  monitoring: () => svg("m", `${win(30, 28, 340, 196)}
    ${[0, 1, 2].map(i => `<rect x="${46 + i * 108}" y="58" width="96" height="44" rx="8" fill="var(--ill2)"/>
      <circle cx="${64 + i * 108}" cy="80" r="7" fill="${["#34d399", "#34d399", "#fbbf24"][i]}"/>
      <rect x="${78 + i * 108}" y="72" width="${50 - i * 8}" height="8" rx="3" fill="var(--ill3)"/><rect x="${78 + i * 108}" y="86" width="30" height="6" rx="3" fill="var(--ill3)" opacity=".6"/>`).join("")}
    <rect x="46" y="114" width="308" height="98" rx="8" fill="var(--ill2)" opacity=".6"/>
    <path d="M56 190 C86 150 106 190 140 160 S196 120 226 150 S290 176 344 128 V204 H56Z" fill="url(#gm)" opacity=".25"/>
    <path d="M56 190 C86 150 106 190 140 160 S196 120 226 150 S290 176 344 128" fill="none" stroke="url(#gm)" stroke-width="4" stroke-linecap="round"/>
    <circle cx="344" cy="128" r="6" fill="${C.b}"/>`),

  migration: () => svg("g", `
    <rect x="28" y="52" width="136" height="146" rx="12" fill="var(--card)" stroke="var(--line)" stroke-width="1.5"/>
    <text x="96" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="var(--muted)" font-family="monospace">.NET 3.5</text>
    ${[0, 1, 2, 3, 4].map(i => `<rect x="42" y="${90 + i * 20}" width="${[90, 70, 100, 60, 80][i]}" height="8" rx="3" fill="var(--ill3)"/>`).join("")}
    <path d="M176 125 H224" stroke="url(#gg)" stroke-width="6" stroke-linecap="round"/><path d="M212 111 L228 125 L212 139" fill="none" stroke="url(#gg)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="236" y="52" width="136" height="146" rx="12" fill="var(--card)" stroke="url(#gg)" stroke-width="2.5"/>
    <text x="304" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="${C.b}" font-family="monospace">.NET 4.8</text>
    ${[0, 1, 2, 3, 4].map(i => `<rect x="250" y="${90 + i * 20}" width="${[96, 76, 106, 66, 86][i]}" height="8" rx="3" fill="url(#gg)" opacity="${1 - i * .12}"/>`).join("")}`)
};

/* =========================================================
   RENDU
   ========================================================= */
const $ = s => document.querySelector(s);
const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// Projets
document.querySelector("[data-count].proj").dataset.count = PROJECTS.length;
$("#projects").innerHTML = PROJECTS.map(p => `
  <article class="card reveal" data-cat="${esc(p.cat)}">
    <div class="ill">${ART[p.art]()}</div>
    <div class="card-body">
      <span class="meta">${esc(p.meta)}</span>
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.desc)}</p>
      <ul>${p.points.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
      <div class="tags">${p.tags.map(t => `<span>${esc(t)}</span>`).join("")}</div>
      ${p.link ? `<a class="repo" href="${esc(p.link)}" target="_blank" rel="noopener">Voir sur GitHub ↗</a>` : ""}
    </div>
  </article>`).join("");

// Filtres
const cats = ["Tous", ...new Set(PROJECTS.map(p => p.cat))];
$("#filters").innerHTML = cats.map((c, i) => `<button class="${i ? "" : "on"}" data-f="${esc(c)}">${esc(c)}</button>`).join("");
$("#filters").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  document.querySelectorAll("#filters button").forEach(x => x.classList.toggle("on", x === b));
  document.querySelectorAll(".card").forEach(c => c.classList.toggle("hide", b.dataset.f !== "Tous" && c.dataset.cat !== b.dataset.f));
});

// Expérience
$("#timeline").innerHTML = EXPERIENCE.map(x => `
  <li class="reveal"><div class="tl-top"><div><h3>${esc(x.role)}</h3><span class="co">${esc(x.co)}</span> <span class="place">· ${esc(x.place)}</span></div><span class="date">${esc(x.date)}</span></div>
  <ul>${x.items.map(i => `<li>${esc(i)}</li>`).join("")}</ul></li>`).join("");

// Compétences
$("#skills").innerHTML = Object.entries(SKILLS).map(([k, v]) =>
  `<div class="sk reveal"><h3>${esc(k)}</h3><div>${v.map(s => `<span>${esc(s)}</span>`).join("")}</div></div>`).join("");

// Formation
$("#edu").innerHTML = EDU.map(([t, s]) => `<div class="edu-item reveal"><h3>${esc(t)}</h3><p>${esc(s)}</p></div>`).join("");

/* =========================================================
   COMPORTEMENTS
   ========================================================= */
$("#year").textContent = new Date().getFullYear();

// Thème
const root = document.documentElement;
try { const t = localStorage.getItem("theme"); if (t) root.dataset.theme = t; } catch (e) {}
$("#theme").addEventListener("click", () => {
  const next = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = next;
  try { localStorage.setItem("theme", next); } catch (e) {}
});

// Nav au scroll
addEventListener("scroll", () => $("#nav").classList.toggle("scrolled", scrollY > 20), { passive: true });

// Apparition + compteurs
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add("in"); io.unobserve(e.target);
  e.target.querySelectorAll("[data-count]").forEach(n => {
    const end = +n.dataset.count; let i = 0;
    const t = setInterval(() => { n.textContent = ++i; if (i >= end) clearInterval(t); }, 900 / end);
  });
}), { threshold: .12 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));
