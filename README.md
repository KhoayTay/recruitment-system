# Recruitment System

A simple recruitment platform built with Node.js, Express.js, MySQL, and JWT Authentication.

## Project Overview

This project simulates a basic recruitment platform where:

- Admin can create and manage job postings.
- Users can browse available jobs.
- Users can apply for jobs.
- Users can track their applications.

## Tech Stack

### Backend

- Node.js
- Express.js
- MySQL
- JWT Authentication
- bcryptjs

### Development Tools

- Git
- GitHub
- MySQL Workbench
- VS Code / Visual Studio

## Database Design

### Users

| Field | Type |
|---------|---------|
| id | INT |
| name | VARCHAR |
| email | VARCHAR |
| password | VARCHAR |
| role | ENUM(admin,user) |

### Jobs

| Field | Type |
|---------|---------|
| id | INT |
| title | VARCHAR |
| company | VARCHAR |
| description | TEXT |
| location | VARCHAR |
| salary | VARCHAR |
| created_by | INT |

### Applications

| Field | Type |
|---------|---------|
| id | INT |
| user_id | INT |
| job_id | INT |
| status | ENUM |

## MVP Features

### Authentication

- [x] User Register
- [x] User Login
- [x] JWT Authentication Middleware
- [x] Role Authorization (Admin/User)

### Admin

- [x] Admin Role
- [x] Protected Admin Route
- [ ] Create Job Posting
- [ ] Update Job Posting
- [ ] Delete Job Posting
- [ ] View Job Applications

### User

- [x] Register
- [x] Login
- [ ] View Job Listings
- [ ] View Job Details
- [ ] Apply for Jobs
- [ ] View Applied Jobs

### Frontend

- [ ] React Setup
- [ ] Login Page
- [ ] Register Page
- [ ] Job Listing Page
- [ ] Job Detail Page
- [ ] My Applications Page
- [ ] Admin Dashboard

## Current Progress

- [x] MySQL Database Setup
- [x] Database Schema Design
- [x] Users Table
- [x] Jobs Table
- [x] Applications Table
- [x] Password Hashing with bcrypt
- [x] JWT Token Generation
- [x] JWT Verification Middleware
- [x] Role-Based Authorization
- [ ] Job Management APIs
- [ ] Application APIs
- [ ] React Frontend

## Project Structure

```text
recruitment-system/
│
├── database/
│   └── schema.sql
│
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   └── routes/
│
├── README.md
├── .gitignore
├── package.json
└── server.js
```

## Roadmap

### Phase 1 ✅

- Authentication
- Authorization
- Database Design

### Phase 2

- Job Management
- Application Management

### Phase 3

- React Frontend
- Admin Dashboard

### Phase 4

- Deployment
- Production Improvements