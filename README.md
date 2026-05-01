# Notekeeper – Encrypted Workspace

![React](https://img.shields.io/badge/React-18-61DAFB?style=flat&logo=react) ![Node.js](https://img.shields.io/badge/Node.js-18-339933?style=flat&logo=node.js) ![Express](https://img.shields.io/badge/Express-4.x-000000?style=flat&logo=express) ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15-4169E1?style=flat&logo=postgresql) ![JWT](https://img.shields.io/badge/JWT-Auth-orange?style=flat) ![AES-256](https://img.shields.io/badge/AES--256-Encrypted-green?style=flat)

A full-stack encrypted note-taking workspace. Notes are encrypted client-side using **AES-256** before being sent to the server — meaning the database **never stores plain text**. Authentication is handled via **JWT** with **bcrypt** password hashing.

---

## Live Demo

- **Frontend:** https://notekeeper-surya.vercel.app
- **Backend:** https://notekeeper-api.onrender.com

---

## Features

- **Zero-knowledge encryption** — AES-256 client-side before DB transmission
- **JWT Authentication** — Secure login/register with bcrypt hashed passwords
- **Note Management** — Create, edit, delete notes
- **Pin Notes** — Pin important notes to top
- **Color Labels** — Yellow, Green, Blue, Pink, Purple
- **Per-user data** — Each user sees only their own notes
- **Responsive** — Works on mobile and desktop

---

## Project Structure

```
notekeeper/
├── client/                        ← React + Vite (Frontend)
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── NoteCard.jsx
│   │   │   └── NoteModal.jsx
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   └── Dashboard.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx    ← Global auth state
│   │   ├── utils/
│   │   │   └── encryption.js     ← AES-256 encrypt/decrypt
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── server/                        ← Node.js + Express (Backend)
│   ├── routes/
│   │   ├── auth.js                ← /register, /login
│   │   └── notes.js               ← CRUD + pin toggle
│   ├── middleware/
│   │   └── authMiddleware.js      ← JWT verification
│   ├── db/
│   │   ├── index.js               ← PostgreSQL pool
│   │   └── setup.sql              ← Create tables SQL
│   ├── .env.example
│   └── server.js
│
└── README.md
```

---

## Local Setup Guide

### Prerequisites
- Node.js v18+
- PostgreSQL installed

### Step 1 — Install PostgreSQL (if not installed)

**Windows:**
```bash
# Download from https://www.postgresql.org/download/windows/
# During install set password for postgres user
```

**Linux/Mac:**
```bash
sudo apt install postgresql postgresql-contrib  # Ubuntu
brew install postgresql                          # Mac
```

### Step 2 — Create Database

```bash
# Open PostgreSQL shell
psql -U postgres

# Run setup SQL
\i server/db/setup.sql

# Or manually:
CREATE DATABASE notekeeper;
\c notekeeper;
# Then paste contents of setup.sql
```

### Step 3 — Setup Server

```bash
cd server
npm install

# Create .env file
cp .env.example .env
# Edit .env with your PostgreSQL password and JWT secret

npm run dev   # Runs on http://localhost:5000
```

### Step 4 — Setup Client

```bash
cd client
npm install

# Create .env file
cp .env.example .env
# VITE_API_URL=http://localhost:5000/api

npm run dev   # Runs on http://localhost:5173
```

---

## Security Architecture

```
User types note content
        ↓
AES-256 encrypt (browser, client-side)
        ↓
Encrypted payload sent to Express API
        ↓
Stored in PostgreSQL (still encrypted)
        ↓
On fetch → AES-256 decrypt (browser)
        ↓
User sees plain text
```

> The server and database **never see** the original note content.

---

## API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login & get JWT token |

### Notes (Protected — requires Bearer token)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/notes` | Get all user notes |
| POST | `/api/notes` | Create new note |
| PUT | `/api/notes/:id` | Update note |
| DELETE | `/api/notes/:id` | Delete note |
| PATCH | `/api/notes/:id/pin` | Toggle pin |

---

## Deployment

### Frontend → Vercel
```bash
cd client
npm run build
# Push to GitHub → Import in vercel.com
# Set VITE_API_URL = https://your-backend.onrender.com/api
```

### Backend → Render
```
# Push server/ to GitHub
# New Web Service on render.com
# Set env vars: DATABASE_URL, JWT_SECRET, CLIENT_URL
# Start command: node server.js
```

### Database → Render PostgreSQL
```
# New PostgreSQL on render.com (free 90 days)
# Copy External Database URL to backend DATABASE_URL
```

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React.js 18, Vite, React Router v6 |
| State Management | Context API + React Hooks |
| Encryption | AES-256 via crypto-js |
| Backend | Node.js, Express.js |
| Database | PostgreSQL |
| Authentication | JWT + bcrypt |
| Deployment | Vercel (frontend) + Render (backend + DB) |

---

## Author

**Surya Maran**
- GitHub: [@surya-sde48](https://github.com/surya-sde48)

---

