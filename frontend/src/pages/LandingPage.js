import { Link } from "react-router-dom";

function LandingPage() {
  const highlights = [
    "AI resume optimization and ATS keyword guidance",
    "Digital portfolios with projects, certifications, and GitHub links",
    "Smart job recommendations with skill-gap analysis",
    "Recruiter ranking dashboard and application pipeline tracking",
  ];

  const metrics = [
    { label: "Resume Fit", value: "92%" },
    { label: "Match Score", value: "88%" },
    { label: "Profile Health", value: "81%" },
  ];

  return (
    <div className="container py-5">
      <div className="hero-panel p-4 p-lg-5 mb-5">
        <div className="row align-items-center g-4">
          <div className="col-lg-7">
            <p className="metric-badge d-inline-flex mb-3">AI Career Assistant Platform</p>
            <h1 className="display-4 fw-bold mb-3">
              Build stronger careers with one AI-powered workspace.
            </h1>
            <p className="lead text-white-50 mb-4">
              Create ATS-friendly resumes, launch polished portfolios, manage applications,
              discover better-fit jobs, and help recruiters shortlist faster.
            </p>
            <div className="d-flex flex-wrap gap-3">
              <Link className="btn btn-warning btn-lg px-4" to="/auth">
                Get Started
              </Link>
              <a className="btn btn-outline-light btn-lg px-4" href="#features">
                Explore Features
              </a>
            </div>
          </div>
          <div className="col-lg-5">
            <div className="glass-card p-4 text-dark">
              <p className="small text-uppercase text-muted mb-2">Live Snapshot</p>
              <h4 className="fw-bold mb-4">Career Control Center</h4>
              <div className="row g-3">
                {metrics.map((item) => (
                  <div className="col-4" key={item.label}>
                    <div className="surface-card p-3 text-center h-100">
                      <div className="fw-bold fs-4">{item.value}</div>
                      <div className="small text-muted">{item.label}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="surface-card p-3 mt-3">
                <p className="fw-semibold mb-1">Recommended next step</p>
                <p className="text-muted mb-0">
                  Upload your resume to unlock ATS optimization, skill extraction, and job match scoring.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div id="features" className="row g-4">
        {highlights.map((feature, index) => (
          <div className="col-md-6" key={feature}>
            <div className="surface-card p-4 h-100">
              <div className="pill mb-3">Feature {index + 1}</div>
              <h4 className="fw-bold mb-2">{feature}</h4>
              <p className="text-muted mb-0">
                Designed for candidates, recruiters, and admins who want a single scalable platform
                instead of fragmented tools.
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default LandingPage;
