import { Link } from "react-router-dom";


function RecruiterDashboard() {
  const stats = [
    {
      title: "Active Jobs",
      value: 5,
      description: "Currently published",
    },
    {
      title: "Total Applicants",
      value: 48,
      description: "Applications received",
    },
    {
      title: "Shortlisted",
      value: 12,
      description: "Candidates shortlisted",
    },
    {
      title: "Interviews",
      value: 6,
      description: "Interviews scheduled",
    },
  ];

  return (
    <div className="recruiter-dashboard">
      <div className="recruiter-dashboard-header">
        <div>
          <p className="recruiter-dashboard-subtitle">Recruiter Panel</p>
          <h1>Recruiter Dashboard</h1>
          <p>Manage your jobs and track candidate applications.</p>
        </div>

        <Link to="/post-job" className="recruiter-post-job-btn">
          + Post New Job
        </Link>
      </div>

      <div className="recruiter-stats-grid">
        {stats.map((stat) => (
          <div className="recruiter-stat-card" key={stat.title}>
            <h3>{stat.title}</h3>
            <div className="recruiter-stat-value">{stat.value}</div>
            <p>{stat.description}</p>
          </div>
        ))}
      </div>

      <div className="recruiter-dashboard-content">
        <section className="recruiter-dashboard-section">
          <div className="recruiter-section-header">
            <h2>Quick Actions</h2>
          </div>

          <div className="recruiter-quick-actions">
            <Link to="/post-job" className="recruiter-action-card">
              <span className="recruiter-action-icon">+</span>
              <div>
                <h3>Post a Job</h3>
                <p>Create a new job opening</p>
              </div>
            </Link>

            <Link to="/recruiter/jobs" className="recruiter-action-card">
              <span className="recruiter-action-icon">▤</span>
              <div>
                <h3>Manage Jobs</h3>
                <p>View and manage your job posts</p>
              </div>
            </Link>

            <Link
              to="/recruiter/applicants"
              className="recruiter-action-card"
            >
              <span className="recruiter-action-icon">♙</span>
              <div>
                <h3>View Applicants</h3>
                <p>Review candidate applications</p>
              </div>
            </Link>
          </div>
        </section>

        <section className="recruiter-dashboard-section">
          <div className="recruiter-section-header">
            <h2>Recent Activity</h2>
          </div>

          <div className="recruiter-empty-state">
            <div className="recruiter-empty-icon">📋</div>
            <h3>No recent activity</h3>
            <p>
              Your latest job applications and recruitment activity will appear
              here.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}

export default RecruiterDashboard;