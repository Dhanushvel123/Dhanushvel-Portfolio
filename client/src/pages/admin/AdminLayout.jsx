import { NavLink, Outlet, Link } from "react-router-dom";
import {
  FiFolder,
  FiCpu,
  FiBriefcase,
  FiBook,
  FiUser,
  FiLogOut,
  FiExternalLink,
} from "react-icons/fi";
import ThemeToggle from "../../components/ThemeToggle.jsx";
import { useLogout } from "./adminHooks.js";

const items = [
  { to: "/admin/dashboard", label: "Projects", icon: FiFolder, end: true },
  { to: "/admin/dashboard/skills", label: "Skills", icon: FiCpu },
  { to: "/admin/dashboard/experience", label: "Experience", icon: FiBriefcase },
  { to: "/admin/dashboard/education", label: "Education", icon: FiBook },
  { to: "/admin/dashboard/profile", label: "Profile", icon: FiUser },
];

export default function AdminLayout() {
  const logout = useLogout();

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <Link to="/" className="admin-brand">
          Dhanushvel<span>.</span>
          <small>Admin</small>
        </Link>

        <nav aria-label="Admin sections">
          {items.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) => `side-link ${isActive ? "active" : ""}`}
            >
              <Icon aria-hidden="true" /> {label}
            </NavLink>
          ))}
        </nav>

        <div className="side-foot">
          <a href="/" target="_blank" rel="noreferrer" className="side-link">
            <FiExternalLink aria-hidden="true" /> View site
          </a>
          <button className="side-link" onClick={logout}>
            <FiLogOut aria-hidden="true" /> Log out
          </button>
          <ThemeToggle />
        </div>
      </aside>

      <main className="admin-content">
        <Outlet />
      </main>
    </div>
  );
}