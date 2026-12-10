
import { Link, Navigate } from "react-router-dom";
import {
  BriefcaseBusiness,
  FileText,
  User,
  Search,
  ArrowRight,
  ClipboardList,
} from "lucide-react";

import { useAuth } from "../Context/AuthContext";


export default function Dashboard() {
  const auth = useAuth();
  const user = auth?.user;

  // Check login
  if (!user) {
    return (
      <div className="dashboard-page">
        <div className="dashboard-container">
          <h2>Please Login First</h2>
          <p>You need to login to access your dashboard.</p>
          <Link to="/login">Go to Login</Link>
        </div>
      </div>
    );
  }

  const userName = user.name || user.fullName || "User";
  const userRole = user.role || "candidate";

  return (
    <div className="dashboard-page">
      <div className="dashboard-container">

        <section className="dashboard-welcome">
          <div>
            <span className="dashboard-eyebrow">
              HireSphere Dashboard
            </span>

            <h1>Welcome back, {userName}!</h1>

            <p>
              Manage your account and keep track of your career journey.
            </p>
          </div>

          <div className="dashboard-avatar">
            <User size={30} />
          </div>
        </section>

        <section className="dashboard-stats">

          <div className="dashboard-stat-card">
            <div className="dashboard-stat-icon blue">
              <BriefcaseBusiness size={22} />
            </div>

            <div>
              <span>Account Type</span>
              <h3>{userRole}</h3>
            </div>
          </div>

          <div className="dashboard-stat-card">
            <div className="dashboard-stat-icon purple">
              <FileText size={22} />
            </div>

            <div>
              <span>Applications</span>
              <h3>View Applications</h3>
            </div>
          </div>

          <div className="dashboard-stat-card">
            <div className="dashboard-stat-icon green">
              <ClipboardList size={22} />
            </div>

            <div>
              <span>Profile</span>
              <h3>Manage Profile</h3>
            </div>
          </div>

        </section>

        <section className="dashboard-section">

          <div className="dashboard-section-heading">
            <h2>Quick Actions</h2>
            <p>Choose what you want to do next.</p>
          </div>

          <div className="dashboard-actions">

            <Link to="/jobs" className="dashboard-action-card">
              <div className="dashboard-action-icon">
                <Search size={24} />
              </div>

              <div>
                <h3>Explore Jobs</h3>
                <p>
                  Find job opportunities that match your skills.
                </p>
              </div>

              <ArrowRight size={20} className="dashboard-action-arrow" />
            </Link>

            <Link
              to="/my-applications"
              className="dashboard-action-card"
            >
              <div className="dashboard-action-icon">
                <FileText size={24} />
              </div>

              <div>
                <h3>My Applications</h3>
                <p>
                  Check the status of your job applications.
                </p>
              </div>

              <ArrowRight size={20} className="dashboard-action-arrow" />
            </Link>

            <Link to="/profile" className="dashboard-action-card">
              <div className="dashboard-action-icon">
                <User size={24} />
              </div>

              <div>
                <h3>My Profile</h3>
                <p>
                  Update your personal and professional details.
                </p>
              </div>

              <ArrowRight size={20} className="dashboard-action-arrow" />
            </Link>

            {userRole === "recruiter" && (
              <Link
                to="/post-job"
                className="dashboard-action-card"
              >
                <div className="dashboard-action-icon">
                  <BriefcaseBusiness size={24} />
                </div>

                <div>
                  <h3>Post a Job</h3>
                  <p>
                    Create a new job opening for candidates.
                  </p>
                </div>

                <ArrowRight size={20} className="dashboard-action-arrow" />
              </Link>
            )}

          </div>
        </section>

      </div>
    </div>
  );
}
