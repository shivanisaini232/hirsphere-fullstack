
const express = require("express");
const router = express.Router();

const {
  applyJob,
  getMyApplications,
  getJobApplications,
  updateApplicationStatus
} = require("../controllers/applicationController");

const { protect } = require("../middleware/authMiddleware");

const {
  candidateOnly,
  recruiterOnly
} = require("../middleware/roleMiddleware");

// Candidate applies for a job
router.post("/", protect, candidateOnly, applyJob);

// Candidate gets their own applications
router.get("/my-applications", protect, candidateOnly, getMyApplications);

// Recruiter gets applications for their job
router.get("/job/:jobId", protect, recruiterOnly, getJobApplications);

// Recruiter updates application status
router.put(
  "/:id/status",
  protect,
  recruiterOnly,
  updateApplicationStatus
);

module.exports = router;




