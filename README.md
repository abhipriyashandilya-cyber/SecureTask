# SecureTask

SecureTask is a secure full-stack task management application built to demonstrate modern backend development, authentication, database design, query optimization, frontend integration, testing, and CI/CD.

The project uses **Node.js, Express.js, MongoDB, React, JWT, Mongoose, MariaDB/MySQL, and GitHub Actions**.

---

## 🚀 Features

* User registration and login
* JWT-based authentication
* Password hashing using bcryptjs
* Protected API routes
* User-specific task access
* Task creation
* Task listing
* Task details
* Task updating
* Task deletion
* Task status management
* Task priority management
* Due date support
* Authentication rate limiting
* MongoDB Atlas integration
* MongoDB query optimization
* MariaDB/MySQL query optimization
* React dashboard
* GitHub Actions CI pipeline
* Environment variable configuration
* User data isolation

---

## 🛠️ Technology Stack

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT
* bcryptjs
* express-rate-limit
* dotenv

### Frontend

* React
* Vite
* Axios
* JavaScript
* HTML
* CSS

### SQL Database

* MariaDB / MySQL
* phpMyAdmin
* SQL `EXPLAIN`
* BTREE indexes
* Compound indexes

### DevOps

* Git
* GitHub
* GitHub Actions
* CI pipeline

---

## 📁 Project Structure

```text
SecureTask/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   ├── authController.js
│   │   └── taskController.js
│   │
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── ...
│   │
│   ├── models/
│   │   ├── User.js
│   │   └── task.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── taskRoutes.js
│   │
│   ├── .env
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── main.jsx
│   │   └── ...
│   │
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── database/
│   └── ...
│
├── docs/
│   └── ...
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── .gitignore
└── README.md
```

---

# 🔐 Authentication Flow

SecureTask uses JWT authentication.

```text
User
 │
 ├── Register
 │      ↓
 │   Password hashed using bcrypt
 │      ↓
 │   User stored in MongoDB
 │
 └── Login
        ↓
    Validate email/password
        ↓
    Generate JWT
        ↓
    Return token
```

For protected requests:

```text
React / Postman
      ↓
Authorization: Bearer <JWT>
      ↓
authMiddleware
      ↓
jwt.verify()
      ↓
req.user
      ↓
Protected Controller
```

The JWT contains the authenticated user's ID.

---

# 🔒 Security

The project includes several security measures.

### Password Hashing

Passwords are never stored as plain text.

`bcryptjs` is used to hash passwords before saving them.

### JWT Authentication

Protected APIs require a valid JWT token.

Example:

```text
Authorization: Bearer <token>
```

### User Isolation

Tasks are always queried using the authenticated user's ID.

Example:

```javascript
Task.find({
  user: req.user.userId
});
```

A user cannot access another user's tasks.

### Authentication Rate Limiting

Authentication endpoints are protected using a rate limiter to reduce repeated login/register attempts.

### Environment Variables

Sensitive configuration is stored in `.env`.

Example:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRES_IN=1d
```

`.env` is excluded from Git using `.gitignore`.

---

# 📊 MongoDB Database Design

The main MongoDB collections are:

```text
users
tasks
```

### User

```text
User
├── _id
├── name
├── email
├── password
├── role
├── createdAt
└── updatedAt
```

### Task

```text
Task
├── _id
├── title
├── description
├── status
├── priority
├── dueDate
├── user
├── createdAt
└── updatedAt
```

The `user` field references the user who created the task.

---

# ⚡ MongoDB Optimization

The task collection uses indexes to optimize user-specific queries.

### User Index

```javascript
taskSchema.index({
  user: 1
});
```

### Compound Index

```javascript
taskSchema.index({
  user: 1,
  createdAt: -1
});
```

This supports queries such as:

```javascript
Task.find({
  user: req.user.userId
}).sort({
  createdAt: -1
});
```

MongoDB `explain("executionStats")` was used to verify query execution.

The optimized query demonstrated an `IXSCAN` using:

```text
user_1_createdAt_-1
```

---

# 🗄️ MariaDB / MySQL Optimization

MariaDB was used as a separate SQL optimization exercise.

Database:

```text
securetask_sql
```

Table:

```text
task_reports
```

Structure:

```text
id
user_id
task_title
status
priority
created_at
```

A compound BTREE index was created:

```sql
CREATE INDEX idx_task_reports_user_created
ON task_reports (user_id, created_at DESC);
```

This index is designed for queries that filter by user and sort by creation date.

Example:

```sql
SELECT *
FROM task_reports
WHERE user_id = 'user1'
ORDER BY created_at DESC;
```

Query execution was analyzed using:

```sql
EXPLAIN
```

Important learning:

> The existence of an index does not guarantee that the database optimizer will use it. For very small tables, a full table scan can be cheaper than an index lookup.

---

# 🔌 API Endpoints

## Authentication

### Register

```text
POST /api/auth/register
```

Example request:

```json
{
  "name": "Test User",
  "email": "testuser@test.com",
  "password": "password123"
}
```

### Login

```text
POST /api/auth/login
```

Example request:

```json
{
  "email": "testuser@test.com",
  "password": "password123"
}
```

---

## Tasks

All task endpoints require JWT authentication.

### Create Task

```text
POST /api/tasks
```

### Get User Tasks

```text
GET /api/tasks
```

### Get Single Task

```text
GET /api/tasks/:id
```

### Update Task

```text
PUT /api/tasks/:id
```

### Delete Task

```text
DELETE /api/tasks/:id
```

Authentication header:

```text
Authorization: Bearer <JWT_TOKEN>
```

---

# 🎨 React Dashboard

The React frontend provides a dashboard where authenticated users can:

* Create tasks
* View their tasks
* Edit tasks
* Delete tasks
* View status
* View priority
* Logout

Frontend development server:

```text
http://localhost:5173
```

Backend API:

```text
http://localhost:5000
```

---

# ⚙️ Installation

## 1. Clone the repository

```bash
git clone <your-repository-url>
cd SecureTask
```

## 2. Install backend dependencies

```bash
cd backend
npm install
```

## 3. Configure environment variables

Create:

```text
backend/.env
```

Add:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRES_IN=1d
```

