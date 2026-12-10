
import { useEffect, useState, useCallback } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  Briefcase,
  IndianRupee,
  Clock,
  Building2,
  LoaderCircle,
  AlertCircle
} from "lucide-react";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const formatList = (items) => {
  if (Array.isArray(items)) return items;

  if (typeof items === "string" && items.trim()) {
    return items
      .split(/\n|,/)
      .map((item) => item.trim())
      .filter(Boolean);
  }

  return [];
};

export default function JobDetails() {
  const { id } = useParams();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchJob = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      setJob(null);

      // Check MongoDB ObjectId
      if (!/^[a-fA-F0-9]{24}$/.test(id || "")) {
        throw new Error(
          "Invalid Job ID. Please open a job from the Jobs page."
        );
      }

      const response = await fetch(`${API_URL}/jobs/${id}`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to fetch job details."
        );
      }

      if (!data.success || !data.job) {
        throw new Error("Job details not found.");
      }

      setJob(data.job);

    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchJob();
  }, [fetchJob]);

  // Loading
  if (loading) {
    return (
      <div className="job-loading">
        <LoaderCircle size={40} className="loading-icon" />
        <h2>Loading Job Details...</h2>
        <p>Please wait while we fetch job information.</p>
      </div>
    );
  }

  // Error
  if (error || !job) {
    return (
      <div className="job-not-found">
        <AlertCircle size={45} />
        <h2>Job Not Found</h2>
        <p>{error || "This job may have been removed."}</p>

        <Link to="/jobs" className="back-to-jobs">
          <ArrowLeft size={18} />
          Browse Jobs
        </Link>

        <button
          onClick={fetchJob}
          className="retry-job-btn"
        >
          Try Again
        </button>
      </div>
    );
  }

  const jobId = job._id;

  const companyName =
    typeof job.company === "object"
      ? job.company?.name || "Company"
      : job.company || "Company";

  const requirements = formatList(job.requirements);
  const responsibilities = formatList(job.responsibilities);

  return (
    <div className="job-details-page">
      <div className="job-details-container">

        <Link to="/jobs" className="back-to-jobs">
          <ArrowLeft size={18} />
          Back to Jobs
        </Link>

        <div className="job-details-layout">

          {/* Main Job Details */}
          <main className="job-details-card">

            <div className="job-details-header">

              <div className="job-company-icon">
                <Building2 size={28} />
              </div>

              <div className="job-title-info">
                <h1>{job.title}</h1>
                <p>{companyName}</p>
              </div>

              <span className="job-type-badge">
                {job.jobType || "Not specified"}
              </span>

            </div>

            {/* Job Information */}
            <div className="job-meta">

              <span>
                <MapPin size={17} />
                {job.location || "India"}
              </span>

              <span>
                <Briefcase size={17} />
                {job.jobType || "Not specified"}
              </span>

              <span>
                <IndianRupee size={17} />
                {job.salary || "Not specified"}
              </span>

              <span>
                <Clock size={17} />
                {job.experience || "Not specified"}
              </span>

            </div>

            {/* Description */}
            <section className="job-section">
              <h2>Job Description</h2>
              <p>
                {job.description || "No description available."}
              </p>
            </section>

            {/* Requirements */}
            <section className="job-section">
              <h2>Requirements</h2>

              {requirements.length > 0 ? (
                <ul>
                  {requirements.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p>Requirements not specified.</p>
              )}
            </section>

            {/* Responsibilities */}
            <section className="job-section">
              <h2>Responsibilities</h2>

              {responsibilities.length > 0 ? (
                <ul>
                  {responsibilities.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p>Responsibilities not specified.</p>
              )}
            </section>

          </main>

          {/* Apply Sidebar */}
          <aside className="apply-sidebar">

            <h2>Ready to apply?</h2>

            <p>
              Submit your application and take the next
              step in your career.
            </p>

            <Link
              to={`/jobs/${jobId}/apply`}
              className="apply-now-btn"
            >
              Apply for this Job
            </Link>

            <div className="sidebar-info">
              <span>Company</span>
              <strong>{companyName}</strong>
            </div>

            <div className="sidebar-info">
              <span>Job Type</span>
              <strong>{job.jobType || "Not specified"}</strong>
            </div>

            <div className="sidebar-info">
              <span>Location</span>
              <strong>{job.location || "India"}</strong>
            </div>

            <div className="sidebar-info">
              <span>Experience</span>
              <strong>{job.experience || "Not specified"}</strong>
            </div>

          </aside>

        </div>
      </div>
    </div>
  );
}
