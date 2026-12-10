
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, BriefcaseBusiness } from "lucide-react";


export default function PostJob() {
  const [formData, setFormData] = useState({
    title: "",
    company: "",
    location: "",
    jobType: "Full-time",
    salary: "",
    experience: "",
    description: "",
    requirements: "",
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

    const token = localStorage.getItem("token");

    if (!token) {
      setMessage("Please login first to publish a job.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("http://localhost:5000/api/jobs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to publish job");
      }

      setMessage("Job published successfully!");

      setFormData({
        title: "",
        company: "",
        location: "",
        jobType: "Full-time",
        salary: "",
        experience: "",
        description: "",
        requirements: "",
      });
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="post-job-page">
      <div className="post-job-container">
        <Link to="/dashboard" className="post-job-back">
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>

        <div className="post-job-heading">
          <div className="post-job-icon">
            <BriefcaseBusiness size={28} />
          </div>
          <div>
            <h1>Post a New Job</h1>
            <p>Find the right candidate for your team.</p>
          </div>
        </div>

        <form className="post-job-form" onSubmit={handleSubmit}>
          <div className="post-job-grid">
            <div className="post-job-field">
              <label htmlFor="title">Job Title *</label>
              <input
                id="title"
                name="title"
                type="text"
                placeholder="e.g. Frontend Developer"
                value={formData.title}
                onChange={handleChange}
                required
              />
            </div>

            <div className="post-job-field">
              <label htmlFor="company">Company Name *</label>
              <input
                id="company"
                name="company"
                type="text"
                placeholder="Enter company name"
                value={formData.company}
                onChange={handleChange}
                required
              />
            </div>

            <div className="post-job-field">
              <label htmlFor="location">Job Location *</label>
              <input
                id="location"
                name="location"
                type="text"
                placeholder="e.g. Remote, Delhi"
                value={formData.location}
                onChange={handleChange}
                required
              />
            </div>

            <div className="post-job-field">
              <label htmlFor="jobType">Job Type *</label>
              <select
                id="jobType"
                name="jobType"
                value={formData.jobType}
                onChange={handleChange}
                required
              >
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Internship">Internship</option>
                <option value="Contract">Contract</option>
              </select>
            </div>

            <div className="post-job-field">
              <label htmlFor="salary">Salary</label>
              <input
                id="salary"
                name="salary"
                type="text"
                placeholder="e.g. ₹4–6 LPA"
                value={formData.salary}
                onChange={handleChange}
              />
            </div>

            <div className="post-job-field">
              <label htmlFor="experience">Experience</label>
              <input
                id="experience"
                name="experience"
                type="text"
                placeholder="e.g. 0–2 years"
                value={formData.experience}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="post-job-field">
            <label htmlFor="description">Job Description *</label>
            <textarea
              id="description"
              name="description"
              rows="6"
              placeholder="Describe the role and responsibilities..."
              value={formData.description}
              onChange={handleChange}
              required
            />
          </div>

          <div className="post-job-field">
            <label htmlFor="requirements">Requirements</label>
            <textarea
              id="requirements"
              name="requirements"
              rows="5"
              placeholder="Enter required skills and qualifications..."
              value={formData.requirements}
              onChange={handleChange}
            />
          </div>

          {message && (
            <p className="post-job-message">{message}</p>
          )}

          <button
            type="submit"
            className="post-job-submit"
            disabled={loading}
          >
            {loading ? "Publishing..." : "Publish Job"}
          </button>
        </form>
      </div>
    </div>
  );
}