Do not commit `.env`.

---

## 4. Start backend

```bash
npm run dev
```

The API should run on:

```text
http://localhost:5000
```

---

## 5. Install frontend dependencies

Open another terminal:

```bash
cd frontend
npm install
```

## 6. Start frontend

```bash
npm run dev
```

The frontend should run on:

```text
http://localhost:5173
```

---

# 🧪 Testing

The application was tested using Postman and the React frontend.

Test scenarios include:

### Authentication

* User registration
* Successful login
* Invalid email/password
* Missing credentials
* Invalid JWT
* Missing JWT
* Expired JWT

### Task Management

* Create task
* Get tasks
* Get single task
* Update task
* Delete task

### Authorization

User-specific task isolation was verified.

Example:

```text
User 1
   ↓
Can access User 1 tasks
   ↓
Cannot access User 2 tasks
```

### Database

MongoDB queries were tested using `explain("executionStats")`.

MariaDB queries were tested using:

```sql
EXPLAIN
```

---

# 🔄 Git Workflow

The project uses Git for version control.

Main branches:

```text
main
develop
```

Development work is performed on:

```text
develop
```

Changes are committed and pushed to GitHub.

Example:

```bash
git add .
git commit -m "Add feature"
git push origin develop
```

---

# 🤖 GitHub Actions / CI

SecureTask includes a GitHub Actions workflow:

```text
.github/workflows/ci.yml
```

The pipeline runs automatically when changes are pushed to `develop` or `main`, and for pull requests.

The CI pipeline performs:

```text
Git Push
   ↓
GitHub Actions
   ↓
Checkout Code
   ↓
Setup Node.js
   ↓
Install Backend Dependencies
   ↓
Backend Syntax Check
   ↓
Install Frontend Dependencies
   ↓
Frontend Build
   ↓
CI Result
```

This helps identify build or code issues before changes are merged.

---

# 🏗️ Application Architecture

```text
                    ┌─────────────────┐
                    │  React Frontend │
                    │     Vite        │
                    └────────┬────────┘
                             │
                           Axios
                             │
                             ▼
                    ┌─────────────────┐
                    │ Express / Node  │
                    │      API        │
                    └────────┬────────┘
                             │
                    ┌────────┴────────┐
                    │                 │
                    ▼                 ▼
             JWT Middleware      Controllers
                                      │
                                      ▼
                                Mongoose Models
                                      │
                                      ▼
                                MongoDB Atlas
```

Separate SQL optimization environment:

```text
MariaDB
   │
   ▼
securetask_sql
   │
   ▼
task_reports
   │
   ▼
EXPLAIN + BTREE Indexes
```

---

# 📈 Project Learning Outcomes

SecureTask demonstrates practical experience with:

* REST API development
* Express.js
* Node.js
* MongoDB
* Mongoose
* MongoDB indexes
* SQL
* MariaDB/MySQL
* SQL query optimization
* MongoDB query optimization
* JWT authentication
* Password hashing
* Middleware
* API security
* React
* Axios
* Git
* GitHub
* GitHub Actions
* CI/CD fundamentals
* Environment configuration
* API testing

---

# 🔮 Future Improvements

Possible future enhancements include:

* Role-based admin dashboard
* Refresh tokens
* Email verification
* Password reset
* Task pagination improvements
* Advanced task filtering
* Search functionality
* Redis caching
* Automated unit/integration tests
* Docker support
* Production deployment
* Automated deployment through CI/CD
* Monitoring and logging

---

# 👨‍💻 Author

**Abhipriya Shandilya**

SecureTask was developed as an end-to-end learning project to demonstrate practical backend development, database optimization, security, frontend integration, and CI/CD practices.
