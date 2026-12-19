import { Routes, Route, Navigate, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";

import CandidateDashboard from "./pages/CandidateDashboard";
import RecruiterDashboard from "./pages/RecruiterDashboard";
import AdminDashboard from "./pages/AdminDashboard";

import Jobs from "./pages/Jobs";
import JobDetail from "./pages/JobDetail";
import SavedJobs from "./pages/SavedJobs";
import MyApplications from "./pages/MyApplications";
import MyInterviews from "./pages/MyInterviews";
import Profile from "./pages/Profile";
import ApplyJob from "./pages/ApplyJob";

import CompanyProfile from "./pages/CompanyProfile";
import PostJob from "./pages/PostJob";
import ManageJobs from "./pages/ManageJobs";
import Applicant from "./pages/Applicant";
import Interviews from "./pages/Interviews";

import AdminUsers from "./pages/AdminUser";
import AdminJobs from "./pages/AdminJobs";
import AdminApplications from "./pages/AdminApplications";
import AdminRecruiters from "./pages/AdminRecruiters";

import ProtectedRoute from "./components/ProtectedRoute";

import "./App.css";

function AdminPlaceholder({ title }) {
  return (
    <div style={{ padding: "30px", maxWidth: "800px", margin: "0 auto" }}>
      <h1>{title}</h1>
      <p>Yeh page abhi ban raha hai. Dashboard se wapas jaane ke liye sidebar use karo.</p>
    </div>
  );
}

function App() {
  const location = useLocation();
  const isAdminPage = location.pathname.startsWith("/admin");

  return (
    <>
      {!isAdminPage && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/jobs/:id" element={<JobDetail />} />

        <Route path="/dashboard" element={<ProtectedRoute allowedRoles={["candidate"]}><CandidateDashboard /></ProtectedRoute>} />
        <Route path="/saved-jobs" element={<ProtectedRoute allowedRoles={["candidate"]}><SavedJobs /></ProtectedRoute>} />
        <Route path="/my-applications" element={<ProtectedRoute allowedRoles={["candidate"]}><MyApplications /></ProtectedRoute>} />
        <Route path="/my-interviews" element={<ProtectedRoute allowedRoles={["candidate"]}><MyInterviews /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute allowedRoles={["candidate"]}><Profile /></ProtectedRoute>} />
        <Route path="/apply/:id" element={<ProtectedRoute allowedRoles={["candidate"]}><ApplyJob /></ProtectedRoute>} />

        <Route path="/recruiter-dashboard" element={<ProtectedRoute allowedRoles={["recruiter"]}><RecruiterDashboard /></ProtectedRoute>} />
        <Route path="/company-profile" element={<ProtectedRoute allowedRoles={["recruiter"]}><CompanyProfile /></ProtectedRoute>} />
        <Route path="/post-job" element={<ProtectedRoute allowedRoles={["recruiter"]}><PostJob /></ProtectedRoute>} />
        <Route path="/manage-jobs" element={<ProtectedRoute allowedRoles={["recruiter"]}><ManageJobs /></ProtectedRoute>} />
        <Route path="/applicants" element={<ProtectedRoute allowedRoles={["recruiter"]}><Applicant /></ProtectedRoute>} />
        <Route path="/recruiter-interviews" element={<ProtectedRoute allowedRoles={["recruiter"]}><Interviews /></ProtectedRoute>} />

        <Route path="/admin/dashboard" element={<ProtectedRoute allowedRoles={["admin"]}><AdminDashboard /></ProtectedRoute>} />
        <Route path="/admin/users" element={<ProtectedRoute allowedRoles={["admin"]}><AdminUsers /></ProtectedRoute>} />
        <Route path="/admin/jobs" element={<ProtectedRoute allowedRoles={["admin"]}><AdminJobs /></ProtectedRoute>} />
        <Route path="/admin/applications" element={<ProtectedRoute allowedRoles={["admin"]}><AdminApplications /></ProtectedRoute>} />
        <Route path="/admin/recruiters" element={<ProtectedRoute allowedRoles={["admin"]}><AdminRecruiters /></ProtectedRoute>} />
        <Route path="/admin/settings" element={<ProtectedRoute allowedRoles={["admin"]}><AdminPlaceholder title="Settings" /></ProtectedRoute>} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;