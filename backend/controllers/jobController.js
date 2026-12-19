
const mongoose = require("mongoose");
const Job = require("../models/Job");

// CREATE JOB
exports.createJob = async (req, res) => {
  try {
    const {
      title,
      description,
      requirements,
      location,
      jobType,
      salary,
      company,
      experience,
      responsibilities
    } = req.body;

    // Validate required fields
    if (!title || !description || !location || !jobType || !company) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required job details"
      });
    }

    // Create Job
    const job = await Job.create({
      title: title.trim(),
      description,
      requirements: Array.isArray(requirements)
        ? requirements
        : requirements
          ? requirements.split(/\n|,/).map(item => item.trim()).filter(Boolean)
          : [],
      responsibilities: Array.isArray(responsibilities)
        ? responsibilities
        : responsibilities
          ? responsibilities.split(/\n|,/).map(item => item.trim()).filter(Boolean)
          : [],
      location,
      jobType,
      salary,
      experience,
      company,
      postedBy: req.user._id || req.user.id
    });

    const populatedJob = await Job.findById(job._id)
      .populate("company")
      .populate("postedBy", "name email");

    return res.status(201).json({
      success: true,
      message: "Job created successfully",
      job: populatedJob
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// GET ALL JOBS
exports.getJobs = async (req, res) => {
  try {
    const jobs = await Job.find()
      .populate("company")
      .populate("postedBy", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: jobs.length,
      jobs
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// GET SINGLE JOB BY ID
exports.getJobById = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Job ID"
      });
    }

    const job = await Job.findById(id)
      .populate("company")
      .populate("postedBy", "name email");

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found"
      });
    }

    return res.status(200).json({
      success: true,
      job
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// UPDATE JOB
exports.updateJob = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Job ID"
      });
    }

    const job = await Job.findById(id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found"
      });
    }

    const userId = req.user._id || req.user.id;

    if (job.postedBy.toString() !== userId.toString()) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to update this job"
      });
    }

    const allowedFields = [
      "title",
      "description",
      "requirements",
      "responsibilities",
      "location",
      "jobType",
      "salary",
      "experience",
      "status"
    ];

    const updateData = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updateData[field] = req.body[field];
      }
    });

    const updatedJob = await Job.findByIdAndUpdate(
      id,
      { $set: updateData },
      {
        new: true,
        runValidators: true
      }
    )
      .populate("company")
      .populate("postedBy", "name email");

    return res.status(200).json({
      success: true,
      message: "Job updated successfully",
      job: updatedJob
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// DELETE JOB
exports.deleteJob = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Job ID"
      });
    }

    const job = await Job.findById(id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found"
      });
    }

    const userId = req.user._id || req.user.id;

    if (job.postedBy.toString() !== userId.toString()) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to delete this job"
      });
    }

    await job.deleteOne();

    return res.status(200).json({
      success: true,
      message: "Job deleted successfully"
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};




