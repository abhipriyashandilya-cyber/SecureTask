# SecureTask — Project Progress

## Project Overview

**SecureTask** is a full-stack task management application developed to practice and demonstrate modern web development, authentication, database management, query optimization, security, frontend integration, Git/GitHub, and CI/CD.

### Technology Stack

* **Backend:** Node.js, Express.js
* **Frontend:** React, Vite
* **Database:** MongoDB Atlas
* **SQL Database:** MariaDB / MySQL
* **ODM:** Mongoose
* **Authentication:** JWT
* **Password Security:** bcryptjs
* **API Client:** Axios
* **Testing:** Postman
* **Version Control:** Git + GitHub
* **CI/CD:** GitHub Actions

---

# Milestone Progress

## Milestone 1 — GitHub + Project Setup

**Status: ✅ Completed**

### Completed

* Created SecureTask project repository.
* Initialized Git locally.
* Connected local repository with GitHub.
* Created `develop` branch.
* Created project structure.
* Added `.gitignore`.
* Added environment configuration using `.env`.
* Added `.env.example`.
* Ensured sensitive `.env` files are not committed.

### Project Structure

```text
SecureTask/
├── backend/
├── frontend/
├── database/
├── docs/
├── .github/
├── .gitignore
├── README.md
└── PROGRESS.md
```

---

# Milestone 2 — Express + MongoDB

**Status: ✅ Completed**

### Completed

* Created Node.js backend.
* Configured Express.js.
* Connected backend to MongoDB Atlas.
* Configured environment variables.
* Created MongoDB connection module.
* Verified MongoDB connection successfully.
* Created Mongoose models.

### MongoDB Structure

```text
MongoDB Atlas
└── SecureTask database
    ├── users
    └── tasks
```

---

# Milestone 3 — User Registration/Login + JWT

**Status: ✅ Completed**

### Completed

* Created User model.
* Added user registration.
* Added user login.
* Added email uniqueness.
* Added password validation.
* Implemented password hashing using bcryptjs.
* Implemented password comparison.
* Implemented JWT token generation.
* Implemented JWT verification middleware.
* Added protected routes.
* Added authentication rate limiting.

### Authentication Flow

```text
Register
   ↓
Validate user input
   ↓
Hash password
   ↓
Save user
   ↓
Generate JWT
   ↓
Return token
```

### Login Flow

```text
Login
   ↓
Find user
   ↓
Compare password
   ↓
Generate JWT
   ↓
Return token
```

### Protected Request

```text
Client
   ↓
Authorization: Bearer <JWT>
   ↓
authMiddleware
   ↓
jwt.verify()
   ↓
req.user
   ↓
Protected controller
```

---

# Milestone 4 — Projects + Tasks APIs

**Status: ✅ Completed**

### Task Model

Implemented task fields:

```text
title
description
status
priority
dueDate
user
createdAt
updatedAt
```

### Task Status

```text
pending
in-progress
completed
```

### Task Priority

```text
low
medium
high
```

### API Endpoints

```text
POST   /api/auth/register
POST   /api/auth/login

POST   /api/tasks
GET    /api/tasks
GET    /api/tasks/:id
PUT    /api/tasks/:id
DELETE /api/tasks/:id
```

### User Data Isolation

Tasks are associated with the authenticated user.

Example:

```javascript
Task.find({
  user: req.user.userId
});
```

This prevents users from retrieving another user's tasks.

---

# Milestone 5 — React Frontend

**Status: ✅ Completed**

### Completed

* Created React application using Vite.
* Configured frontend development environment.
* Installed Axios.
* Connected React frontend with backend API.
* Implemented login flow.
* Implemented JWT-based authenticated requests.
* Created task dashboard.
* Added task creation UI.
* Added task listing.
* Added edit functionality.
* Added delete functionality.
* Added logout functionality.
* Added status and priority controls.

### Frontend Flow

