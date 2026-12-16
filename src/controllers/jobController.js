const pool = require('../config/db');

// Create a new job
const createJob = async (req, res) => {
    try {
        const {
            title,
            company,
            description,
            location,
            salary
        } = req.body;

        const [result] = await pool.query(
            `INSERT INTO jobs (title, company, description, location, salary, created_by) VALUES (?, ?, ?, ?, ?, ?)`,
            [
                title,
                company,
                description,
                location,
                salary,
                req.user.userId
            ]
        );

        res.status(201).json({
            message: 'Job created successfully',
            jobId: result.insertId
        })

    } catch (error) {
        // console.error(error);

        res.status(500).json({
            error: error.message
        });
    }
};

// Get all jobs
const getJobs = async (req, res) => {
    try {

        const [jobs] = await pool.query(
            `
            SELECT jobs.*, users.name AS recruiter
            FROM jobs
            JOIN users
            ON jobs.created_by = users.id
            ORDER BY jobs.created_at DESC
            `
        );

        res.status(200).json(jobs);

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};

// Get a job by ID
const getJobById = async (req, res) => {
    try {
        const { id: jobId } = req.params;

        const [jobs] = await pool.query(
            `
            SELECT jobs.*, users.name AS recruiter
            FROM jobs
            JOIN users
            ON jobs.created_by = users.id
            WHERE jobs.id = ?
            `,
            [jobId]
        );

        if (jobs.length === 0) {
            return res.status(404).json({
                message: "Job not found"
            });
        }

        res.status(200).json(jobs[0]);

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};

module.exports = {
    createJob,
    getJobs,
    getJobById
};