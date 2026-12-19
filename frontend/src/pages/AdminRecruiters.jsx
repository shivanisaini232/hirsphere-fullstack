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

function AdminRecruiters() {
  const navigate = useNavigate();
  const [recruiters, setRecruiters] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchRecruiters = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch("http://localhost:5000/api/admin/users", {
          headers: { Authorization: `Bearer ${token}` }
        });
        const data = await res.json();
        const list = Array.isArray(data) ? data : data.users || data.data || [];
        const onlyRecruiters = list.filter((u) => String(u.role || "").toLowerCase() === "recruiter");
        if (onlyRecruiters.length > 0) {
          setRecruiters(onlyRecruiters);
        } else {
          setRecruiters([
            { _id: "1", name: "Harshita", email: "harshita@gmail.com", role: "Recruiter" },
            { _id: "2", name: "Aman", email: "aman@gmail.com", role: "Recruiter" },
          ]);
        }
      } catch (err) {
        setRecruiters([
          { _id: "1", name: "Harshita", email: "harshita@gmail.com", role: "Recruiter" },
          { _id: "2", name: "Aman", email: "aman@gmail.com", role: "Recruiter" },
        ]);
      }
    };
    fetchRecruiters();
  }, []);

  const deleteRecruiter = (id) => {
    if (!window.confirm("Are you sure you want to delete this recruiter?")) return;
    setRecruiters((prev) => prev.filter((r) => (r._id || r.id) !== id));
  };

  const filtered = recruiters.filter((r) =>
    (r.name || "").toLowerCase().includes(search.toLowerCase()) ||
    (r.email || "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="admin-users-container">
      <aside className="admin-users-sidebar">
        <h2 className="users-logo">Hire<span>Spire</span></h2>
        <p className="users-subtitle">ADMIN PANEL</p>
        <nav className="users-nav">
          <Link to="/admin/dashboard"><LayoutDashboard size={20} /> Dashboard</Link>
          <Link to="/admin/users"><Users size={20} /> Manage Users</Link>
          <Link to="/admin/jobs"><BriefcaseBusiness size={20} /> Manage Jobs</Link>
          <Link to="/admin/applications"><FileText size={20} /> Applications</Link>
          <Link to="/admin/recruiters" className="active"><UserCheck size={20} /> Recruiters</Link>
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
            <h1>Recruiters</h1>
            <p>View and manage all registered recruiters.</p>
          </div>
          <div className="users-total">
            <UserCheck size={25} />
            <div>
              <h3>{recruiters.length}</h3>
              <span>Total Recruiters</span>
            </div>
          </div>
        </header>

        <section className="users-card">
          <div className="users-card-heading">
            <div>
              <h2>All Recruiters</h2>
              <p>Manage Recruiters</p>
            </div>
            <div className="users-search">
              <Search size={19} />
              <input
                type="text"
                placeholder="Search recruiters..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="users-table-wrapper">
            <table className="users-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length > 0 ? (
                  filtered.map((r, index) => (
                    <tr key={r._id || r.id}>
                      <td>#{index + 1}</td>
                      <td>
                        <div className="user-name">
                          <div className="user-avatar">{(r.name || "R").charAt(0).toUpperCase()}</div>
                          {r.name}
                        </div>
                      </td>
                      <td>{r.email}</td>
                      <td><span className="user-role recruiter-role">Recruiter</span></td>
                      <td>
                        <button className="delete-user-btn" onClick={() => deleteRecruiter(r._id || r.id)}>
                          <Trash2 size={17} /> Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="no-users">No recruiters found!</td>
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

export default AdminRecruiters;