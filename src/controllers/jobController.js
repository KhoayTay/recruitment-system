const pool = require('../config/db');
const { createJobSchema } = require("../validators/jobValidator");

// Create a new job
const createJob = async (req, res) => {
    try {
        const validation = createJobSchema.safeParse(req.body);

        if (!validation.success) {
            return res.status(400).json({
                message: "Validation failed",
                errors: validation.error.issues.map((issue) => ({
                    field: issue.path.join("."),
                    message: issue.message
                }))
            });
        }

        const {
            title,
            company,
            description,
            location,
            salary
        } = validation.data;

        const [result] = await pool.query(
            `
            INSERT INTO jobs
            (title, company, description, location, salary, created_by)
            VALUES (?, ?, ?, ?, ?, ?)
            `,
            [
                title,
                company,
                description,
                location,
                salary,
                req.user.userId
            ]
        );

        return res.status(201).json({
            message: "Job created successfully",
            jobId: result.insertId
        });

    } catch (error) {
        console.error("Create job error:", error);

        return res.status(500).json({
            message: "Internal server error"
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

        if (!/^[1-9]\d*$/.test(jobId)) {
            return res.status(400).json({
                message: "Invalid job ID"
            });
        }

        const allowedFields = [
            "title",
            "company",
            "description",
            "location",
            "salary"
        ];

        const updates = Object.entries(req.body ?? {});

        if (
            updates.length === 0 ||
            updates.some(([key]) => !allowedFields.includes(key))
        ) {
            return res.status(400).json({
                message: "No valid fields provided"
            });
        }

        const hasInvalidValue = updates.some(
            ([, value]) =>
                typeof value !== "string" ||
                value.trim() === ""
        );

        if (hasInvalidValue) {
            return res.status(400).json({
                message: "Invalid field value"
            });
        }

        const setClause = updates
            .map(([key]) => `${key} = ?`)
            .join(", ");

        const values = updates.map(
            ([, value]) => value.trim()
        );

        const [result] = await pool.query(
            `UPDATE jobs SET ${setClause} WHERE id = ?`,
            [...values, jobId]
        );

        if (result.affectedRows === 0) {
            const [existingJobs] = await pool.query(
                "SELECT id FROM jobs WHERE id = ?",
                [jobId]
            );

            if (existingJobs.length === 0) {
                return res.status(404).json({
                    message: "Job not found"
                });
            }
        }

        return res.status(200).json({
            message: "Job updated successfully"
        });

    } catch (error) {
        console.error("Update job error:", error);

        return res.status(500).json({
            message: "Failed to update job"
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