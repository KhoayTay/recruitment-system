const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");

const {
	getMyApplications,
	updateApplicationStatus
} = require("../controllers/applicationController");
const adminOnly = require("../middleware/roleMiddleware");

// Get all applications for the logged-in user
router.get(
	"/my",
	protect,
	getMyApplications
);

// Admin update application status
router.patch(
	"/:applicationId",
	protect,
	adminOnly,
	updateApplicationStatus
);

module.exports = router;