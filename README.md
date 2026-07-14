# 🎓 Student Hub — MERN Stack Project

A beginner-friendly, fully-commented full stack web app built with
**M**ongoDB, **E**xpress, **R**eact, **N**ode (MERN). It has three roles —
**Public visitor**, **Student**, and **Admin** — and is structured so every
file can be read top-to-bottom to learn how a real MERN app is put together.

---

## 1. What this project does (Features)

| Feature | Public | Student | Admin |
|---|---|---|---|
| View Home page | ✅ | ✅ | ✅ |
| View upcoming Events | ✅ | ✅ | ✅ |
| Register / Login | ✅ | ✅ | ✅ (admin created manually, see below) |
| View Announcements | ❌ | ✅ | ✅ (manage) |
| View Study Materials | ❌ | ✅ | ✅ (manage) |
| Raise / view own Complaints | ❌ | ✅ | ✅ (view all + resolve) |
| Edit own Profile | ❌ | ✅ | ✅ |
| Admin Panel (post announcements, add materials, create events, resolve complaints) | ❌ | ❌ | ✅ |

**Why these features?** They map to the three roles cleanly and cover the
core patterns you need in almost any MERN app: authentication, role-based
access control, CRUD (Create/Read/Update/Delete), forms, and protected
routes — enough to be genuinely useful to demo/showcase, without extra
complexity that would make it harder to study.

---

## 2. Tech Stack & External Things Used (clearly listed)

This project is 100% MERN, but like every real app it relies on a few
**external, third-party pieces** — npm packages (open-source libraries)
and one external cloud service. Nothing is hidden; here's the full list:

### External NPM packages (backend — `server/package.json`)
- **express** — the web framework that handles HTTP requests/routes.
- **mongoose** — talks to MongoDB using JS objects instead of raw queries.
- **bcryptjs** — hashes (scrambles) passwords before saving to the DB.
- **jsonwebtoken** — creates/verifies the login tokens (JWT).
- **cors** — allows the React app (different origin) to call this API.
- **dotenv** — loads secret config values from a `.env` file.
- **nodemon** *(dev only)* — auto-restarts the server while coding.

### External NPM packages (frontend — `client/package.json`)
- **react / react-dom** — the UI library itself.
- **react-router-dom** — page navigation without full reloads.
- **axios** — makes HTTP requests to our backend API.
- **vite** *(dev tool)* — runs the dev server and builds the production files.

### External cloud service
- **MongoDB Atlas** (free tier) — this is the actual database that stores
  users, announcements, materials, events, and complaints. MongoDB itself
  can be installed locally too, but Atlas is the free, no-install way to
  get a live database URL for deployment. This is the **only** external
  service required to run the project.

### External deployment platforms (only needed when you deploy, not to run locally)
- **Render** (or Railway/Cyclic) — free hosting for the Node/Express backend.
- **Vercel** (or Netlify) — free hosting for the React frontend.

No other APIs, paid services, or hidden dependencies are used.

---

## 3. Project Structure

```
student-hub/
├── server/                     # Node + Express + MongoDB backend
│   ├── config/db.js            # MongoDB connection
│   ├── models/                 # Mongoose schemas (User, Announcement, Material, Event, Complaint)
│   ├── middleware/auth.js      # JWT verification + role checking (protect / adminOnly)
│   ├── routes/                 # API endpoints, grouped by feature
│   ├── createAdmin.js          # One-time script to create the first admin account
│   ├── server.js               # App entry point
│   └── .env.example            # Template for your secret config
│
└── client/                     # React (Vite) frontend
    ├── src/
    │   ├── api/axios.js        # Pre-configured HTTP client
    │   ├── context/AuthContext.jsx  # Global login state (who's logged in, their role)
    │   ├── components/          # Navbar, ProtectedRoute, admin sub-components
    │   ├── pages/                # One file per page/route
    │   └── styles/index.css     # Plain hand-written CSS (no framework)
    └── .env.example
```

---

## 4. How the 3 Roles Work (the core concept to study)

1. **Public** — no login at all. Handled simply by NOT wrapping a page in
   `<ProtectedRoute>` (frontend) and not using the `protect` middleware
   (backend). See `Home.jsx` and `eventRoutes.js`'s GET route.
