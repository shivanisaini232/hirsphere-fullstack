import { Link } from "react-router-dom";
import { useState } from "react";
import jobsData from "../Data/Jobs";


function SavedJobs() {
  const [savedJobs, setSavedJobs] = useState(jobsData.slice(0, 2));

  const removeSavedJob = (jobId) => {
    setSavedJobs((previousJobs) =>
      previousJobs.filter((job) => (job._id || job.id) !== jobId)
    );
  };

  return (
    <div className="saved-jobs-page">
      <div className="saved-jobs-header">
        <div>
          <p className="saved-jobs-subtitle">Candidate Panel</p>
          <h1>Saved Jobs</h1>
          <p>Jobs you saved to apply for later.</p>
        </div>

        <Link to="/jobs" className="saved-jobs-browse-btn">
          Browse Jobs
        </Link>
      </div>

      {savedJobs.length === 0 ? (
        <div className="saved-jobs-empty">
          <div className="saved-jobs-empty-icon">♡</div>
          <h2>No saved jobs yet</h2>
          <p>Save jobs you are interested in and find them here later.</p>
          <Link to="/jobs" className="saved-jobs-browse-btn">
            Explore Jobs
          </Link>
        </div>
      ) : (
        <div className="saved-jobs-list">
          {savedJobs.map((job) => {
            const jobId = job._id || job.id;
            const company =
              typeof job.company === "string"
                ? job.company
                : job.company?.name || "Company";

            return (
              <div className="saved-job-card" key={jobId}>
                <div className="saved-job-info">
                  <h2>{job.title}</h2>
                  <p className="saved-job-company">{company}</p>

                  <div className="saved-job-details">
                    <span>{job.location || "Location not specified"}</span>
                    <span>{job.jobType || "Job type not specified"}</span>
                    {job.salary && <span>{job.salary}</span>}
                  </div>
                </div>

                <div className="saved-job-actions">
                  <Link to={`/jobs/${jobId}`} className="saved-job-view-btn">
                    View Job
                  </Link>

                  <button
                    type="button"
                    className="saved-job-remove-btn"
                    onClick={() => removeSavedJob(jobId)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default SavedJobs;