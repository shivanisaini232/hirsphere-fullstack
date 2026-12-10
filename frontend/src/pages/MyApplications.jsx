
import { Link } from "react-router-dom";
import { BriefcaseBusiness, CalendarDays, Clock } from "lucide-react";

const applications = [
  {
    id: 1,
    jobTitle: "Frontend Developer",
    company: "TechNova",
    location: "Remote",
    status: "Under Review",
    appliedDate: "Recently",
  },
  {
    id: 2,
    jobTitle: "MERN Stack Developer",
    company: "CodeSphere",
    location: "India",
    status: "Shortlisted",
    appliedDate: "Recently",
  },
];

export default function MyApplications() {
  return (
    <div className="my-applications-page">
      <div className="my-applications-container">
        <div className="my-applications-heading">
          <div>
            <h1>My Applications</h1>
            <p>Track the jobs you've applied for.</p>
          </div>

          <Link to="/jobs" className="my-applications-browse">
            Browse Jobs
          </Link>
        </div>

        <div className="my-applications-summary">
          <div className="my-applications-summary-icon">
            <BriefcaseBusiness size={24} />
          </div>

          <div>
            <span>Total Applications</span>
            <strong>{applications.length}</strong>
          </div>
        </div>

        <div className="my-applications-list">
          {applications.length > 0 ? (
            applications.map((application) => (
              <article
                className="my-application-card"
                key={application.id}
              >
                <div className="my-application-company-icon">
                  <BriefcaseBusiness size={25} />
                </div>

                <div className="my-application-details">
                  <h2>{application.jobTitle}</h2>
                  <p className="my-application-company">
                    {application.company}
                  </p>

                  <div className="my-application-meta">
                    <span>
                      <Clock size={15} />
                      {application.location}
                    </span>

                    <span>
                      <CalendarDays size={15} />
                      Applied: {application.appliedDate}
                    </span>
                  </div>
                </div>

                <span
                  className={`my-application-status ${
                    application.status === "Shortlisted"
                      ? "status-shortlisted"
                      : "status-review"
                  }`}
                >
                  {application.status}
                </span>
              </article>
            ))
          ) : (
            <div className="my-applications-empty">
              <BriefcaseBusiness size={42} />

              <h2>No applications yet</h2>
              <p>
                You haven't applied for any jobs. Explore available
                opportunities and submit your first application.
              </p>

              <Link to="/jobs">Find Jobs</Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
