import { Link } from "react-router-dom";
import { useState } from "react";

const sampleApplicants = [
  {
    id: 1,
    name: "Aarav Sharma",
    email: "aarav@example.com",
    jobTitle: "Frontend Developer",
    appliedDate: "2026-11-28",
    status: "Applied",
  },
  {
    id: 2,
    name: "Priya Verma",
    email: "priya@example.com",
    jobTitle: "Backend Developer",
    appliedDate: "2026-11-27",
    status: "Shortlisted",
  },
  {
    id: 3,
    name: "Rahul Singh",
    email: "rahul@example.com",
    jobTitle: "Frontend Developer",
    appliedDate: "2026-11-26",
    status: "Interview",
  },
];

function Applicants() {
  const [applicants, setApplicants] = useState(sampleApplicants);
  const [filter, setFilter] = useState("All");

  const filteredApplicants =
    filter === "All"
      ? applicants
      : applicants.filter((applicant) => applicant.status === filter);

  const updateStatus = (applicantId, newStatus) => {
    setApplicants((previousApplicants) =>
      previousApplicants.map((applicant) =>
        applicant.id === applicantId
          ? { ...applicant, status: newStatus }
          : applicant
      )
    );
  };

  return (
    <div className="applicants-page">
      <div className="applicants-header">
        <div>
          <p className="applicants-subtitle">Recruiter Panel</p>
          <h1>Applicants</h1>
          <p>Review and manage candidates who applied for your jobs.</p>
        </div>

        <Link to="/recruiter/dashboard" className="applicants-back-btn">
          Back to Dashboard
        </Link>
      </div>

      <div className="applicants-filter">
        <label htmlFor="applicant-status-filter">Filter by status</label>

        <select
          id="applicant-status-filter"
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
        >
          <option value="All">All Applicants</option>
          <option value="Applied">Applied</option>
          <option value="Shortlisted">Shortlisted</option>
          <option value="Interview">Interview</option>
          <option value="Selected">Selected</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      <div className="applicants-table-wrapper">
        {filteredApplicants.length === 0 ? (
          <div className="applicants-empty">
            <h2>No applicants found</h2>
            <p>There are no candidates with this status.</p>
          </div>
        ) : (
          <table className="applicants-table">
            <thead>
              <tr>
                <th>Candidate</th>
                <th>Applied For</th>
                <th>Applied Date</th>
                <th>Status</th>
                <th>Update Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredApplicants.map((applicant) => (
                <tr key={applicant.id}>
                  <td>
                    <strong>{applicant.name}</strong>
                    <span className="applicants-email">
                      {applicant.email}
                    </span>
                  </td>

                  <td>{applicant.jobTitle}</td>

                  <td>{applicant.appliedDate}</td>

                  <td>
                    <span
                      className={`applicants-status ${applicant.status
                        .toLowerCase()
                        .replace(" ", "-")}`}
                    >
                      {applicant.status}
                    </span>
                  </td>

                  <td>
                    <select
                      className="applicants-status-select"
                      value={applicant.status}
                      onChange={(event) =>
                        updateStatus(applicant.id, event.target.value)
                      }
                    >
                      <option value="Applied">Applied</option>
                      <option value="Shortlisted">Shortlisted</option>
                      <option value="Interview">Interview</option>
                      <option value="Selected">Selected</option>
                      <option value="Rejected">Rejected</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default Applicants;