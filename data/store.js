// In-memory data store: shared by the public portfolio and the admin dashboard.
// NOTE: changes made in the dashboard reset when the server restarts.
// The values below are the permanent defaults.

const store = {
  profile: {
    name: "Navya Argo",
    title: "B.Tech Computer Science Student | Full-Stack Web Developer",
    bio: "I'm a third-year Computer Science student who enjoys turning ideas into clean, responsive web applications. I work across the stack with JavaScript, Node.js and Python, and I'm currently exploring cloud deployment and data analytics. I love hackathons, open-source and learning by building.",
    email: "navyargo.dev@example.com",
    github: "https://github.com/navyargo",
    linkedin: ""
  },
  skills: [
    { id: 1, name: "HTML & CSS", level: 90, category: "Frontend" },
    { id: 2, name: "JavaScript", level: 85, category: "Frontend" },
    { id: 3, name: "React", level: 70, category: "Frontend" },
    { id: 4, name: "Node.js & Express", level: 80, category: "Backend" },
    { id: 5, name: "Python", level: 80, category: "Backend" },
    { id: 6, name: "REST APIs", level: 85, category: "Backend" },
    { id: 7, name: "SQL & MongoDB", level: 70, category: "Database" },
    { id: 8, name: "Git & GitHub", level: 85, category: "Tools" },
    { id: 9, name: "Data Analysis (Pandas)", level: 65, category: "Data" }
  ],
  projects: [
    {
      id: 1,
      title: "Dynamic Portfolio & Admin Dashboard",
      description: "This website! A responsive portfolio whose content is managed through an admin dashboard and a RESTful API with full CRUD, validation and error handling.",
      techStack: ["Node.js", "Express", "JavaScript", "HTML", "CSS"],
      liveUrl: "https://portfolio-dashboard-1fe7.onrender.com",
      repoUrl: "https://github.com/navyargo/portfolio-dashboard"
    },
    {
      id: 2,
      title: "SkyCast Weather App",
      description: "A weather app that shows current conditions and a 5-day forecast for any city, with search history saved in the browser.",
      techStack: ["JavaScript", "OpenWeather API", "CSS Grid"],
      liveUrl: "",
      repoUrl: ""
    },
    {
      id: 3,
      title: "CampusConnect Event Finder",
      description: "A web app that lets students discover, filter and register for college club events, with an organiser panel to post new events.",
      techStack: ["React", "Node.js", "MongoDB"],
      liveUrl: "",
      repoUrl: ""
    },
    {
      id: 4,
      title: "Expense Tracker & Insights",
      description: "Tracks daily spending by category and shows monthly charts and saving tips generated from the data.",
      techStack: ["Python", "Flask", "Pandas", "Chart.js"],
      liveUrl: "",
      repoUrl: ""
    }
  ],
  achievements: [
    { id: 1, title: "Runner-up, College Hackathon 2026", date: "2026-03", description: "Built CampusConnect, a campus event finder, in 24 hours with a team of four." },
    { id: 2, title: "Web Development Bootcamp Certificate", date: "2025-12", description: "Completed a 12-week full-stack bootcamp covering HTML, CSS, JavaScript, Node.js and databases." },
    { id: 3, title: "Hacktoberfest Contributor", date: "2025-10", description: "Merged 4 pull requests into open-source projects on GitHub." },
    { id: 4, title: "Department Rank Holder", date: "2025-06", description: "Ranked in the top 5 of the Computer Science department for the academic year." }
  ]
};

let nextId = 100;
store.newId = () => nextId++;

module.exports = store;
