
const express = require("express");
const router = express.Router();

// Import Job controller
const {
  createJob,
  getJobs,
  getJobById,
  updateJob,
  deleteJob
} = require("../controllers/jobController");

// Import Authentication Middleware
const { protect } = require("../middleware/authMiddleware");

// Import Role Middleware
const { recruiterOnly } = require("../middleware/roleMiddleware");

// ==================================
// CREATE JOB (Recruiter Only)
// ==================================
router.post("/", protect, recruiterOnly, createJob);

// ==================================
// GET ALL JOBS (Public)
// ==================================
router.get("/", getJobs);

// ==================================
// GET SINGLE JOB BY ID (Public)
// ==================================
router.get("/:id", getJobById);

// ==================================
// UPDATE JOB (Recruiter Only)
// ==================================
router.put("/:id", protect, recruiterOnly, updateJob);

// ==================================
// DELETE JOB (Recruiter Only)
// ==================================
router.delete("/:id", protect, recruiterOnly, deleteJob);

module.exports = router;




