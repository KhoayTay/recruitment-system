const pool = require("../config/db");

// @desc    Apply for a job
const applyJob = async (req, res) => {
    try {
        const userId = req.user.userId;
        const jobId = req.params.jobId;

        // Check if the job exists
        const [job] = await pool.query(
            `
            SELECT *
            FROM jobs
            WHERE id = ?
            `,
            [jobId]
        );

        if (job.length === 0) {
            return res.status(404).json({
                message: "Job not found"
            });
        }

        const [existingApplication] = await pool.query(
            `
            SELECT *
            FROM applications
            WHERE user_id = ?
            AND job_id = ?
            `,
            [userId, jobId]
        );

        if (existingApplication.length > 0) {
            return res.status(400).json({
                message: "Already applied for this job"
            });
        }

        await pool.query(
            `
            INSERT INTO applications (user_id, job_id)
            VALUES (?, ?)
            `,
            [userId, jobId]
        );

        res.status(201).json({
            message: "Application submitted successfully"
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};

// @desc    Get all applications for the logged-in user
const getMyApplications = async (req, res) => {

    try {

        const userId = req.user.userId;
    
        const [applications] = await pool.query(
            `
            SELECT
                    applications.id,
                    applications.job_id,
                    applications.status,
                    applications.applied_at,

                    jobs.title,
                    jobs.company,
                    jobs.location,
                    jobs.salary

            FROM applications

            JOIN jobs
            ON applications.job_id = jobs.id
            WHERE applications.user_id = ?
            ORDER BY applications.applied_at DESC
            `,
            [userId]
        );

        res.status(200).json({
            applications
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }

};

// @desc    Get all applications for a specific job (Admin only)
const getCandidateApplications = async (req, res) => {

    try {
        const jobId = req.params.jobId;

        const [applications] = await pool.query(
            `
            SELECT
                applications.id,
                applications.status,
                applications.applied_at,
                users.id AS user_id,
                users.name,
                users.email

            FROM applications
            JOIN users
            ON applications.user_id = users.id
            WHERE applications.job_id = ?
            ORDER BY applications.applied_at DESC
            `,
            [jobId]
        );

        res.status(200).json({
            applications
        });

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

};

const updateApplicationStatus = async (req, res) => {

    try {
        const { applicationId } = req.params;
        const { status } = req.body;

        // Check if the status is valid
        const allowedStatus = [
            "Applied",
            "Interview",
            "Offer",
            "Rejected"
        ];

        if (!allowedStatus.includes(status)) {
            return res.status(400).json({
                message: "Invalid status"
            });
        }

        // Check if the application exists
        const [applications] = await pool.query(
            `
            SELECT *
            FROM applications
            WHERE id = ?
            `,
                [applicationId]
        );

        if (applications.length === 0) {

            return res.status(404).json({
                message: "Application not found"
            });

        }

        await pool.query(
            `
            UPDATE applications
            SET status = ?
            WHERE id = ?
            `,
            [status, applicationId]
        );

        res.status(200).json({
            message: "Application status updated"
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }

}

module.exports = {
    applyJob,
    getMyApplications,
    getCandidateApplications,
    updateApplicationStatus
};