
import { useState } from "react";
import { Search, ArrowUpRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { jobs } from "../Data/Jobs";
import JobCard from "../components/JobCard";

export default function Home() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    navigate(`/jobs?q=${encodeURIComponent(search)}`);
  };

  return (
    <>
      <section className="hero">
        <div className="container hero-content">
          <span className="eyebrow">
            Your next chapter starts here
          </span>

          <h1>
            Find work that
            <br />
            <em>moves you forward.</em>
          </h1>

          <p className="hero-sub">
            Discover meaningful opportunities from companies
            that value your talent.
          </p>

          <div className="search-panel">
            <div className="search-input">
              <Search size={20} />

              <input
                type="text"
                placeholder="Job title, skills, or company"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) =>
                  e.key === "Enter" && handleSearch()
                }
              />
            </div>

            <button
              className="btn btn-primary search-btn"
              onClick={handleSearch}
            >
              Search jobs
              <ArrowUpRight size={17} />
            </button>
          </div>

          <div className="popular">
            <span>Popular:</span>

            {["React Developer", "Remote", "Internship", "Node.js"].map(
              (item) => (
                <button
                  key={item}
                  onClick={() =>
                    navigate(
                      `/jobs?q=${encodeURIComponent(item)}`
                    )
                  }
                >
                  {item}
                </button>
              )
            )}
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="section-heading">
          <div>
            <span className="section-kicker">
              HANDPICKED FOR YOU
            </span>

            <h2>Featured opportunities</h2>

            <p>
              Explore roles from teams building what’s next.
            </p>
          </div>

          <button
            className="text-link"
            onClick={() => navigate("/jobs")}
          >
            View all jobs
            <ArrowUpRight size={17} />
          </button>
        </div>

        <div className="jobs-grid">
          {jobs.slice(0, 3).map((job) => (
            <JobCard
              key={job.id}
              job={job}
              saved={false}
              onSave={() => navigate("/login")}
            />
          ))}
        </div>
      </section>
    </>
  );
}
