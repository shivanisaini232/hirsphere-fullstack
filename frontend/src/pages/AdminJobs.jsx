import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  LayoutDashboard,
  Users,
  BriefcaseBusiness,
  FileText,
  UserCheck,
  Trash2,
  ArrowLeft,
  LogOut,
  Home,
  Search
} from "lucide-react";

function AdminJobs() {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch("http://localhost:5000/api/jobs", {
          headers: { Authorization: `Bearer ${token}` }
        });
        const data = await res.json();
        const list = Array.isArray(data) ? data : data.jobs || [];
        setJobs(list);
      } catch (err) {
        console.log("Admin jobs fetch failed", err);
      }
    };
    fetchJobs();
  }, []);

  const deleteJob = async (id) => {
    if (!window.confirm("Are you sure you want to delete this job?")) return;
    try {
      const token = localStorage.getItem("token");
      await fetch(`http://localhost:5000/api/jobs/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
      });
      setJobs((prev) => prev.filter((j) => (j._id || j.id) !== id));
    } catch (err) {
      console.log(err);
    }
  };

  const filteredJobs = jobs.filter((job) =>
    (job.title || "").toLowerCase().includes(search.toLowerCase()) ||
    (typeof job.company === "string" ? job.company : job.company?.name || "").toLowerCase().includes(search.toLowerCase()) ||
    (job.location || "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="admin-users-container">
      <aside className="admin-users-sidebar">
        <h2 className="users-logo">Hire<span>Spire</span></h2>
        <p className="users-subtitle">ADMIN PANEL</p>
        <nav className="users-nav">
          <Link to="/admin/dashboard"><LayoutDashboard size={20} /> Dashboard</Link>
          <Link to="/admin/users"><Users size={20} /> Manage Users</Link>
          <Link to="/admin/jobs" className="active"><BriefcaseBusiness size={20} /> Manage Jobs</Link>
          <Link to="/admin/applications"><FileText size={20} /> Applications</Link>
          <Link to="/admin/recruiters"><UserCheck size={20} /> Recruiters</Link>
          <Link to="/"><Home size={20} /> Home</Link>
        </nav>
        <button className="admin-logout" onClick={() => navigate("/login")}>
          <LogOut size={20} /> Logout
        </button>
      </aside>

      <main className="admin-users-main">
        <header className="users-header">
          <div>
            <Link to="/admin/dashboard" className="back-link">
              <ArrowLeft size={18} /> Back to Dashboard
            </Link>
            <h1>Manage Jobs</h1>
            <p>View and manage all posted jobs.</p>
          </div>
          <div className="users-total">
            <BriefcaseBusiness size={25} />
            <div>
              <h3>{jobs.length}</h3>
              <span>Total Jobs</span>
            </div>
          </div>
        </header>

        <section className="users-card">
          <div className="users-card-heading">
            <div>
              <h2>All Jobs</h2>
              <p>Manage Jobs posted by Recruiters</p>
            </div>
            <div className="users-search">
              <Search size={19} />
              <input
                type="text"
                placeholder="Search jobs..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="users-table-wrapper">
            <table className="users-table">
              <thead>
                <tr>
                  <th>Job Title</th>
                  <th>Company</th>
                  <th>Location</th>
                  <th>Job Type</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredJobs.length > 0 ? (
                  filteredJobs.map((job) => (
                    <tr key={job._id || job.id}>
                      <td><strong>{job.title}</strong></td>
                      <td>{typeof job.company === "string" ? job.company : job.company?.name || "Company"}</td>
                      <td>{job.location || "Not specified"}</td>
                      <td>
                        <span className="user-role candidate-role">{job.jobType || "Full-time"}</span>
                      </td>
                      <td>
                        <button className="delete-user-btn" onClick={() => deleteJob(job._id || job.id)}>
                          <Trash2 size={17} /> Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="no-users">No jobs found! Recruiter se job post karwao.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}

export default AdminJobs;