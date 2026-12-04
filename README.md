# Dynamic Portfolio & Admin Dashboard

A dynamic personal portfolio website with an admin dashboard. All content (profile, skills, projects, achievements) is loaded from a REST API, so the owner can update the site through a graphical interface without editing source code.

## Live Links

| | URL |
|---|---|
| Public portfolio | https://portfolio-dashboard-1fe7.onrender.com |
| Admin dashboard | https://portfolio-dashboard-1fe7.onrender.com/admin |
| GitHub repository | https://github.com/navyargo/portfolio-dashboard |

> The app is hosted on Render's free tier. If it has been idle, the first load can take about 50 seconds while the server wakes up.

## Features

**Public portfolio**
- Responsive design (desktop, tablet, mobile with hamburger menu)
- Profile, Skills (with level bars), Projects, Achievements and Contact sections
- All content is fetched dynamically from the API using `fetch()`

**Admin dashboard**
- Login protected with an admin key
- Add, view, edit and delete skills, projects and achievements
- Edit profile details
- Success and error messages for every action
- Changes appear on the public portfolio immediately after a refresh

**REST API**
- Full CRUD using GET, POST, PUT and DELETE
- JSON request and response bodies
- Input validation and proper HTTP status codes

## Tech Stack

- **Frontend:** HTML, CSS, JavaScript (Fetch API)
- **Backend:** Node.js, Express
- **Data storage:** In-memory JavaScript object
- **Hosting:** Render
- **Version control:** Git & GitHub

## Architecture

Both interfaces are served by the same Express server and use the same in-memory store, so they always share the same data.

### Folder structure

## API Endpoints

Base URL: `https://portfolio-dashboard-1fe7.onrender.com/api`

Write requests (POST, PUT, DELETE) need the header `x-admin-key: <your admin key>`.

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| GET | `/api/profile` | Get profile | No |
| PUT | `/api/profile` | Update profile | Yes |
| GET | `/api/skills` | List all skills | No |
| GET | `/api/skills/:id` | Get one skill | No |
| POST | `/api/skills` | Create a skill | Yes |
| PUT | `/api/skills/:id` | Update a skill | Yes |
| DELETE | `/api/skills/:id` | Delete a skill | Yes |
| GET | `/api/projects` | List all projects | No |
| GET | `/api/projects/:id` | Get one project | No |
| POST | `/api/projects` | Create a project | Yes |
| PUT | `/api/projects/:id` | Update a project | Yes |
| DELETE | `/api/projects/:id` | Delete a project | Yes |
| GET | `/api/achievements` | List all achievements | No |
| GET | `/api/achievements/:id` | Get one achievement | No |
| POST | `/api/achievements` | Create an achievement | Yes |
| PUT | `/api/achievements/:id` | Update an achievement | Yes |
| DELETE | `/api/achievements/:id` | Delete an achievement | Yes |
| POST | `/api/login` | Check admin key | Yes |

### Example: create a skill

Request:
```bash
curl -X POST https://portfolio-dashboard-1fe7.onrender.com/api/skills \
  -H "Content-Type: application/json" \
  -H "x-admin-key: YOUR_ADMIN_KEY" \
  -d '{"name":"Python","level":75,"category":"Backend"}'
```

Response `201 Created`:
```json
{ "id": 100, "name": "Python", "level": 75, "category": "Backend" }
```

### Data formats

```json
// Skill
{ "name": "JavaScript", "level": 80, "category": "Frontend" }

// Project
{ "title": "Weather App", "description": "...", "techStack": ["HTML", "JS"],
  "liveUrl": "https://...", "repoUrl": "https://..." }

// Achievement
{ "title": "Hackathon Winner", "date": "2026-03", "description": "..." }
```

### Validation & error handling

| Status | When |
|---|---|
| 200 OK | Successful GET or PUT |
| 201 Created | Item created |
| 204 No Content | Item deleted |
| 400 Bad Request | Missing required fields, level not 0-100, invalid URL or email, invalid JSON |
| 401 Unauthorized | Missing or wrong admin key |
| 404 Not Found | Item or endpoint does not exist |
| 500 Internal Server Error | Unexpected server error |

Example error response:
```json
{ "errors": ["name is required", "level must be a number between 0 and 100"] }
```

## Setup Instructions (run locally)

Requirements: Node.js 18+ and Git.

```bash
git clone https://github.com/navyargo/portfolio-dashboard.git
cd portfolio-dashboard
npm install
npm run dev
```

Then open:
- Portfolio: http://localhost:3000
- Admin: http://localhost:3000/admin (default local key: `admin123`)

To use your own admin key:
```bash
ADMIN_KEY=mysecret npm start
```

## Deployment (Render)

1. Push the code to GitHub.
2. On Render: **New → Web Service** → connect the repository.
3. Build command: `npm install` · Start command: `npm start` · Instance: Free.
4. Add the environment variable `ADMIN_KEY` with a private value.
5. Deploy. Render redeploys automatically on every `git push`.

## Known Limitations

- **Data is not permanent:** content is stored in memory, so changes made in the dashboard are lost when the server restarts. On Render's free tier the server sleeps after about 15 minutes of inactivity, which also resets the data. Permanent default content is kept in `data/store.js`.
- **Basic authentication:** the admin dashboard uses a single shared key, not user accounts or sessions.
- **No image uploads:** projects use links only.
- **Cold starts:** the first request after idle time can take about 50 seconds on the free tier.
- **No pagination or search** for large numbers of items.

## Future Improvements

- Store data in a database (e.g. MongoDB or SQLite) so changes persist
- Proper login with hashed passwords and tokens (JWT)
- Image uploads for projects
- Drag-and-drop ordering of projects and skills

## Screenshots

| Description | Screenshot |
|---|---|
| Public portfolio (desktop) | ![Portfolio desktop](screenshots/01-portfolio-desktop.png) |
| Public portfolio (mobile) | ![Portfolio mobile](screenshots/02-portfolio-mobile.png) |
| Admin login | ![Admin login](screenshots/03-admin-login.png) |
| Adding a project | ![Add project](screenshots/04-add-project.png) |
| Portfolio before the change | ![Before](screenshots/05-before.png) |
| Portfolio after the change | ![After](screenshots/06-after.png) |
| Editing and deleting | ![Edit and delete](screenshots/07-edit-delete.png) |
| Validation error | ![Validation error](screenshots/08-validation-error.png) |
