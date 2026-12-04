// Admin dashboard: create, read, update and delete content through the REST API.

const escapeHTML = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const getKey = () => sessionStorage.getItem("adminKey");

// One helper for every API call
async function api(url, method = "GET", body) {
  const res = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json", "x-admin-key": getKey() || "" },
    body: body ? JSON.stringify(body) : undefined
  });
  if (res.status === 204) return null;
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    if (res.status === 401) logout();
    throw new Error(data.errors ? data.errors.join(", ") : data.error || "Request failed");
  }
  return data;
}

let msgTimer;
function notify(text, ok = true) {
  const el = document.getElementById("msg");
  el.textContent = text;
  el.className = `alert ${ok ? "ok" : "err"}`;
  clearTimeout(msgTimer);
  msgTimer = setTimeout(() => el.classList.add("hidden"), 4000);
}

// ---------- What each content type looks like in the table ----------
const resources = {
  skills: {
    label: "Skill",
    fields: ["name", "level", "category"],
    row: (s) => [s.name, `${s.level}%`, s.category]
  },
  projects: {
    label: "Project",
    fields: ["title", "techStack", "description", "liveUrl", "repoUrl"],
    row: (p) => [p.title, p.techStack.join(", "), [p.liveUrl && "Live", p.repoUrl && "Repo"].filter(Boolean).join(" / ") || "-"]
  },
  achievements: {
    label: "Achievement",
    fields: ["title", "date", "description"],
    row: (a) => [a.title, a.date || "-", a.description || "-"]
  }
};

// READ: load a list into its table
async function loadList(name) {
  try {
    const items = await api(`/api/${name}`);
    const tbody = document.getElementById(`${name}-table`);
    tbody.innerHTML = items.length
      ? items.map((item) => `
          <tr>
            ${resources[name].row(item).map((cell) => `<td>${escapeHTML(cell)}</td>`).join("")}
            <td class="actions">
              <button class="btn small" data-action="edit" data-type="${name}" data-id="${item.id}">Edit</button>
              <button class="btn small danger" data-action="delete" data-type="${name}" data-id="${item.id}">Delete</button>
            </td>
          </tr>`).join("")
      : `<tr><td colspan="4" class="empty">Nothing here yet.</td></tr>`;
  } catch (err) {
    notify(err.message, false);
  }
}

function resetForm(form) {
  form.reset();
  form.elements.id.value = "";
  form.classList.remove("editing");
}

// CREATE + UPDATE: the same form does both (hidden id decides which)
function setupForm(name) {
  const form = document.getElementById(`${name}-form`);
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const body = {};
    resources[name].fields.forEach((f) => (body[f] = form.elements[f].value.trim()));
    const id = form.elements.id.value;
    try {
      if (id) {
        await api(`/api/${name}/${id}`, "PUT", body);
        notify(`${resources[name].label} updated ✔`);
      } else {
        await api(`/api/${name}`, "POST", body);
        notify(`${resources[name].label} added ✔`);
      }
      resetForm(form);
      loadList(name);
    } catch (err) {
      notify(err.message, false);
    }
  });
  form.querySelector(".cancel-btn").addEventListener("click", () => resetForm(form));
}

// EDIT + DELETE buttons in all tables
document.addEventListener("click", async (e) => {
  const btn = e.target.closest("button[data-action]");
  if (!btn) return;
  const { action, type, id } = btn.dataset;

  if (action === "edit") {
    try {
      const item = await api(`/api/${type}/${id}`);
      const form = document.getElementById(`${type}-form`);
      form.elements.id.value = item.id;
      resources[type].fields.forEach((f) => {
        form.elements[f].value = Array.isArray(item[f]) ? item[f].join(", ") : item[f] ?? "";
      });
      form.classList.add("editing");
      form.scrollIntoView({ behavior: "smooth" });
    } catch (err) {
      notify(err.message, false);
    }
  }

  if (action === "delete") {
    if (!confirm(`Delete this ${resources[type].label.toLowerCase()}?`)) return;
    try {
      await api(`/api/${type}/${id}`, "DELETE");
      notify(`${resources[type].label} deleted`);
      loadList(type);
    } catch (err) {
      notify(err.message, false);
    }
  }
});

// ---------- Profile ----------
async function loadProfile() {
  const p = await api("/api/profile");
  const form = document.getElementById("profile-form");
  Object.keys(p).forEach((k) => { if (form.elements[k]) form.elements[k].value = p[k]; });
}

document.getElementById("profile-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const form = e.target;
  const body = {};
  ["name", "title", "bio", "email", "github", "linkedin"].forEach((k) => (body[k] = form.elements[k].value.trim()));
  try {
    await api("/api/profile", "PUT", body);
    notify("Profile saved ✔");
  } catch (err) {
    notify(err.message, false);
  }
});

// ---------- Login / logout ----------
function showDashboard() {
  document.getElementById("login-view").classList.add("hidden");
  document.getElementById("dashboard").classList.remove("hidden");
  loadProfile().catch((err) => notify(err.message, false));
  Object.keys(resources).forEach(loadList);
}

function logout() {
  sessionStorage.removeItem("adminKey");
  document.getElementById("dashboard").classList.add("hidden");
  document.getElementById("login-view").classList.remove("hidden");
}

document.getElementById("login-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const key = e.target.elements.key.value;
  const res = await fetch("/api/login", { method: "POST", headers: { "x-admin-key": key } });
  if (res.ok) {
    sessionStorage.setItem("adminKey", key);
    document.getElementById("login-msg").textContent = "";
    e.target.reset();
    showDashboard();
  } else {
    document.getElementById("login-msg").textContent = "Wrong admin key. Try again.";
  }
});

document.getElementById("logout-btn").addEventListener("click", logout);

Object.keys(resources).forEach(setupForm);
if (getKey()) showDashboard();
