import { Link } from "react-router-dom";
import { useState } from "react";
import jobsData from "../Data/Jobs";


function ManageJobs() {
  const [jobs, setJobs] = useState(jobsData);

  const handleCloseJob = (jobId) => {
    const updatedJobs = jobs.map((job) =>
      (job._id || job.id) === jobId
        ? { ...job, status: "Closed" }
        : job
    );

    setJobs(updatedJobs);
  };

  const handleDeleteJob = (jobId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this job?"
    );

    if (!confirmDelete) return;

    setJobs((previousJobs) =>
      previousJobs.filter((job) => (job._id || job.id) !== jobId)
    );
  };

  return (
    <div className="manage-jobs-page">
      <div className="manage-jobs-header">
        <div>
          <p className="manage-jobs-subtitle">Recruiter Panel</p>
          <h1>Manage Jobs</h1>
          <p>View and manage the jobs you have posted.</p>
        </div>

        <Link to="/post-job" className="manage-jobs-add-btn">
          + Post New Job
        </Link>
      </div>

      <div className="manage-jobs-summary">
        <div>
          <span>Total Jobs</span>
          <strong>{jobs.length}</strong>
        </div>

        <div>
          <span>Active Jobs</span>
          <strong>
            {jobs.filter((job) => job.status !== "Closed").length}
          </strong>
        </div>

        <div>
          <span>Closed Jobs</span>
          <strong>
            {jobs.filter((job) => job.status === "Closed").length}
          </strong>
        </div>
      </div>

      <div className="manage-jobs-table-wrapper">
        {jobs.length === 0 ? (
          <div className="manage-jobs-empty">
            <h2>No jobs posted yet</h2>
            <p>Create your first job opening to get started.</p>
            <Link to="/post-job" className="manage-jobs-add-btn">
              Post a Job
            </Link>
          </div>
        ) : (
          <table className="manage-jobs-table">
            <thead>
              <tr>
                <th>Job Title</th>
                <th>Location</th>
                <th>Job Type</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {jobs.map((job) => {
                const jobId = job._id || job.id;
                const isClosed = job.status === "Closed";

                return (
                  <tr key={jobId}>
                    <td>
                      <strong>{job.title}</strong>
                      <span className="manage-jobs-company">
                        {typeof job.company === "string"
                          ? job.company
                          : job.company?.name || "Company"}
                      </span>
                    </td>

                    <td>{job.location || "Not specified"}</td>

                    <td>{job.jobType || "Not specified"}</td>

                    <td>
                      <span
                        className={`manage-jobs-status ${
                          isClosed ? "closed" : "active"
                        }`}
                      >
                        {isClosed ? "Closed" : "Active"}
                      </span>
                    </td>

                    <td>
                      <div className="manage-jobs-actions">
                        <Link
                          to={`/jobs/${jobId}`}
                          className="manage-jobs-view-btn"
                        >
                          View
                        </Link>

                        {!isClosed && (
                          <button
                            type="button"
                            className="manage-jobs-close-btn"
                            onClick={() => handleCloseJob(jobId)}
                          >
                            Close
                          </button>
                        )}

                        <button
                          type="button"
                          className="manage-jobs-delete-btn"
                          onClick={() => handleDeleteJob(jobId)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default ManageJobs;