# Recruitment System

Full-stack recruitment MVP using React, Vite, Node.js, Express, MySQL, JWT, bcrypt and Zod.

**Live frontend:** https://recruitment-system-rho-lac.vercel.app  
**Backend API:** https://recruitment-system-production-988cddec.up.railway.app

## Features

- Candidate: register, log in, browse jobs, apply, view application history and statuses.
- Admin: protected dashboard, create/edit/delete jobs, view applicants, update status (Applied, Interview, Offer, Rejected).
- Job Detail displays the existing application status instead of another Apply button.

## Technology

| Area | Stack |
| --- | --- |
| Frontend | React, Vite, React Router, CSS, Vercel |
| Backend | Node.js, Express, JWT, bcrypt, Zod, Railway |
| Database | MySQL, mysql2, Railway |

## Project structure

```text
recruitment-system/
├── database/schema.sql
├── frontend/
│   ├── src/components/
│   ├── src/context/
│   ├── src/pages/
│   ├── vercel.json
│   └── package.json
├── src/
│   ├── config/db.js
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   └── validators/
│       ├── authValidator.js
│       └── jobValidator.js
├── server.js
├── package.json
└── README.md
```

## Local setup

1. Install Node.js and MySQL, then clone the repository.
2. Review `database/schema.sql` before running it. The hosted schema uses `railway`; your local database may be named `recruitment_system`. Do not run schema creation or destructive SQL against production by accident.
3. Run `npm install` at repository root.
4. Create a local `.env` file with these keys and your own values:

```dotenv
PORT=5000
DB_HOST=localhost
DB_PORT=3306
DB_USER=your_mysql_user
DB_PASSWORD=your_mysql_password
DB_NAME=recruitment_system
JWT_SECRET=replace_with_a_strong_random_secret
```

5. Run `npm start` for the backend (Windows PowerShell can use `npm.cmd start`).
6. In a separate terminal run `cd frontend`, `npm install`, then `npm run dev`.

Vite typically runs at `http://localhost:5173`, Express at `http://localhost:5000`. The Vite development proxy forwards `/api` locally. Production uses `frontend/vercel.json` to rewrite API requests to Railway.

**Never commit real `.env` values, JWTs, or database passwords.**

## API endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Log in |
| GET | `/api/jobs` | List jobs |
| GET | `/api/jobs/:jobId` | Job details |
| POST | `/api/jobs` | Create job (Admin) |
| PATCH | `/api/jobs/:jobId` | Update job fields (Admin) |
| DELETE | `/api/jobs/:jobId` | Delete job (Admin) |
| POST | `/api/jobs/:jobId/apply` | Apply |
| GET | `/api/applications/my` | Own applications |
| GET | `/api/jobs/:jobId/applications` | Job applicants (Admin) |
| PATCH | `/api/applications/:applicationId` | Update application status (Admin) |

See `src/routes/` for definitive route definitions.

## Database

Tables: `users`, `jobs`, `applications`. The `users.email` field is unique. Foreign keys use `ON DELETE CASCADE`. The schema currently uses `users.create_at` (not `created_at`). A database-level UNIQUE constraint for `(user_id, job_id)` remains planned.

## Validation and manual tests

### Register (Zod)

| Scenario | Local result |
| --- | --- |
| Empty body | 400 with name, email and password issues |
| One-character password | 400 |
| Valid registration | 201 |
| Duplicate email | Rejected; HTTP 409 needs explicit recheck |
| Attempted `role: "admin"` | Account stored as `user`, verified in local MySQL |

### Create Job (Zod)

| Scenario | Local result |
| --- | --- |
| Empty body | 400 with all five required fields |
| Missing company | 400 |
| Empty salary | 400 |
| Whitespace-only salary | 400 |
| Title over 255 characters | 400 |
| Valid job | 201, example local `jobId: 5` |

Frontend Create Job validation has been edited to require fields, enforce input lengths and reject whitespace-only values. **Frontend UI testing is still pending.** Authorization checks (401 without JWT, 403 for non-admin) were previously tested during senior review, but not rerun for this change. Changes must be rechecked after production deployment.

## Status and next steps

**Functional MVP deployed.** Improvements in progress based on senior review:

- [x] Registration validation with Zod, manually tested locally
- [x] Create Job API validation with Zod, manually tested locally
- [ ] Verify Create Job frontend validation and production behavior
- [ ] Validate Edit Job updates consistently
- [ ] Standardize HTTP status codes and JSON error handling
- [ ] Prevent Admin from applying for jobs
- [ ] Add UNIQUE `(user_id, job_id)` after checking existing duplicates
- [ ] Automated API tests and CI
- [ ] Security headers, rate limiting, and session review
- [ ] Search, filtering, pagination, candidate profiles, and UI polish

This is a portfolio MVP, not yet a production-hardened service.
