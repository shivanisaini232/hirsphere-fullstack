
const mongoose = require("mongoose");
const Feedback = require("../models/feedback");
const Application = require("../models/Application");
const Job = require("../models/Job");

// CREATE FEEDBACK
exports.createFeedback = async (req, res) => {
  try {
    const {
      application,
      rating,
      comments,
      recommendation
    } = req.body;

    if (!application || rating === undefined || !recommendation) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required fields"
      });
    }

    if (!mongoose.isValidObjectId(application)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application ID"
      });
    }

    if (!Number.isInteger(Number(rating)) ||
        Number(rating) < 1 ||
        Number(rating) > 5) {
      return res.status(400).json({
        success: false,
        message: "Rating must be between 1 and 5"
      });
    }

    const allowedRecommendations = [
      "Strong Hire",
      "Hire",
      "Maybe",
      "No Hire"
    ];

    if (!allowedRecommendations.includes(recommendation)) {
      return res.status(400).json({
        success: false,
        message: "Invalid recommendation"
      });
    }

    const applicationData = await Application.findById(application);

    if (!applicationData) {
      return res.status(404).json({
        success: false,
        message: "Application not found"
      });
    }

    const job = await Job.findById(applicationData.job);

    if (!job || job.postedBy.toString() !== req.user.id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Not authorized"
      });
    }

    const existingFeedback = await Feedback.findOne({
      application
    });

    if (existingFeedback) {
      return res.status(400).json({
        success: false,
        message: "Feedback already exists for this application"
      });
    }

    const feedback = await Feedback.create({
      application,
      candidate: applicationData.candidate,
      recruiter: req.user.id,
      rating: Number(rating),
      comments,
      recommendation
    });

    res.status(201).json({
      success: true,
      message: "Feedback added successfully",
      feedback
    });

  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "Feedback already exists"
      });
    }

    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// GET CANDIDATE FEEDBACK
exports.getFeedback = async (req, res) => {
  try {
    const { candidateId } = req.params;

    if (!mongoose.isValidObjectId(candidateId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid candidate ID"
      });
    }

    const feedback = await Feedback.find({
      candidate: candidateId
    })
      .populate("candidate", "name email")
      .populate("recruiter", "name email")
      .populate("application");

    res.status(200).json({
      success: true,
      feedback
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// GET APPLICATION FEEDBACK
exports.getApplicationFeedback = async (req, res) => {
  try {
    const { applicationId } = req.params;

    if (!mongoose.isValidObjectId(applicationId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application ID"
      });
    }

    const application = await Application.findById(applicationId);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found"
      });
    }

    const job = await Job.findById(application.job);

    const isCandidate =
      application.candidate.toString() === req.user.id.toString();

    const isRecruiter =
      job && job.postedBy.toString() === req.user.id.toString();

    const isAdmin = req.user.role === "admin";

    if (!isCandidate && !isRecruiter && !isAdmin) {
      return res.status(403).json({
        success: false,
        message: "Not authorized"
      });
    }

    const feedback = await Feedback.find({
      application: applicationId
    }).populate("recruiter", "name email");

    res.status(200).json({
      success: true,
      feedback
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};




