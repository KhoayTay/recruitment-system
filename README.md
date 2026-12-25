# Recruitment System

A full-stack recruitment platform built with Node.js, Express.js, MySQL, and ReactJS.

## Project Overview

Recruitment System is a web application that connects recruiters and job seekers.

The platform supports two roles:

- **Admin:** Create and manage job postings, review applicants, and update application statuses.
- **User:** Browse jobs, view job details, apply for jobs, and track application statuses.

The project aims to demonstrate RESTful API development, authentication, role-based authorization, database management, and frontend-backend integration.

## Tech Stack

### Backend
- Node.js
- Express.js
- MySQL
- mysql2
- JWT Authentication
- bcryptjs
- dotenv

### Frontend
- ReactJS
- Vite
- React Router
- CSS

### Development Tools
- Git & GitHub
- Visual Studio
- MySQL Workbench

## MVP Features

### Authentication & Authorization

- [x] User Registration
- [x] User Login
- [x] Password Hashing with bcrypt
- [x] JWT Token Generation
- [x] JWT Authentication Middleware
- [x] Role-Based Authorization (Admin/User)

### Job Management

- [x] Create Job (Admin)
- [x] View All Jobs
- [x] View Job Details
- [x] Update Job (Admin)
- [x] Delete Job (Admin)

### Application Management

- [x] Apply for Jobs
- [x] View My Applications
- [x] View Job Applicants (Admin)
- [x] Update Application Status (Admin)
- [x] Validate Job and Application Existence
- [x] Validate Application Status

### Frontend

- [x] React + Vite Setup
- [x] Backend API Integration
- [x] Job Listing Page
- [x] Job Card Component
- [x] Job Detail Page
- [x] React Router Setup
- [x] Register Page
- [x] Login Page
- [x] Authentication State Management
- [x] Apply Job Integration
- [x] My Applications Page
- [x] Admin Dashboard
- [x] Applicant Management Interface

## Database Design

The database consists of three main tables.

### Users

Stores user accounts and roles.

- id
- name
- email
- password
- role
- created_at

### Jobs

Stores job postings created by admins.

- id
- title
- company
- description
- location
- salary
- created_by
- created_at

### Applications

Stores job applications submitted by users.

- id
- user_id
- job_id
- status
- applied_at

Application statuses:

- Applied
- Interview
- Offer
- Rejected

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register a new user |
| POST | /api/auth/login | Login and receive JWT |

### Jobs

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/jobs | Get all jobs |
| GET | /api/jobs/:jobId | Get job details |
| POST | /api/jobs | Create a job (Admin) |
| PUT | /api/jobs/:jobId | Update a job (Admin) |
| DELETE | /api/jobs/:jobId | Delete a job (Admin) |
| POST | /api/jobs/:jobId/apply | Apply for a job |
| GET | /api/jobs/:jobId/applications | View applicants (Admin) |

### Applications

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/applications/my | View user's applications |
| PATCH | /api/applications/:applicationId | Update application status (Admin) |

## Project Structure

    recruitment-system/
    ├── database/
    │   └── schema.sql
    │
    ├── frontend/
    │   ├── public/
    │   ├── src/
    │   │   ├── components/
    │   │   │   ├── AdminRoute.jsx
    │   │   │   ├── ApplicationCard.jsx
    │   │   │   ├── JobCard.jsx
    │   │   │   └── NavBar.jsx
    │   │   ├── context/
    │   │   │   ├── AuthContext.js
    │   │   │   ├── AuthContext.jsx
    │   │   │   └── useAuth.js
    │   │   ├── pages/
    │   │   │   ├── AdminDashboard.jsx
    │   │   │   ├── Applicants.jsx
    │   │   │   ├── CreateJob.jsx
    │   │   │   ├── EditJob.jsx
    │   │   │   ├── JobDetail.jsx
    │   │   │   ├── JobList.jsx
    │   │   │   ├── Login.jsx
    │   │   │   ├── MyApplications.jsx
    │   │   │   └── Register.jsx
    │   │   ├── App.jsx
    │   │   ├── index.css
    │   │   └── main.jsx
    │   └── package.json
    │
    ├── src/
    │   ├── config/
    │   │   └── db.js
    │   ├── controllers/
    │   │   ├── applicationController.js
    │   │   ├── authController.js
    │   │   └── jobController.js
    │   ├── middleware/
    │   │   ├── authMiddleware.js
    │   │   └── roleMiddleware.js
    │   └── routes/
    │       ├── applicationRoutes.js
    │       ├── authRoutes.js
    │       └── jobRoutes.js
    │
    ├── server.js
    ├── package.json
    ├── .gitignore
    └── README.md

## Getting Started

### Prerequisites

- Node.js and npm
- MySQL Server
- Git

### 1. Clone Repository

    git clone https://github.com/KhoayTay/recruitment-system.git
    cd recruitment-system

### 2. Configure Database

Create the MySQL database using:

    database/schema.sql

### 3. Configure Backend

Install dependencies:

    npm install

Create a `.env` file in the project root with the following variables:

    PORT=5000
    DB_HOST=localhost
    DB_USER=root
    DB_PASSWORD=your_database_password
    DB_NAME=recruitment_system
    JWT_SECRET=your_secure_jwt_secret

Start the backend:

    node server.js

Backend API:

    http://localhost:5000

### 4. Run Frontend

Navigate to the frontend directory:

    cd frontend

Install dependencies:

    npm install

Start the development server:

    npm run dev

The frontend is typically available at:

    http://localhost:5173

## Development Progress

### Phase 1: Backend Foundation
- [x] Express Server
- [x] MySQL Integration
- [x] Database Schema
- [x] Authentication
- [x] Authorization

### Phase 2: Recruitment Workflow
- [x] Job CRUD
- [x] Job Applications
- [x] Application Status Management

### Phase 3: Frontend Development
- [x] React Setup
- [x] Job Listing
- [x] Job Detail
- [x] Login & Register
- [x] Apply Job
- [x] My Applications
- [x] Admin Dashboard
- [x] Admin Route Protection
- [x] Admin Job Management
- [x] Applicant Management

### Phase 4: Improvements & Deployment
- [ ] Enhanced Input Validation
- [ ] Search & Filter Jobs
- [ ] Pagination
- [ ] Automated Testing
- [ ] Authentication Security Improvements
- [ ] Deployment

## Project Status

**Work in Progress**

The core backend recruitment workflow has been implemented and tested locally.

The frontend currently supports browsing job listings and viewing job details.

Authentication pages, application submission, and admin management interfaces are planned for the next development stages.