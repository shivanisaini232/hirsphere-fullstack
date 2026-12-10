
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";


const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [jobType, setJobType] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch real jobs from MongoDB through Backend API
  const fetchJobs = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_URL}/jobs`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch jobs");
      }

      setJobs(data.jobs || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  // Search and filter jobs
  const filteredJobs = jobs.filter((job) => {
    const companyName =
      typeof job.company === "object"
        ? job.company?.name || ""
        : job.company || "";

    const title = job.title || "";
    const jobLocation = job.location || "";
    const type = job.jobType || "";

    const matchesSearch =
      title.toLowerCase().includes(search.toLowerCase()) ||
      companyName.toLowerCase().includes(search.toLowerCase());

    const matchesLocation = jobLocation
      .toLowerCase()
      .includes(location.toLowerCase());

    const matchesType =
      jobType === "" ||
      type.toLowerCase() === jobType.toLowerCase();

    return matchesSearch && matchesLocation && matchesType;
  });

  return (
    <div className="jobs-page">

      {/* Hero Section */}
      <section className="jobs-hero">
        <div className="jobs-hero-content">

          <span className="jobs-tag">
            FIND YOUR DREAM CAREER
          </span>

          <h1>
            Find the Right Job.
            <br />
            <span>Build Your Future.</span>
          </h1>

          <p>
            Discover opportunities and connect with
            companies that match your career goals.
          </p>

          <div className="jobs-search">

            <input
              type="text"
              placeholder="Job title or company"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <input
              type="text"
              placeholder="Enter location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />

            <button
              type="button"
              onClick={() => {}}
            >
              Search Jobs
            </button>

          </div>
        </div>
      </section>

      {/* Jobs Section */}
      <section className="jobs-container">

        <div className="jobs-heading">
          <div>
            <h2>Explore Opportunities</h2>
            <p>
              Find jobs that match your skills and interests.
            </p>
          </div>

          <span className="jobs-count">
            {filteredJobs.length} Jobs Found
          </span>
        </div>

        {/* Filters */}
        <div className="jobs-filter">

          <select
            value={jobType}
            onChange={(e) => setJobType(e.target.value)}
          >
            <option value="">All Job Types</option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Internship">Internship</option>
            <option value="Remote">Remote</option>
            <option value="Contract">Contract</option>
          </select>

          <button
            type="button"
            onClick={() => {
              setSearch("");
              setLocation("");
              setJobType("");
            }}
          >
            Clear Filters
          </button>

        </div>

        {/* Loading */}
        {loading && (
          <div className="jobs-message">
            <h3>Loading Jobs...</h3>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="jobs-error">
            <h3>Something went wrong!</h3>
            <p>{error}</p>

            <button onClick={fetchJobs}>
              Try Again
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && filteredJobs.length === 0 && (
          <div className="jobs-message">
            <h3>No Jobs Found</h3>
            <p>
              There are no matching jobs available right now.
            </p>
          </div>
        )}

        {/* Job Cards */}
        {!loading && !error && filteredJobs.length > 0 && (

          <div className="jobs-grid">

            {filteredJobs.map((job) => {

              const companyName =
                typeof job.company === "object"
                  ? job.company?.name || "Company"
                  : job.company || "Company";

              return (
                <div className="job-card" key={job._id}>

                  <div className="job-card-top">

                    <div className="company-logo">
                      {companyName.charAt(0).toUpperCase()}
                    </div>

                    <span className="job-type">
                      {job.jobType || "Not specified"}
                    </span>

                  </div>

                  <h3>{job.title}</h3>

                  <p className="company-name">
                    {companyName}
                  </p>

                  <div className="job-info">

                    <span>
                      📍 {job.location || "Not specified"}
                    </span>

                    <span>
                      💰 {job.salary || "Not specified"}
                    </span>

                  </div>

                  <p className="job-description">
                    {job.description
                      ? job.description.slice(0, 130) +
                        (job.description.length > 130 ? "..." : "")
                      : "No description available."}
                  </p>

                  <div className="job-card-bottom">

                    <Link to={`/jobs/${job._id}`}>
                      View Details
                    </Link>

                    <Link
                      to={`/jobs/${job._id}`}
                      className="apply-button"
                    >
                      Apply Now
                    </Link>

                  </div>

                </div>
              );
            })}

          </div>
        )}

      </section>
    </div>
  );
}

export default Jobs;
