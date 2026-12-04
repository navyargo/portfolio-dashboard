// In-memory data store: shared by the public portfolio and the admin dashboard.
// NOTE: data resets whenever the server restarts.

const store = {
  profile: {
    name: "Your Name",
    title: "Computer Science Student",
    bio: "I build web applications and love learning new technologies.",
    email: "you@example.com",
    github: "https://github.com/yourusername",
    linkedin: "https://linkedin.com/in/yourusername"
  },
  skills: [
    { id: 1, name: "HTML & CSS", level: 85, category: "Frontend" },
    { id: 2, name: "JavaScript", level: 75, category: "Frontend" },
    { id: 3, name: "Node.js", level: 65, category: "Backend" },
    { id: 4, name: "Git & GitHub", level: 70, category: "Tools" }
  ],
  projects: [
    {
      id: 1,
      title: "Weather App",
      description: "A weather app that shows live forecasts using a public API.",
      techStack: ["HTML", "CSS", "JavaScript"],
      liveUrl: "",
      repoUrl: ""
    },
    {
      id: 2,
      title: "Portfolio & Admin Dashboard",
      description: "This website! A dynamic portfolio managed through a REST API.",
      techStack: ["Node.js", "Express", "JavaScript"],
      liveUrl: "",
      repoUrl: ""
    }
  ],
  achievements: [
    { id: 1, title: "College Hackathon - 2nd Place", date: "2026-03", description: "Built a campus event finder in 24 hours." }
  ]
};

let nextId = 100;
store.newId = () => nextId++;

module.exports = store;
