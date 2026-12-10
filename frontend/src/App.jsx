
import { Routes, Route, Navigate } from "react-router-dom";

import { AuthProvider, useAuth } from "./context/AuthContext";
import { SocketProvider } from "./context/SocketContext";

import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Navbar";
import "./App.css";

// Home
import Home from "./pages/Home";

// Authentication
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";

// Candidate
import CandidateDashboard from "./pages/CandidateDashboard";
import Jobs from "./pages/Jobs";
import JobDetails from "./pages/JobDetail";
import SavedJobs from "./pages/SavedJobs";
import MyApplications from "./pages/MyApplications";
import MyInterviews from "./pages/MyInterviews";
import Profile from "./pages/Profile";
import ApplyJob from "./pages/ApplyJob";

// Recruiter
import RecruiterDashboard from "./pages/RecruiterDashboard";
import CompanyProfile from "./pages/CompanyProfile";
import PostJob from "./pages/PostJob";
import ManageJobs from "./pages/ManageJobs";
import Applicants from "./pages/Applicant";
import Interviews from "./pages/Interviews";

// Admin
import AdminDashboard from "./pages/AdminDashboard";
import AdminUsers from "./pages/AdminUser";
import AdminCompanies from "./pages/AdminCompanies";
import AdminJobs from "./pages/AdminJobs";

// Role-based dashboard redirect
function DashboardRedirect() {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="page-message">Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const role = user.role?.toLowerCase();

  if (role === "candidate") {
    return <Navigate to="/dashboard" replace />;
  }

  if (role === "recruiter") {
    return <Navigate to="/recruiter-dashboard" replace />;
  }

  if (role === "admin") {
    return <Navigate to="/admin/dashboard" replace />;
  }

  return <Navigate to="/login" replace />;
}

function AppContent() {
  return (
    <>
      <Navbar />

      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />

        <Route
          path="/go-to-dashboard"
          element={<DashboardRedirect />}
        />

        {/* Authentication */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/forgot-password"
          element={<ForgotPassword />}
        />

        <Route
          path="/reset-password/:token"
          element={<ResetPassword />}
        />

        {/* Candidate Routes */}
        <Route
          element={
            <ProtectedRoute allowedRoles={["candidate"]} />
          }
        >
          <Route
            path="/dashboard"
            element={<CandidateDashboard />}
          />

          <Route path="/jobs" element={<Jobs />} />
          <Route path="/jobs/:id" element={<JobDetails />} />
          <Route path="/apply/:id" element={<ApplyJob />} />
          <Route path="/saved-jobs" element={<SavedJobs />} />

          <Route
            path="/my-applications"
            element={<MyApplications />}
          />

          <Route
            path="/my-interviews"
            element={<MyInterviews />}
          />

          <Route path="/profile" element={<Profile />} />
        </Route>

        {/* Recruiter Routes */}
        <Route
          element={
            <ProtectedRoute allowedRoles={["recruiter"]} />
          }
        >
          <Route
            path="/recruiter-dashboard"
            element={<RecruiterDashboard />}
          />

          <Route
            path="/recruiter/company"
            element={<CompanyProfile />}
          />

          <Route
            path="/recruiter/jobs"
            element={<ManageJobs />}
          />

          <Route
            path="/recruiter/jobs/create"
            element={<PostJob />}
          />

          <Route
            path="/recruiter/applicants"
            element={<Applicants />}
          />

          <Route
            path="/recruiter/interviews"
            element={<Interviews />}
          />
        </Route>

        {/* Admin Routes */}
        <Route
          element={
            <ProtectedRoute allowedRoles={["admin"]} />
          }
        >
          <Route
            path="/admin/dashboard"
            element={<AdminDashboard />}
          />

          <Route
            path="/admin/users"
            element={<AdminUsers />}
          />

          <Route
            path="/admin/companies"
            element={<AdminCompanies />}
          />

          <Route
            path="/admin/jobs"
            element={<AdminJobs />}
          />
        </Route>

        {/* Unknown Route */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Routes>
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <SocketProvider>
        <AppContent />
      </SocketProvider>
    </AuthProvider>
  );
}

export default App;
