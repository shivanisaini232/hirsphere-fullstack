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

function AdminApplications() {
  const navigate = useNavigate();
  const [applications, setApplications] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch("http://localhost:5000/api/applications", {
          headers: { Authorization: `Bearer ${token}` }
        });
        const data = await res.json();
        const list = Array.isArray(data) ? data : data.applications || data.data || [];
        setApplications(list);
      } catch (err) {
        console.log("Admin applications fetch failed", err);
      }
    };
    fetchApplications();
  }, []);

  const deleteApplication = async (id) => {
    if (!window.confirm("Are you sure you want to delete this application?")) return;
    setApplications((prev) => prev.filter((a) => (a._id || a.id) !== id));
  };

  const filtered = applications.filter((app) => {
    const name = app.candidate?.name || app.applicant?.name || app.name || "";
    const job = app.job?.title || app.jobTitle || "";
    return (name + job).toLowerCase().includes(search.toLowerCase());
  });

  return (
    <div className="admin-users-container">
      <aside className="admin-users-sidebar">
        <h2 className="users-logo">Hire<span>Spire</span></h2>
        <p className="users-subtitle">ADMIN PANEL</p>
        <nav className="users-nav">
          <Link to="/admin/dashboard"><LayoutDashboard size={20} /> Dashboard</Link>
          <Link to="/admin/users"><Users size={20} /> Manage Users</Link>
          <Link to="/admin/jobs"><BriefcaseBusiness size={20} /> Manage Jobs</Link>
          <Link to="/admin/applications" className="active"><FileText size={20} /> Applications</Link>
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
            <h1>Applications</h1>
            <p>View all job applications.</p>
          </div>
          <div className="users-total">
            <FileText size={25} />
            <div>
              <h3>{applications.length}</h3>
              <span>Total Applications</span>
            </div>
          </div>
        </header>

        <section className="users-card">
          <div className="users-card-heading">
            <div>
              <h2>All Applications</h2>
              <p>Manage Candidates who applied</p>
            </div>
            <div className="users-search">
              <Search size={19} />
              <input
                type="text"
                placeholder="Search applications..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="users-table-wrapper">
            <table className="users-table">
              <thead>
                <tr>
                  <th>Candidate</th>
                  <th>Job</th>
                  <th>Email</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length > 0 ? (
                  filtered.map((app) => (
                    <tr key={app._id || app.id}>
                      <td><strong>{app.candidate?.name || app.applicant?.name || app.name || "Candidate"}</strong></td>
                      <td>{app.job?.title || app.jobTitle || "Job"}</td>
                      <td>{app.candidate?.email || app.applicant?.email || app.email || "-"}</td>
                      <td><span className="user-role candidate-role">{app.status || "Pending"}</span></td>
                      <td>
                        <button className="delete-user-btn" onClick={() => deleteApplication(app._id || app.id)}>
                          <Trash2 size={17} /> Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="no-users">No applications found! Candidate se job pe Apply karwao.</td>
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

export default AdminApplications;