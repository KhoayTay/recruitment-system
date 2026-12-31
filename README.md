# Recruitment System

A full-stack recruitment platform built with Node.js, Express.js, MySQL, and React.

- **Live website:** https://recruitment-system-rho-lac.vercel.app
- **Backend API:** https://recruitment-system-production-988cddec.up.railway.app
- **Status:** Functional MVP deployed; quality improvements in progress.

## Project Overview

Recruitment System connects job seekers and recruiters through two roles:

- **User:** Register, log in, browse jobs, apply, and track application status.
- **Admin:** Create, edit, and delete jobs; review applicants; update application status.

The project demonstrates REST APIs, JWT authentication, role-based authorization, relational database design, and React/Express integration.

## Tech Stack

**Backend:** Node.js, Express.js, MySQL, mysql2, JWT, bcryptjs, dotenv, Zod (registration validation).

**Frontend:** React, Vite, React Router, CSS.

**Development:** Git, GitHub, Visual Studio, MySQL Workbench.

**Hosting:** Vercel (frontend), Railway (Express and MySQL).

## MVP Features

### Authentication & Authorization

- [x] User registration and login
- [x] Password hashing with bcrypt
- [x] JWT generation and authentication middleware
- [x] Admin/User role authorization
- [x] Zod validation for registration (tested locally; production verification pending)

### Job Management

- [x] Create, view, update, and delete jobs
- [x] Admin-only job mutations

### Application Management

- [x] Apply for a job and prevent duplicate applications at API level
- [x] View own applications and application statuses
- [x] View applicants for a job (Admin)
- [x] Update status (Admin): Applied, Interview, Offer, Rejected
- [x] Validate job/application existence and allowed statuses

### Frontend

- [x] Job listing, job card, and job detail pages
- [x] Login, register, authentication state, and logout
- [x] Apply Job integration and status-aware Job Detail
- [x] My Applications page
- [x] Admin Dashboard and protected admin routes
- [x] Create/Edit/Delete Job UI and applicant management UI

## Database Design

Three tables support the main workflows:

| Table | Fields |
| --- | --- |
| `users` | `id`, `name`, `email`, `password`, `role`, `create_at` |
| `jobs` | `id`, `title`, `company`, `description`, `location`, `salary`, `created_by`, `created_at` |
| `applications` | `id`, `user_id`, `job_id`, `status`, `applied_at` |

`users.email` is unique. Foreign keys link jobs to creators and applications to users/jobs. The current schema uses `ON DELETE CASCADE`, so deleting a job also deletes its applications. A database-level unique constraint on `(user_id, job_id)` is still planned.

## API Endpoints

### Authentication

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login and receive JWT |

### Jobs

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/jobs` | List jobs |
| GET | `/api/jobs/:jobId` | Job details |
| POST | `/api/jobs` | Create job (Admin) |
| PATCH | `/api/jobs/:jobId` | Partially update job (Admin) |
| DELETE | `/api/jobs/:jobId` | Delete job (Admin) |
| POST | `/api/jobs/:jobId/apply` | Apply for a job |
| GET | `/api/jobs/:jobId/applications` | View applicants (Admin) |

### Applications

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/applications/my` | View own applications |
| PATCH | `/api/applications/:applicationId` | Update application status (Admin) |

## Project Structure

```text
recruitment-system/
├── database/
│   └── schema.sql
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── vercel.json
│   └── package.json
├── src/
│   ├── config/db.js
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   └── validators/authValidator.js
├── server.js
├── package.json
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Node.js and npm
- MySQL Server
- Git

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
cd recruitment-system
```

### 2. Configure the database

Import `database/schema.sql` into a local MySQL database. **Check its `USE` statement first:** the hosted database is named `railway`, while the local database may be named `recruitment_system`. Do not run destructive SQL against production.

### 3. Configure the backend

Install dependencies at the repository root:

```bash
npm install
```

Create a local `.env` file with values appropriate for your machine:

```dotenv
PORT=5000
DB_HOST=localhost
DB_PORT=3306
DB_USER=your_mysql_user
DB_PASSWORD=your_mysql_password
DB_NAME=recruitment_system
JWT_SECRET=replace_with_a_strong_random_secret
```

Never commit real `.env` values. Start the backend:

```bash
npm start
```

Local API: `http://localhost:5000`.

### 4. Run the frontend

In a separate terminal:

```bash
cd frontend
npm install
npm run dev
```

Vite typically serves the frontend at `http://localhost:5173`. The local Vite proxy forwards `/api` requests to Express; `frontend/vercel.json` provides the production rewrite to Railway.

## Development Progress

### Phase 1: Backend Foundation
- [x] Express and MySQL setup
- [x] Database schema
- [x] JWT authentication and role authorization

### Phase 2: Recruitment Workflow
- [x] Job CRUD
- [x] Job applications and status management

### Phase 3: Frontend Development & Deployment
- [x] React pages for candidates and admins
- [x] Role-protected navigation
- [x] Vercel and Railway deployment

### Phase 4: Improvements (in progress)
- [x] Register API validation with Zod, tested locally
- [ ] Validate Create/Edit Job and align Salary rules across UI/API/schema
- [ ] Standardize HTTP error codes and JSON error handling
- [ ] Block Admin job applications
- [ ] Add database UNIQUE constraint for duplicate applications
- [ ] Automated API tests and CI
- [ ] Security hardening (rate limiting, headers, session handling)
- [ ] Search, filtering, pagination, candidate profiles, and UI polish