```text
React
  ↓
Axios
  ↓
Express API
  ↓
JWT Authentication
  ↓
MongoDB
```

### Development URLs

```text
Frontend:
http://localhost:5173

Backend:
http://localhost:5000
```

---

# Milestone 6 — Security + Encryption

**Status: ✅ Completed**

### Completed

* Password hashing using bcryptjs.
* JWT authentication.
* Protected API endpoints.
* JWT validation middleware.
* User-specific authorization.
* Invalid token handling.
* Missing token handling.
* Expired token handling.
* Authentication rate limiting.
* Environment variable protection.
* `.env` excluded from Git.

### Security Tests

```text
Valid JWT
    ↓
Access granted

Missing JWT
    ↓
401 Unauthorized

Invalid JWT
    ↓
401 Unauthorized

Expired JWT
    ↓
401 Unauthorized
```

---

# Milestone 7 — MongoDB Optimization

**Status: ✅ Completed**

### Completed

Implemented MongoDB indexes for task queries.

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

This supports:

```javascript
Task.find({
  user: req.user.userId
}).sort({
  createdAt: -1
});
```

### Query Analysis

Used:

```javascript
.explain("executionStats")
```

The optimized query demonstrated:

```text
IXSCAN
```

with the compound index:

```text
user_1_createdAt_-1
```

### Important Learning

An index existing does not guarantee that MongoDB will use it.

For very small datasets, a collection scan can sometimes be cheaper than an index lookup.

---

# Milestone 8 — MySQL/MariaDB + SQL Optimization

**Status: ✅ Completed**

### Completed

* Installed/verified MariaDB through XAMPP.
* Connected using the MariaDB client.
* Created `securetask_sql` database.
* Created `task_reports` table.
* Added sample task-report data.
* Used `DESCRIBE` to inspect table structure.
* Used `SHOW INDEX` to inspect indexes.
* Used `EXPLAIN` to analyze SQL queries.
* Created a user-based index.
* Created a compound index.
* Removed the redundant single-column index.
* Verified the final compound index.

### SQL Database

```text
securetask_sql
└── task_reports
```

### Table Structure

```text
id
user_id
task_title
status
priority
created_at
```

### Final Indexes

```text
PRIMARY
└── id

idx_task_reports_user_created
├── user_id
└── created_at
```

### Compound Index

```sql
CREATE INDEX idx_task_reports_user_created
ON task_reports (user_id, created_at);
```

### Query Tested

```sql
SELECT *
FROM task_reports
WHERE user_id = 'user1'
ORDER BY created_at DESC;
```

### Query Analysis

Used:

```sql
EXPLAIN
```

to understand:

* Table scan
* Possible indexes
* Selected index
* Number of rows examined
* Sorting
* Query execution strategy

### Important Learning

The SQL optimizer may choose a full table scan even when an index exists, especially when the table contains very few records.

---

# Milestone 9 — Testing

**Status: ✅ Completed**

Testing was performed using Postman and the React frontend.

### Authentication Testing

* User registration
* Successful login
* Invalid credentials
* Missing credentials
* Missing JWT
* Invalid JWT
* Expired JWT

### Task Testing

* Create task
* Get all user tasks
* Get single task
* Update task
* Delete task

### Authorization Testing

Verified that users can access only their own tasks.

```text
User 1
   ↓
User 1 tasks     ✅

User 1
   ↓
User 2 tasks     ❌
```

### Frontend Testing

Verified:

* Login
* Dashboard loading
* Task creation
* Task listing
* Task editing
* Task deletion
* Logout
* Data persistence after refresh

---

# Milestone 10 — GitHub Actions / CI-CD

**Status: ✅ Completed**

### Completed

Created:

```text
.github/
└── workflows/
    └── ci.yml
```

### CI Pipeline

