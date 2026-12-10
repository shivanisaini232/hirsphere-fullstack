
import { Link } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  BriefcaseBusiness,
  FileText,
  UserCheck,
  Settings,
  LogOut,
  TrendingUp,
  Menu
} from "lucide-react";



function AdminDashboard() {
  return (
    <div className="admin-container">

      {/* Sidebar */}
      <aside className="admin-sidebar">

        <h2 className="admin-logo">
          Hire<span>Spire</span>
        </h2>

        <p className="admin-subtitle">ADMIN PANEL</p>

        <nav className="admin-nav">

          <Link to="/admin/dashboard" className="active">
            <LayoutDashboard size={20} />
            Dashboard
          </Link>

          <Link to="/admin/users">
            <Users size={20} />
            Manage Users
          </Link>

          <Link to="/admin/jobs">
            <BriefcaseBusiness size={20} />
            Manage Jobs
          </Link>

          <Link to="/admin/applications">
            <FileText size={20} />
            Applications
          </Link>

          <Link to="/admin/recruiters">
            <UserCheck size={20} />
            Recruiters
          </Link>

          <Link to="/admin/settings">
            <Settings size={20} />
            Settings
          </Link>

        </nav>

        <Link to="/login" className="admin-logout">
          <LogOut size={20} />
          Logout
        </Link>

      </aside>

      {/* Main Content */}
      <main className="admin-main">

        <header className="admin-header">

          <div>
            <h1>Admin Dashboard</h1>
            <p>Welcome back! Here's what's happening today.</p>
          </div>

          <div className="admin-profile">
            <div className="admin-avatar">A</div>
            <div>
              <h4>Admin</h4>
              <span>Administrator</span>
            </div>
          </div>

        </header>

        {/* Statistics */}
        <section className="admin-stats">

          <div className="stat-card purple">
            <div className="stat-icon">
              <Users />
            </div>
            <p>Total Users</p>
            <h2>1,250</h2>
            <span><TrendingUp size={15} /> Platform users</span>
          </div>

          <div className="stat-card blue">
            <div className="stat-icon">
              <BriefcaseBusiness />
            </div>
            <p>Total Jobs</p>
            <h2>350</h2>
            <span><TrendingUp size={15} /> Jobs posted</span>
          </div>

          <div className="stat-card green">
            <div className="stat-icon">
              <FileText />
            </div>
            <p>Applications</p>
            <h2>890</h2>
            <span><TrendingUp size={15} /> Applications received</span>
          </div>

          <div className="stat-card orange">
            <div className="stat-icon">
              <UserCheck />
            </div>
            <p>Recruiters</p>
            <h2>85</h2>
            <span><TrendingUp size={15} /> Registered recruiters</span>
          </div>

        </section>

        {/* Recent Activity */}
        <section className="admin-content">

          <div className="admin-section">

            <div className="section-heading">
              <h2>Recent Users</h2>
              <Link to="/admin/users">View All</Link>
            </div>

            <div className="admin-table-wrapper">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                  </tr>
                </thead>

                <tbody>
                  <tr>
                    <td>Shivani</td>
                    <td>shivani@gmail.com</td>
                    <td><span className="role candidate">Candidate</span></td>
                  </tr>

                  <tr>
                    <td>Rahul</td>
                    <td>rahul@gmail.com</td>
                    <td><span className="role recruiter">Recruiter</span></td>
                  </tr>

                  <tr>
                    <td>Simran</td>
                    <td>simran@gmail.com</td>
                    <td><span className="role candidate">Candidate</span></td>
                  </tr>
                </tbody>
              </table>
            </div>

          </div>

          <div className="admin-section">

            <div className="section-heading">
              <h2>Recent Jobs</h2>
              <Link to="/admin/jobs">View All</Link>
            </div>

            <div className="job-item">
              <div>
                <h4>Frontend Developer</h4>
                <p>Google • Full Time</p>
              </div>
              <span className="job-status">Active</span>
            </div>

            <div className="job-item">
              <div>
                <h4>Backend Developer</h4>
                <p>Microsoft • Remote</p>
              </div>
              <span className="job-status">Active</span>
            </div>

            <div className="job-item">
              <div>
                <h4>React Developer</h4>
                <p>Infosys • Full Time</p>
              </div>
              <span className="job-status">Active</span>
            </div>

          </div>

        </section>

      </main>
    </div>
  );
}

export default AdminDashboard;
