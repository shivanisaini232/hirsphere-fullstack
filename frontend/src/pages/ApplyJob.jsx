
import { useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Send, Briefcase } from "lucide-react";
import { jobs } from "../Data/Jobs";


export default function ApplyJob() {
  const { id } = useParams();
  const navigate = useNavigate();

  const job = jobs.find(
    (item) => String(item._id || item.id) === String(id)
  );

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    resume: "",
    coverLetter: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!job) return;

    setLoading(true);

    try {
      // Backend API connection is still required
      setMessage(
        "Application form is ready. Connect the backend API to submit your application."
      );
    } finally {
      setLoading(false);
    }
  };

  if (!job) {
    return (
      <div className="apply-job-not-found">
        <h2>Job Not Found</h2>
        <p>This job is not available.</p>
        <Link to="/jobs">Browse Jobs</Link>
      </div>
    );
  }

  return (
    <div className="apply-job-page">
      <div className="apply-job-container">

        <Link
          to={`/jobs/${job._id || job.id}`}
          className="apply-job-back"
        >
          <ArrowLeft size={18} />
          Back to Job Details
        </Link>

        <div className="apply-job-card">

          <div className="apply-job-heading">
            <div className="apply-job-icon">
              <Briefcase size={28} />
            </div>

            <h1>Apply for this Job</h1>

            <p>
              Applying for <strong>{job.title}</strong> at{" "}
              <strong>{job.company}</strong>
            </p>
          </div>

          <form
            className="apply-job-form"
            onSubmit={handleSubmit}
          >

            <div className="apply-job-field">
              <label>Full Name *</label>
              <input
                type="text"
                name="fullName"
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="apply-job-field">
              <label>Email Address *</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="apply-job-field">
              <label>Phone Number *</label>
              <input
                type="tel"
                name="phone"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="apply-job-field">
              <label>Resume Link</label>
              <input
                type="url"
                name="resume"
                placeholder="Paste your resume link"
                value={formData.resume}
                onChange={handleChange}
              />
            </div>

            <div className="apply-job-field">
              <label>Cover Letter</label>
              <textarea
                name="coverLetter"
                rows="5"
                placeholder="Tell the employer why you are suitable..."
                value={formData.coverLetter}
                onChange={handleChange}
              />
            </div>

            {message && (
              <p className="apply-job-message">{message}</p>
            )}

            <button
              type="submit"
              className="apply-job-submit"
              disabled={loading}
            >
              <Send size={18} />
              {loading ? "Submitting..." : "Submit Application"}
            </button>

          </form>
        </div>
      </div>
    </div>
  );
}