2. **Student** — logs in, gets a **JWT token** back, which is saved in the
   browser and sent with every future request (`src/api/axios.js`). The
   backend's `protect` middleware (`server/middleware/auth.js`) checks this
   token on every protected route.
3. **Admin** — same login system as students, but their `User` document has
   `role: "admin"` in the database. The backend's `adminOnly` middleware
   checks `req.user.role === "admin"` before allowing access — this is
   *server-side* enforcement, so even a technically savvy student can't
   bypass it just by editing frontend code.

There is intentionally **no public "become an admin" button** — that
mirrors real systems, where admin access is never self-service.

---

## 5. Running It Locally

### Prerequisites
- [Node.js](https://nodejs.org) (v18+) installed
- A free [MongoDB Atlas](https://www.mongodb.com/atlas) account (or local MongoDB)

### Backend
```bash
cd server
npm install
cp .env.example .env      # then fill in MONGO_URI and JWT_SECRET
npm run dev                # starts on http://localhost:5000
```

### Create the first Admin account (run once)
```bash
cd server
node createAdmin.js
```
This prints an admin email/password you can use to log in — change the
password afterwards if you plan to keep this deployed publicly.

### Frontend
```bash
cd client
npm install
cp .env.example .env      # VITE_API_URL=http://localhost:5000/api
npm run dev                 # starts on http://localhost:5173
```

Open **http://localhost:5173** in your browser. Register a student
account through the UI, and log in as admin using the credentials printed
by `createAdmin.js`.

---

## 6. Deploying It (making it "fully deployable")

### Step 1 — Database (MongoDB Atlas)
1. Create a free cluster at mongodb.com/atlas.
2. Under "Network Access", allow access from anywhere (`0.0.0.0/0`) for simplicity.
3. Copy your connection string into `MONGO_URI`.

### Step 2 — Backend (Render.com, free tier)
1. Push the `server/` folder to a GitHub repo.
2. On Render: New → Web Service → connect your repo.
3. Build command: `npm install` — Start command: `npm start`.
4. Add environment variables `MONGO_URI`, `JWT_SECRET`, `PORT` (Render sets `PORT` automatically, but keep it in code as a fallback).
5. Deploy — you'll get a live URL like `https://student-hub-api.onrender.com`.
6. Run `node createAdmin.js` once (Render's Shell tab, or run it locally pointed at the Atlas URI) to create your admin account in the live database.

### Step 3 — Frontend (Vercel, free tier)
1. Push the `client/` folder to a GitHub repo (or the same repo, different root).
2. On Vercel: New Project → import repo → set root directory to `client`.
3. Add environment variable `VITE_API_URL` = your Render backend URL + `/api`.
4. Deploy — you'll get a live URL like `https://student-hub.vercel.app`.

That's it — a fully live, deployed MERN app you can put on a resume or demo.

---

## 7. Suggested Ways to Explain This Project (for a viva / interview / showcase)

- **"It's a role-based portal built with MERN."** Explain the 3 roles and
  point to `middleware/auth.js` as the security layer.
- **Walk through one full feature top-to-bottom**, e.g. Announcements:
  `models/Announcement.js` (data shape) → `routes/announcementRoutes.js`
  (API) → `pages/Announcements.jsx` (student view) →
  `components/admin/AnnouncementsAdmin.jsx` (admin management).
- **Explain JWT authentication**: login returns a signed token → frontend
  stores it → every future request attaches it → backend verifies it.
- **Explain password security**: passwords are hashed with bcrypt before
  ever touching the database (`models/User.js`).
- **Mention what you'd add next** (great for interview follow-ups): file
  uploads via Multer + Cloudinary, pagination, email notifications, unit
  tests, TypeScript.

---

## 8. Learning Path Through the Code

If you're studying this to learn MERN, read the files in this order:
1. `server/models/User.js` — data modeling + password hashing
2. `server/middleware/auth.js` — authentication & authorization
3. `server/routes/authRoutes.js` — register/login endpoints
4. `client/src/context/AuthContext.jsx` — global frontend auth state
5. `client/src/pages/Login.jsx` — a complete login flow, frontend to backend
6. `server/routes/announcementRoutes.js` + `client/src/pages/Announcements.jsx` — a full public/protected CRUD feature
7. Everything else follows the same patterns.

Happy studying! 🚀
