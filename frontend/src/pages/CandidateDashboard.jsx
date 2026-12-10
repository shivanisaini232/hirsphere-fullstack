
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

function CandidateDashboard() {
  const auth = useAuth();
  const user = auth?.user;

  const candidateName =
    user?.name || user?.fullName || "Candidate";

  const [recentJobs, setRecentJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch real jobs from MongoDB
  useEffect(() => {
    const fetchRecentJobs = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(`${API_URL}/jobs`);

        if (!response.ok) {
          throw new Error("Unable to fetch jobs.");
        }

        const data = await response.json();

        const jobsList = Array.isArray(data.jobs)
          ? data.jobs
          : [];

        // Only use actual MongoDB ObjectIds
        const validJobs = jobsList.filter(
          (job) =>
            job._id &&
            /^[a-f\d]{24}$/i.test(String(job._id))
        );

        setRecentJobs(validJobs.slice(0, 3));
      } catch (err) {
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    fetchRecentJobs();
  }, []);

  return (
    <div className="candidate-dashboard">

      {/* Dashboard Header */}
      <div className="candidate-dashboard-header">
        <div>
          <p className="candidate-dashboard-subtitle">
            Candidate Panel
          </p>

          <h1>Welcome, {candidateName}!</h1>

          <p>
            Find opportunities and manage your job applications.
          </p>
        </div>

        <Link
          to="/jobs"
          className="candidate-browse-jobs-btn"
        >
          Browse Jobs
        </Link>
      </div>

      {/* Dashboard Statistics */}
      <div className="candidate-dashboard-stats">

        <div className="candidate-stat-card">
          <h3>Applications</h3>
          <strong>0</strong>
          <p>Jobs you have applied for</p>
        </div>

        <div className="candidate-stat-card">
          <h3>Shortlisted</h3>
          <strong>0</strong>
          <p>Applications shortlisted</p>
        </div>

        <div className="candidate-stat-card">
          <h3>Interviews</h3>
          <strong>0</strong>
          <p>Upcoming interviews</p>
        </div>

        <div className="candidate-stat-card">
          <h3>Saved Jobs</h3>
          <strong>0</strong>
          <p>Jobs saved for later</p>
        </div>

      </div>

      {/* Dashboard Sections */}
      <div className="candidate-dashboard-sections">

        {/* Quick Actions */}
        <section className="candidate-dashboard-section">

          <div className="candidate-section-heading">
            <h2>Quick Actions</h2>
          </div>

          <div className="candidate-quick-actions">

            <Link
              to="/jobs"
              className="candidate-action-card"
            >
              <span className="candidate-action-icon">
                ⌕
              </span>

              <div>
                <h3>Explore Jobs</h3>
                <p>Find jobs matching your skills</p>
              </div>
            </Link>

            <Link
              to="/my-applications"
              className="candidate-action-card"
            >
              <span className="candidate-action-icon">
                ▤
              </span>

              <div>
                <h3>My Applications</h3>
                <p>Track your application status</p>
              </div>
            </Link>

            <Link
              to="/profile"
              className="candidate-action-card"
            >
              <span className="candidate-action-icon">
                ♙
              </span>

              <div>
                <h3>My Profile</h3>
                <p>Update your profile details</p>
              </div>
            </Link>

          </div>
        </section>

        {/* Recommended Jobs */}
        <section className="candidate-dashboard-section">

          <div className="candidate-section-heading">
            <h2>Recommended Jobs</h2>

            <Link to="/jobs">
              View All Jobs
            </Link>
          </div>

          {loading ? (
            <div className="candidate-empty-state">
              <h3>Loading jobs...</h3>
              <p>Please wait while we find opportunities.</p>
            </div>
          ) : error ? (
            <div className="candidate-empty-state">
              <h3>Unable to load jobs</h3>
              <p>{error}</p>
            </div>
          ) : recentJobs.length === 0 ? (
            <div className="candidate-empty-state">
              <h3>No jobs available</h3>
              <p>
                New job opportunities will appear here.
              </p>
            </div>
          ) : (
            <div className="candidate-recommended-jobs">

              {recentJobs.map((job) => {
                const companyName =
                  typeof job.company === "string"
                    ? job.company
                    : job.company?.name || "Company";

                return (
                  <div
                    className="candidate-recommended-job"
                    key={job._id}
                  >

                    <div>
                      <h3>{job.title}</h3>

                      <p>{companyName}</p>

                      <span>
                        {job.location || "Location not specified"}
                      </span>
                    </div>

                    <Link to={`/jobs/${job._id}`}>
                      View Job
                    </Link>

                  </div>
                );
              })}

            </div>
          )}

        </section>

      </div>
    </div>
  );
}

export default CandidateDashboard;
