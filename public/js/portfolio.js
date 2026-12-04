// Public portfolio: loads all content from the REST API and renders it.

const escapeHTML = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const safeUrl = (u) => (/^https?:\/\//.test(u || "") ? escapeHTML(u) : "");

async function getJSON(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Request failed: ${url}`);
  return res.json();
}

function renderProfile(p) {
  document.title = `${p.name} | Portfolio`;
  document.getElementById("nav-name").textContent = p.name;
  document.getElementById("name").textContent = p.name;
  document.getElementById("title").textContent = p.title;
  document.getElementById("bio").textContent = p.bio;
  document.getElementById("footer-name").textContent = p.name;

  const links = [];
  if (p.email) links.push(`<a class="btn" href="mailto:${escapeHTML(p.email)}">Email</a>`);
  if (safeUrl(p.github)) links.push(`<a class="btn" target="_blank" href="${safeUrl(p.github)}">GitHub</a>`);
  if (safeUrl(p.linkedin)) links.push(`<a class="btn" target="_blank" href="${safeUrl(p.linkedin)}">LinkedIn</a>`);
  document.getElementById("contact-links").innerHTML = links.join("") || "<p>No contact links yet.</p>";
}

function renderSkills(skills) {
  const el = document.getElementById("skills-list");
  if (!skills.length) { el.innerHTML = "<p class='empty'>No skills added yet.</p>"; return; }
  el.innerHTML = skills.map((s) => `
    <div class="skill">
      <div class="skill-top">
        <span>${escapeHTML(s.name)}</span>
        <span class="muted">${escapeHTML(s.category)} &middot; ${Number(s.level)}%</span>
      </div>
      <div class="bar"><div class="fill" style="width:${Number(s.level)}%"></div></div>
    </div>`).join("");
}

function renderProjects(projects) {
  const el = document.getElementById("projects-list");
  if (!projects.length) { el.innerHTML = "<p class='empty'>No projects added yet.</p>"; return; }
  el.innerHTML = projects.map((p) => `
    <article class="card">
      <h3>${escapeHTML(p.title)}</h3>
      <p>${escapeHTML(p.description)}</p>
      <div class="tags">${p.techStack.map((t) => `<span class="tag">${escapeHTML(t)}</span>`).join("")}</div>
      <div class="card-links">
        ${safeUrl(p.liveUrl) ? `<a target="_blank" href="${safeUrl(p.liveUrl)}">Live demo &rarr;</a>` : ""}
        ${safeUrl(p.repoUrl) ? `<a target="_blank" href="${safeUrl(p.repoUrl)}">Source code &rarr;</a>` : ""}
      </div>
    </article>`).join("");
}

function renderAchievements(items) {
  const el = document.getElementById("achievements-list");
  if (!items.length) { el.innerHTML = "<p class='empty'>No achievements added yet.</p>"; return; }
  el.innerHTML = items.map((a) => `
    <li>
      <strong>${escapeHTML(a.title)}</strong>
      ${a.date ? `<span class="muted"> &middot; ${escapeHTML(a.date)}</span>` : ""}
      <p>${escapeHTML(a.description)}</p>
    </li>`).join("");
}

async function loadPortfolio() {
  try {
    const [profile, skills, projects, achievements] = await Promise.all([
      getJSON("/api/profile"),
      getJSON("/api/skills"),
      getJSON("/api/projects"),
      getJSON("/api/achievements")
    ]);
    renderProfile(profile);
    renderSkills(skills);
    renderProjects(projects);
    renderAchievements(achievements);
  } catch (err) {
    console.error(err);
    document.getElementById("load-error").classList.remove("hidden");
  }
}

// Mobile menu
document.getElementById("menu-btn").addEventListener("click", () => {
  document.getElementById("nav-links").classList.toggle("open");
});
document.querySelectorAll("#nav-links a").forEach((a) =>
  a.addEventListener("click", () => document.getElementById("nav-links").classList.remove("open")));

document.getElementById("year").textContent = new Date().getFullYear();
loadPortfolio();
