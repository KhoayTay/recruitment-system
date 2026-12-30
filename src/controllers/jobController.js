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
        const { jobId } = req.params;

        // Validate jobId
        if (!/^[1-9]\d*$/.test(jobId)) {
            return res.status(400).json({
                message: "Invalid job ID"
            });
        }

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

const updateJob = async (req, res) => {

    try {
        const { jobId } = req.params;

        // Validate jobId
        if (!/^[1-9]\d*$/.test(jobId)) {
            return res.status(400).json({
                message: "Invalid job ID"
            });
        }

        const {
            title,
            company,
            description,
            location,
            salary
        } = req.body;

        const [fields] = [
            title,
            company,
            description,
            location,
            salary
        ];

        if (Object.values(fields).some(
            value => typeof value !== "string" || value.trim() === ""
        )) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const [result] = await pool.query(
            `
            UPDATE jobs

            SET title = ?,
                company = ?,
                description = ?,
                location = ?,
                salary = ?

            WHERE id = ?
            `,
            [
                title.trim(),
                company.trim(),
                description.trim(),
                location.trim(),
                salary.trim(),
                jobId
            ]
        );

        if (result.effectedRows === 0) {
            return res.status(404).json({
                message: "Job not found"
            });
        }

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Fail to update job"
        });
    }

};

const deleteJob = async (req, res) => {

    try {
        const { jobId } = req.params;

        // Validate jobId
        if (!/^[1-9]\d*$/.test(jobId)) {
            return res.status(400).json({
                message: "Invalid job ID"
            });
        }

        const [result] = await pool.query(
            `
            DELETE FROM jobs
            WHERE id = ?
            `,
            [jobId]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Job not found"
            });
        }

        res.status(200).json({
            message: "Job deleted successfully"
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Failed to delete job"
        });
    }

};

module.exports = {
    createJob,
    getJobs,
    getJobById,
    updateJob,
    deleteJob
};