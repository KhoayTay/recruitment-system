# Recruitment System

Simple recruitment platform built with:

- Node.js
- Express.js
- MySQL
- JWT Authentication

## Project Overview

This project is a simple recruitment platform where:

- Admin can create and manage job postings.
- Users can browse available jobs.
- Users can apply for jobs.
- Users can track their applications.

## MVP Features

### Authentication

- [x] User Register
- [x] User Login
- [ ] JWT Authentication Middleware
- [ ] Role Authorization (Admin/User)

### Admin

- [ ] Login
- [ ] Create Job Posting
- [ ] Update Job Posting
- [ ] Delete Job Posting
- [ ] View Job Applications

### User

- [ ] Register
- [ ] Login
- [ ] View Job Listings
- [ ] View Job Details
- [ ] Apply for Jobs
- [ ] View Applied Jobs

### Frontend

- [ ] Login Page
- [ ] Register Page
- [ ] Job Listing Page
- [ ] Job Detail Page
- [ ] My Applications Page
- [ ] Admin Dashboard

## Database Design

### Users

- id
- name
- email
- password
- role

### Jobs

- id
- title
- company
- description
- created_by

### Applications

- id
- user_id
- job_id
- status

## Current Progress

- [x] MySQL Setup
- [x] Register API
- [x] Login API
- [x] Password Hashing (bcrypt)
- [x] JWT Token Generation
- [ ] JWT Middleware
- [ ] Job CRUD
- [ ] Apply Job
- [ ] React Frontend