import { useState, useEffect } from "react";
import { Search, ArrowUpRight, MapPin, Briefcase } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";

export default function Home() {
  const [search, setSearch] = useState("");
  const [jobs, setJobs] = useState([]);
  const navigate = useNavigate();

  const handleSearch = () => {
    navigate(`/jobs?q=${encodeURIComponent(search)}`);
  };

  // Backend se asli jobs lana
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/jobs");
        const data = await res.json();
        const list = Array.isArray(data) ? data : data.jobs || [];
        setJobs(list.slice(0, 3));
      } catch (err) {
        console.log("Home jobs fetch failed", err);
      }
    };
    fetchJobs();
  }, []);

  return (
    <>
      <section className="hero">
        <div className="container hero-content">
          <span className="eyebrow">Your next chapter starts here</span>

          <h1>
            Find work that
            <br />
            <em>moves you forward.</em>
          </h1>

          <p className="hero-sub">
            Discover meaningful opportunities from companies that value your talent.
          </p>

          <div className="search-panel">
            <div className="search-input">
              <Search size={20} />
              <input
                type="text"
                placeholder="Job title, skills, or company"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              />
            </div>

            <button className="btn btn-primary search-btn" onClick={handleSearch}>
              Search jobs
              <ArrowUpRight size={17} />
            </button>
          </div>

          <div className="popular">
            <span>Popular:</span>
            {["React Developer", "Remote", "Internship", "Node.js"].map((item) => (
              <button key={item} onClick={() => navigate(`/jobs?q=${encodeURIComponent(item)}`)}>
                {item}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="section-heading">
          <div>
            <span className="section-kicker">HANDPICKED FOR YOU</span>
            <h2>Featured opportunities</h2>
            <p>Explore roles from teams building what’s next.</p>
          </div>

          <button className="text-link" onClick={() => navigate("/jobs")}>
            View all jobs
            <ArrowUpRight size={17} />
          </button>
        </div>

        <div className="jobs-grid">
          {jobs.length === 0 ? (
            <p>No jobs found. Please post a job from Recruiter account.</p>
          ) : (
            jobs.map((job) => (
              <div className="job-card" key={job._id}>
                <div className="job-card-top">
                  <div className="company-logo">
                    {(job.company?.[0] || job.title?.[0] || "C").toUpperCase()}
                  </div>
                  <span className="job-type">{job.jobType || "Full-time"}</span>
                </div>

                <h3>{job.title}</h3>
                <p className="company-name">{job.company}</p>

                <div className="job-info">
                  <span>
                    <MapPin size={14} /> {job.location}
                  </span>
                  <span>
                    <Briefcase size={14} /> {job.jobType}
                  </span>
                </div>

                <p className="job-description">
                  {(job.description || "").slice(0, 90)}...
                </p>

                <div className="job-card-bottom">
                  <span>{job.salary || "Salary not disclosed"}</span>
                  <Link to={`/jobs/${job._id}`} className="apply-button">
                    View Details
                  </Link>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </>
  );
}