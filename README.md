# Portal — Team & Project Management Portal

A full-stack team and project management application built with **Express**, **React**, **MUI**, and **GSAP**.

---

## 🏗 Architecture

```
portal/
├── backend/          # Express REST API
│   ├── routes/       # auth.js, projects.js, members.js
│   ├── models/       # In-memory store (swap for DB in production)
│   ├── middleware/   # JWT auth middleware
│   └── server.js
│
└── frontend/         # React + MUI + GSAP
    └── src/
        ├── components/
        │   ├── animations/
        │   │   └── gsapUtils.js   ← All GSAP animation helpers
        │   ├── Navbar.jsx
        │   └── Notification.jsx
        ├── pages/
        │   ├── Login.jsx          ← GSAP stagger + fade animations
        │   ├── Dashboard.jsx      ← Hero + count-up + scroll reveal
        │   ├── Projects.jsx       ← CRUD + card animations
        │   └── Members.jsx        ← Grid/table view + row animations
        ├── hooks/
        │   └── useAuth.jsx        ← JWT context
        ├── services/
        │   └── api.js             ← Axios + interceptors
        ├── theme.js               ← MUI dark/light themes
        └── App.jsx                ← Router + Theme provider
```

---

## 🚀 Getting Started

### 1. Start the Backend
```bash
cd backend
npm install
npm start
# → Runs on http://localhost:3001
```

### 2. Start the Frontend
```bash
cd frontend
npm install
npm run dev
# → Runs on http://localhost:5173
```

---

## 🔑 Demo Credentials
```
Email:    admin@portal.com
Password: password123
```

Or click **Register** to create a new account.

---

## 🎯 API Endpoints

### Auth
| Method | Route            | Description     |
|--------|-----------------|-----------------|
| POST   | /auth/login     | Login → JWT     |
| POST   | /auth/register  | Register → JWT  |

### Projects (all protected with Bearer token)
| Method | Route           | Description         |
|--------|----------------|---------------------|
| GET    | /projects       | List all projects   |
| GET    | /projects/:id   | Get one project     |
| POST   | /projects       | Create project      |
| PUT    | /projects/:id   | Update project      |
| DELETE | /projects/:id   | Delete project      |

### Members (all protected)
| Method | Route          | Description        |
|--------|---------------|--------------------|
| GET    | /members       | List all members   |
| GET    | /members/:id   | Get one member     |
| POST   | /members       | Create member      |
| PUT    | /members/:id   | Update member      |
| DELETE | /members/:id   | Delete member      |

---

## ✨ GSAP Animation Inventory

All GSAP utilities live in `src/components/animations/gsapUtils.js`:

| Function           | Usage                                      |
|-------------------|--------------------------------------------|
| `fadeInUp`        | Cards, sections sliding up on enter        |
| `fadeIn`          | General opacity transitions                |
| `staggerIn`       | Grid cards cascading in (0.08s between)    |
| `slideInLeft`     | Navbar entrance                            |
| `scaleIn`         | Modal/badge pop-in                         |
| `countUp`         | Dashboard stats numbers animating to value |
| `pageEnter`       | Smooth page transition wrapper             |
| `dialogEnter`     | Dialog scale + fade-in from top            |
| `notificationEnter`| Toast slides in from right, auto-exits    |
| `floatAnimation`  | Hero orbs floating up/down infinitely      |
| `scrollReveal`    | Elements animate in on scroll              |

---

## 📦 Tech Stack

**Backend**
- Express.js — REST API framework
- JWT (jsonwebtoken) — Authentication tokens
- bcryptjs — Password hashing
- In-memory store — Zero-setup data layer (easy to swap for MongoDB/PostgreSQL)

**Frontend**
- React 18 — Component framework
- React Router 6 — Client-side routing
- MUI v5 — UI component library
- GSAP 3 — Professional animation library
- Axios — HTTP client with interceptors
- Vite — Fast dev server & bundler

---

## 🔧 Production Upgrades

To take this to production:
1. Replace `models/store.js` with MongoDB (mongoose) or PostgreSQL (prisma)
2. Add `.env` for `JWT_SECRET`, `DATABASE_URL`
3. Run `npm run build` in frontend, serve `dist/` statically from Express
4. Add rate limiting (`express-rate-limit`) and helmet for security
5. Add GSAP ScrollTrigger for scroll-based reveals on the dashboard
