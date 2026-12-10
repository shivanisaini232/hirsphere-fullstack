const express = require("express");
const router = express.Router();

const {
  saveJob,
  getSavedJobs,
  removeSavedJob
} = require("../controllers/savedjobController");

const { protect } = require("../middleware/authMiddleware");
const { candidateOnly } = require("../middleware/roleMiddleware");

router.post("/:jobId", protect, candidateOnly, saveJob);

router.get("/", protect, candidateOnly, getSavedJobs);

router.delete("/:jobId", protect, candidateOnly, removeSavedJob);

module.exports = router;