```text
Git Push
   ↓
GitHub Actions
   ↓
Checkout Code
   ↓
Setup Node.js
   ↓
Backend npm ci
   ↓
Backend Syntax Check
   ↓
Frontend npm ci
   ↓
Frontend Build
   ↓
CI Result
```

### Workflow Triggers

The workflow runs on:

```text
push → develop
push → main
pull_request → develop
pull_request → main
```

### Successful Run

The first GitHub Actions workflow run was successfully triggered from the `develop` branch.

```text
SecureTask CI #1
Commit: dc70880
Branch: develop
```

---

# Milestone 11 — README + Architecture + Final Cleanup

**Status: ✅ Completed**

### Completed

* Created/updated `README.md`.
* Documented project overview.
* Documented features.
* Documented technology stack.
* Documented project structure.
* Documented authentication flow.
* Documented API endpoints.
* Documented MongoDB optimization.
* Documented MariaDB optimization.
* Documented Git workflow.
* Documented GitHub Actions.
* Documented setup instructions.
* Documented testing.
* Documented future improvements.
* Created this `PROGRESS.md`.

---

# Final Architecture

```text
                         SecureTask
                             │
                             ▼
                    ┌─────────────────┐
                    │ React Frontend  │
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
                  ┌──────────┴──────────┐
                  │                     │
                  ▼                     ▼
          JWT Middleware           Controllers
                                        │
                                        ▼
                                  Mongoose Models
                                        │
                                        ▼
                                  MongoDB Atlas
                                        │
                                ┌───────┴───────┐
                                │               │
                              users           tasks
```

### SQL Optimization Environment

```text
MariaDB / MySQL
      ↓
securetask_sql
      ↓
task_reports
      ↓
EXPLAIN
      ↓
BTREE Indexes
      ↓
Compound Index
```

---

# Final Git Workflow

```text
Developer
    ↓
Local Changes
    ↓
git add
    ↓
git commit
    ↓
git push
    ↓
develop branch
    ↓
GitHub Actions
    ↓
Backend Check
    ↓
Frontend Build
    ↓
CI Success
```

---

# Skills Demonstrated

Through SecureTask, the following practical skills were covered:

### Backend

* Node.js
* Express.js
* REST APIs
* Controllers
* Routes
* Middleware
* Error handling

### Authentication & Security

* JWT
* bcryptjs
* Password hashing
* Authorization
* Rate limiting
* Environment variables
* User data isolation

### MongoDB

* MongoDB Atlas
* Mongoose
* Schema design
* References
* Indexes
* Compound indexes
* `explain("executionStats")`
* `IXSCAN`
* Query optimization

### SQL

* MariaDB
* Database creation
* Table creation
* INSERT
* SELECT
* `DESCRIBE`
* `SHOW INDEX`
* `EXPLAIN`
* BTREE indexes
* Compound indexes
* SQL optimization

### Frontend

* React
* Vite
* Axios
* API integration
* Authentication state
* CRUD UI

### DevOps

* Git
* GitHub
* Branching
* Commits
* Pull Requests
* GitHub Actions
* CI/CD fundamentals

---

# Final Project Status

```text
Milestone 1   ✅ GitHub + Project Setup
Milestone 2   ✅ Express + MongoDB
Milestone 3   ✅ Registration/Login + JWT
Milestone 4   ✅ Projects + Tasks APIs
Milestone 5   ✅ React Frontend
Milestone 6   ✅ Security + Encryption
Milestone 7   ✅ MongoDB Optimization
Milestone 8   ✅ MySQL + SQL Optimization
Milestone 9   ✅ Testing
Milestone 10  ✅ GitHub Actions / CI-CD
Milestone 11  ✅ README + Architecture + Final Cleanup
```

## 🎯 Overall Status

**SecureTask — COMPLETED ✅**

The project demonstrates an end-to-end full-stack workflow covering application development, authentication, database design, NoSQL and SQL optimization, frontend integration, testing, version control, and continuous integration.
