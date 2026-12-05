import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home.jsx";
import AdminLogin from "./pages/AdminLogin.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import AdminLayout from "./pages/admin/AdminLayout.jsx";
import ProfileManager from "./pages/admin/ProfileManager.jsx";
import { SkillsManager, ExperienceManager, EducationManager } from "./pages/admin/ContentManagers.jsx";
import { getToken } from "./api/api.js";

const Protected = ({ children }) =>
  getToken() ? children : <Navigate to="/admin" replace />;

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/admin" element={<AdminLogin />} />
      <Route
        path="/admin/dashboard"
        element={
          <Protected>
            <AdminLayout />
          </Protected>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="skills" element={<SkillsManager />} />
        <Route path="experience" element={<ExperienceManager />} />
        <Route path="education" element={<EducationManager />} />
        <Route path="profile" element={<ProfileManager />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}