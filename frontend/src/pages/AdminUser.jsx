
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  LayoutDashboard,
  Users,
  BriefcaseBusiness,
  FileText,
  UserCheck,
  Search,
  Trash2,
  ArrowLeft,
  LogOut,
  Home
} from "lucide-react";



function AdminUsers() {

  const navigate = useNavigate();

  const [users, setUsers] = useState([
    {
      id: 1,
      name: "Shivani",
      email: "shivani@gmail.com",
      role: "Candidate"
    },
    {
      id: 2,
      name: "Harshita",
      email: "harshita@gmail.com",
      role: "Recruiter"
    },
    {
      id: 3,
      name: "Simran",
      email: "simran@gmail.com",
      role: "Candidate"
    },
    {
      id: 4,
      name: "Aman",
      email: "aman@gmail.com",
      role: "Recruiter"
    }
  ]);

  const [search, setSearch] = useState("");

  // Delete User
  const deleteUser = (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (confirmDelete) {
      setUsers((prevUsers) =>
        prevUsers.filter((user) => user.id !== id)
      );
    }
  };

  // Search Users
  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase()) ||
    user.email.toLowerCase().includes(search.toLowerCase()) ||
    user.role.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="admin-users-container">

      {/* Sidebar */}
      <aside className="admin-users-sidebar">

        <h2 className="users-logo">
          Hire<span>Spire</span>
        </h2>

        <p className="users-subtitle">
          ADMIN PANEL
        </p>

        <nav className="users-nav">

          <Link to="/admin/dashboard">
            <LayoutDashboard size={20} />
            Dashboard
          </Link>

          <Link to="/admin/users" className="active">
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

          <Link to="/">
            <Home size={20} />
            Home
          </Link>

        </nav>

        <button
          className="admin-logout"
          onClick={() => navigate("/login")}
        >
          <LogOut size={20} />
          Logout
        </button>

      </aside>

      {/* Main Content */}
      <main className="admin-users-main">

        {/* Header */}
        <header className="users-header">

          <div>

            <Link
              to="/admin/dashboard"
              className="back-link"
            >
              <ArrowLeft size={18} />
              Back to Dashboard
            </Link>

            <h1>Manage Users</h1>

            <p>
              View and manage all registered users.
            </p>

          </div>

          <div className="users-total">

            <Users size={25} />

            <div>
              <h3>{users.length}</h3>
              <span>Total Users</span>
            </div>

          </div>

        </header>

        {/* Users Card */}
        <section className="users-card">

          <div className="users-card-heading">

            <div>
              <h2>All Users</h2>
              <p>Manage Candidates and Recruiters</p>
            </div>

            {/* Search */}
            <div className="users-search">

              <Search size={19} />

              <input
                type="text"
                placeholder="Search users..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

            </div>

          </div>

          {/* Users Table */}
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

                {filteredUsers.length > 0 ? (

                  filteredUsers.map((user) => (

                    <tr key={user.id}>

                      <td>#{user.id}</td>

                      <td>
                        <div className="user-name">

                          <div className="user-avatar">
                            {user.name.charAt(0).toUpperCase()}
                          </div>

                          {user.name}

                        </div>
                      </td>

                      <td>{user.email}</td>

                      <td>

                        <span
                          className={
                            user.role === "Candidate"
                              ? "user-role candidate-role"
                              : "user-role recruiter-role"
                          }
                        >
                          {user.role}
                        </span>

                      </td>

                      <td>

                        <button
                          className="delete-user-btn"
                          onClick={() => deleteUser(user.id)}
                        >
                          <Trash2 size={17} />
                          Delete
                        </button>

                      </td>

                    </tr>

                  ))

                ) : (

                  <tr>
                    <td colSpan="5" className="no-users">
                      No users found!
                    </td>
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

export default AdminUsers;
