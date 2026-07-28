import { NavLink, useNavigate } from "react-router-dom";

import { clearSession, getSession } from "../services/authService";

const candidateLinks = [
  { to: "/dashboard", icon: "bi-grid-1x2-fill", label: "Dashboard" },
  { to: "/resume", icon: "bi-file-earmark-text-fill", label: "Resume Builder" },
  { to: "/portfolio", icon: "bi-person-vcard-fill", label: "Portfolio" },
  { to: "/jobs", icon: "bi-briefcase-fill", label: "Job Search" },
  { to: "/applications", icon: "bi-kanban-fill", label: "Applications" },
  { to: "/analytics", icon: "bi-bar-chart-fill", label: "Analytics" },
];

const recruiterLinks = [
  { to: "/recruiter", icon: "bi-people-fill", label: "Recruiter Hub" },
  { to: "/portfolio", icon: "bi-person-lines-fill", label: "Candidate Portfolio" },
];

function DashboardLayout({ title, subtitle, children }) {
  const navigate = useNavigate();
  const session = getSession();
  const links = session?.role === "recruiter" ? recruiterLinks : candidateLinks;

  const handleLogout = () => {
    clearSession();
    navigate("/auth");
  };

  return (
    <div className="container-fluid py-4 app-shell">
      <div className="row g-4">
        <div className="col-lg-3 col-xl-2">
          <div className="sidebar-shell">
            <div className="mb-4">
              <p className="text-uppercase small text-white-50 mb-2">AI Career Assistant</p>
              <h3 className="fw-bold mb-1">Career OS</h3>
              <p className="text-white-50 mb-0 small">
                {session?.role === "recruiter" ? "Recruiter intelligence workspace" : "Candidate growth workspace"}
              </p>
            </div>

            <div className="d-grid gap-2">
              {links.map((link) => (
                <NavLink key={link.to} to={link.to} className="sidebar-link">
                  <i className={`bi ${link.icon}`} />
                  <span>{link.label}</span>
                </NavLink>
              ))}
            </div>

            <div className="mt-5 pt-4 border-top border-secondary-subtle">
              <p className="text-white-50 small mb-1">Signed in as</p>
              <div className="fw-semibold">{session?.name}</div>
              <div className="text-capitalize text-white-50 small mb-3">{session?.role}</div>
              <button className="btn btn-outline-light btn-sm" onClick={handleLogout}>
                Logout
              </button>
            </div>
          </div>
        </div>

        <div className="col-lg-9 col-xl-10">
          <div className="glass-card p-4 p-lg-5">
            <div className="d-flex flex-wrap justify-content-between align-items-start gap-3 mb-4">
              <div>
                <p className="pill mb-2">
                  <i className="bi bi-stars" />
                  AI-powered career intelligence
                </p>
                <h1 className="page-title mb-1">{title}</h1>
                <p className="text-muted mb-0">{subtitle}</p>
              </div>
              <div className="text-end">
                <p className="small text-muted mb-1">Current mode</p>
                <div className="fw-semibold text-capitalize">{session?.role}</div>
              </div>
            </div>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardLayout;
