// Express server: serves the website and the REST API.
const express = require("express");
const cors = require("cors");
const path = require("path");
const store = require("./data/store");

const app = express();
const PORT = process.env.PORT || 3000;
const ADMIN_KEY = process.env.ADMIN_KEY || "admin123";

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// ---------- Helpers ----------
const isText = (v) => typeof v === "string" && v.trim().length > 0;
const isUrl = (v) => !v || /^https?:\/\/\S+$/.test(v);
const isEmail = (v) => !v || /^\S+@\S+\.\S+$/.test(v);

// Only the admin (who knows the key) can create, update or delete.
function requireAdmin(req, res, next) {
  if (req.headers["x-admin-key"] !== ADMIN_KEY) {
    return res.status(401).json({ error: "Unauthorized: invalid admin key" });
  }
  next();
}

// ---------- Validation rules for each collection ----------
const validators = {
  skills(b) {
    const errors = [];
    if (!isText(b.name)) errors.push("name is required");
    const level = Number(b.level);
    if (b.level === undefined || b.level === "" || !Number.isFinite(level) || level < 0 || level > 100) {
      errors.push("level must be a number between 0 and 100");
    }
    return errors;
  },
  projects(b) {
    const errors = [];
    if (!isText(b.title)) errors.push("title is required");
    if (!isText(b.description)) errors.push("description is required");
    if (!isUrl(b.liveUrl)) errors.push("liveUrl must start with http:// or https://");
    if (!isUrl(b.repoUrl)) errors.push("repoUrl must start with http:// or https://");
    return errors;
  },
  achievements(b) {
    const errors = [];
    if (!isText(b.title)) errors.push("title is required");
    return errors;
  }
};

// Clean the input so only known fields are saved.
const cleaners = {
  skills: (b) => ({
    name: b.name.trim(),
    level: Number(b.level),
    category: isText(b.category) ? b.category.trim() : "General"
  }),
  projects: (b) => ({
    title: b.title.trim(),
    description: b.description.trim(),
    techStack: (Array.isArray(b.techStack) ? b.techStack : String(b.techStack || "").split(","))
      .map((t) => String(t).trim())
      .filter(Boolean),
    liveUrl: b.liveUrl || "",
    repoUrl: b.repoUrl || ""
  }),
  achievements: (b) => ({
    title: b.title.trim(),
    date: b.date || "",
    description: b.description || ""
  })
};

// ---------- CRUD routes (same pattern for skills, projects, achievements) ----------
function registerCrud(name) {
  const findIndex = (id) => store[name].findIndex((item) => item.id === Number(id));

  // READ all
  app.get(`/api/${name}`, (req, res) => res.json(store[name]));

  // READ one
  app.get(`/api/${name}/:id`, (req, res) => {
    const i = findIndex(req.params.id);
    if (i === -1) return res.status(404).json({ error: `${name} item not found` });
    res.json(store[name][i]);
  });

  // CREATE
  app.post(`/api/${name}`, requireAdmin, (req, res) => {
    const errors = validators[name](req.body || {});
    if (errors.length) return res.status(400).json({ errors });
    const item = { id: store.newId(), ...cleaners[name](req.body) };
    store[name].push(item);
    res.status(201).json(item);
  });

  // UPDATE
  app.put(`/api/${name}/:id`, requireAdmin, (req, res) => {
    const i = findIndex(req.params.id);
    if (i === -1) return res.status(404).json({ error: `${name} item not found` });
    const errors = validators[name](req.body || {});
    if (errors.length) return res.status(400).json({ errors });
    store[name][i] = { id: store[name][i].id, ...cleaners[name](req.body) };
    res.json(store[name][i]);
  });

  // DELETE
  app.delete(`/api/${name}/:id`, requireAdmin, (req, res) => {
    const i = findIndex(req.params.id);
    if (i === -1) return res.status(404).json({ error: `${name} item not found` });
    store[name].splice(i, 1);
    res.status(204).end();
  });
}

["skills", "projects", "achievements"].forEach(registerCrud);

// ---------- Profile ----------
app.get("/api/profile", (req, res) => res.json(store.profile));

app.put("/api/profile", requireAdmin, (req, res) => {
  const b = req.body || {};
  const errors = [];
  if (!isText(b.name)) errors.push("name is required");
  if (!isEmail(b.email)) errors.push("email is not valid");
  if (!isUrl(b.github)) errors.push("github must start with http:// or https://");
  if (!isUrl(b.linkedin)) errors.push("linkedin must start with http:// or https://");
  if (errors.length) return res.status(400).json({ errors });

  store.profile = {
    name: b.name.trim(),
    title: b.title || "",
    bio: b.bio || "",
    email: b.email || "",
    github: b.github || "",
    linkedin: b.linkedin || ""
  };
  res.json(store.profile);
});

// Admin login check (used by the dashboard login form)
app.post("/api/login", requireAdmin, (req, res) => res.json({ message: "Login successful" }));

// Nice short URL for the dashboard
app.get("/admin", (req, res) => res.sendFile(path.join(__dirname, "public", "admin.html")));

// ---------- Error handling ----------
app.use("/api", (req, res) => res.status(404).json({ error: "API endpoint not found" }));

app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Invalid JSON in request body" });
  }
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`Portfolio:  http://localhost:${PORT}`);
  console.log(`Admin:      http://localhost:${PORT}/admin`);
});
