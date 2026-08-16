# SecureTask - Project Progress & Learning Notes

## 1. Project Overview

**Project Name:** SecureTask

SecureTask is a secure task management application built to practice and understand real-world backend, frontend, database, security, GitHub, optimization, testing, and CI/CD concepts.

The project is being developed milestone by milestone instead of building everything at once.

The main goal is not only to create an application but also to understand:

- How a Node.js backend is structured
- How Express REST APIs work
- How MongoDB is connected using Mongoose
- How user authentication works
- How passwords are securely hashed
- How JWT authentication works
- How middleware protects APIs
- How users can access only their own data
- How React communicates with an API
- How JWT is passed from React to Express
- How database queries can be optimized
- How SQL/MySQL optimization works
- How automated testing works
- How GitHub Actions and CI/CD work

---

# 2. Technology Stack

## Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt
- dotenv
- CORS

## Frontend

- React
- Vite
- React Router
- Axios
- ESLint

## Database

Currently:

- MongoDB

Planned later:

- MySQL

## Development Tools

- VS Code
- Command Prompt
- Postman
- Git
- GitHub
- GitHub Actions

---

# 3. Project Folder Structure

Current project structure:

```text
SecureTask/
│
├── backend/
│   │
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── healthController.js
│   │   └── taskController.js
│   │
│   ├── middleware/
│   │   └── authMiddleware.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   └── task.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── healthRoutes.js
│   │   └── taskRoutes.js
│   │
│   ├── app.js
│   ├── server.js
│   ├── package.json
│   ├── package-lock.json
│   └── .env
│
├── frontend/
│   │
│   ├── public/
│   │
│   ├── src/
│   │   ├── components/
│   │   │   └── ProtectedRoute.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   └── Dashboard.jsx
│   │   │
│   │   ├── services/
│   │   │   └── api.js
│   │   │
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
├── database/
│
├── docs/
│   └── PROGRESS.md
│
└── .gitignore