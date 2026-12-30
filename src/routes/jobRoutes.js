const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/roleMiddleware");

const {
    createJob,
    getJobs,
    getJobById,
    updateJob,
    deleteJob
} = require("../controllers/jobController");

const {
    applyJob,
    getCandidateApplications
} = require("../controllers/applicationController");

// Create a new job
router.post(
    "/",
    protect,
    adminOnly,
    createJob
);

// Get all jobs
router.get(
    "/",
    getJobs
);

// Get a job by ID
router.get(
    "/:jobId",
    getJobById
);

// User apply for a job
router.post(
    "/:jobId/apply",
    protect,
    applyJob
);

// Admin get all applications from a job
router.get(
    "/:jobId/applications",
    protect,
    adminOnly,
    getCandidateApplications
);

// Admin update a job by ID
router.patch(
    "/:jobId",
    protect,
    adminOnly,
    updateJob
);

// Admin delete a job by ID
router.delete(
    "/:jobId",
    protect,
    adminOnly,
    deleteJob
);

module.exports = router;
