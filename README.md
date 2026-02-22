# ⚡ CodeArena — Online Code Judge

A full-stack MERN application (Mini LeetCode) where users can solve coding problems, submit code, and get instant results.

## Features

- 🧩 **Curated Problems** — Easy, Medium, Hard with test cases
- ⚡ **Code Execution** — Submit in C++, Python, Java, JavaScript, C (Judge0 API)
- 🔐 **Authentication** — JWT-based login/register
- 🛡️ **Admin Panel** — Create, edit, delete problems
- 📊 **Submission History** — Track all your attempts
- 🏆 **Leaderboard** — Ranked by problems solved

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React, Vite, React Router |
| Backend | Node.js, Express |
| Database | MongoDB (Mongoose) |
| Auth | JWT, bcrypt |
| Code Execution | Judge0 API |

## Getting Started

### 1. Clone & Install

```bash
git clone https://github.com/Shhweeta125/online-code-judge.git
cd online-code-judge

# Install backend
cd server && npm install

# Install frontend
cd ../client && npm install
```

### 2. Configure Environment

```bash
cd server
copy .env.example .env
# Edit .env with your MongoDB URI and JWT secret
```

### 3. Seed Sample Data

```bash
cd server
node src/seed.js
```

### 4. Run

```bash
# Terminal 1: Backend
cd server && npm run dev

# Terminal 2: Frontend
cd client && npm run dev
```

- Backend: http://localhost:5000
- Frontend: http://localhost:5173

## Project Structure

```
├── server/          # Express API
│   └── src/
│       ├── config/        # DB connection
│       ├── controllers/   # Route handlers
│       ├── middleware/     # Auth, roles, errors
│       ├── models/        # Mongoose schemas
│       ├── routes/        # API routes
│       ├── services/      # Judge0 integration
│       └── utils/         # Helpers
│
└── client/          # React + Vite
    └── src/
        ├── api/           # Axios services
        ├── components/    # Reusable UI
        ├── context/       # Auth state
        ├── layouts/       # Page layouts
        └── pages/         # Route pages
```

## License

MIT
