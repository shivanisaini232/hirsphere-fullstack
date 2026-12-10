const User = require("../models/User");
const Job = require("../models/Job");
const Application = require("../models/Application");

// GET RECRUITER PROFILE
exports.getRecruiterProfile = async (req, res) => {
  try {
    const recruiter = await User.findOne({
      _id: req.user.id,
      role: "recruiter"
    }).select("-password");

    if (!recruiter) {
      return res.status(404).json({
        success: false,
        message: "Recruiter not found"
      });
    }

    res.status(200).json({
      success: true,
      recruiter
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// UPDATE RECRUITER PROFILE
exports.updateRecruiterProfile = async (req, res) => {
  try {
    const allowedFields = ["name", "phone", "profilePicture"];
    const updateData = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updateData[field] = req.body[field];
      }
    });

    const recruiter = await User.findOneAndUpdate(
      {
        _id: req.user.id,
        role: "recruiter"
      },
      { $set: updateData },
      {
        new: true,
        runValidators: true
      }
    ).select("-password");

    if (!recruiter) {
      return res.status(404).json({
        success: false,
        message: "Recruiter not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Recruiter profile updated successfully",
      recruiter
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// GET RECRUITER DASHBOARD
exports.getRecruiterDashboard = async (req, res) => {
  try {
    const recruiterId = req.user.id;

    const recruiterJobs = await Job.find({
      postedBy: recruiterId
    }).select("_id");

    const jobIds = recruiterJobs.map((job) => job._id);

    const [
      totalJobs,
      activeJobs,
      totalApplications,
      shortlisted,
      interviews,
      selected,
      rejected
    ] = await Promise.all([
      Job.countDocuments({ postedBy: recruiterId }),
      Job.countDocuments({
        postedBy: recruiterId,
        status: "Active"
      }),
      Application.countDocuments({
        job: { $in: jobIds }
      }),
      Application.countDocuments({
        job: { $in: jobIds },
        status: "Shortlisted"
      }),
      Application.countDocuments({
        job: { $in: jobIds },
        status: "Interview"
      }),
      Application.countDocuments({
        job: { $in: jobIds },
        status: "Selected"
      }),
      Application.countDocuments({
        job: { $in: jobIds },
        status: "Rejected"
      })
    ]);

    res.status(200).json({
      success: true,
      dashboard: {
        totalJobs,
        activeJobs,
        totalApplications,
        shortlisted,
        interviews,
        selected,
        rejected
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// GET RECRUITER'S JOBS
exports.getRecruiterJobs = async (req, res) => {
  try {
    const jobs = await Job.find({
      postedBy: req.user.id
    })
      .populate("company")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: jobs.length,
      jobs
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// GET RECRUITER'S APPLICATIONS
exports.getRecruiterApplications = async (req, res) => {
  try {
    const recruiterJobs = await Job.find({
      postedBy: req.user.id
    }).select("_id");

    const jobIds = recruiterJobs.map((job) => job._id);

    const applications = await Application.find({
      job: { $in: jobIds }
    })
      .populate("job")
      .populate("candidate", "name email phone")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: applications.length,
      applications
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};



