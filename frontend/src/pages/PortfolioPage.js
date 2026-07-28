import { useEffect, useState } from "react";

import SectionCard from "../components/SectionCard";
import DashboardLayout from "../dashboard/DashboardLayout";
import { getSession } from "../services/authService";
import { createPortfolioEntry, fetchPortfolio } from "../services/portfolioService";

const initialFormState = {
  project_title: "",
  description: "",
  github_link: "",
  skills: "",
  certifications: "",
  work_experience: "",
};

function PortfolioPage() {
  const session = getSession();
  const [entries, setEntries] = useState([]);
  const [formState, setFormState] = useState(initialFormState);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadPortfolio = async () => {
    try {
      const data = await fetchPortfolio(session.user_id);
      setEntries(data);
    } catch (err) {
      setError(err.response?.data?.detail || "Unable to load portfolio.");
    }
  };

  useEffect(() => {
    loadPortfolio();
  }, [session.user_id]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");
    try {
      await createPortfolioEntry({
        ...formState,
        github_link: formState.github_link || null,
        skills: formState.skills.split(",").map((item) => item.trim()).filter(Boolean),
        certifications: formState.certifications.split(",").map((item) => item.trim()).filter(Boolean),
      });
      setMessage("Portfolio item added successfully.");
      setFormState(initialFormState);
      loadPortfolio();
    } catch (err) {
      setError(err.response?.data?.detail || "Unable to create portfolio entry.");
    }
  };

  return (
    <DashboardLayout
      title="Portfolio Management"
      subtitle="Showcase projects, certifications, work experience, and technical depth in one recruiter-ready profile."
    >
      {message ? <div className="alert alert-success">{message}</div> : null}
      {error ? <div className="alert alert-danger">{error}</div> : null}

      <div className="row g-4">
        <div className="col-lg-5">
          <SectionCard title="Add Portfolio Entry" subtitle="Create polished proof points that support your resume.">
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Project Title</label>
                <input
                  className="form-control"
                  value={formState.project_title}
                  onChange={(event) => setFormState({ ...formState, project_title: event.target.value })}
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Description</label>
                <textarea
                  className="form-control"
                  rows="4"
                  value={formState.description}
                  onChange={(event) => setFormState({ ...formState, description: event.target.value })}
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">GitHub Link</label>
                <input
                  className="form-control"
                  value={formState.github_link}
                  onChange={(event) => setFormState({ ...formState, github_link: event.target.value })}
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Skills (comma separated)</label>
                <input
                  className="form-control"
                  value={formState.skills}
                  onChange={(event) => setFormState({ ...formState, skills: event.target.value })}
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Certifications (comma separated)</label>
                <input
                  className="form-control"
                  value={formState.certifications}
                  onChange={(event) => setFormState({ ...formState, certifications: event.target.value })}
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Work Experience</label>
                <textarea
                  className="form-control"
                  rows="3"
                  value={formState.work_experience}
                  onChange={(event) => setFormState({ ...formState, work_experience: event.target.value })}
                />
              </div>
              <button className="btn btn-dark">Save Portfolio Entry</button>
            </form>
          </SectionCard>
        </div>
        <div className="col-lg-7">
          <SectionCard title="Portfolio Timeline" subtitle="Your public-facing proof of work and professional growth.">
            <div className="d-grid gap-3">
              {entries.map((entry) => (
                <div key={entry.id} className="border rounded-4 p-4">
                  <div className="d-flex justify-content-between align-items-start">
                    <div>
                      <h5 className="fw-bold mb-1">{entry.project_title}</h5>
                      <p className="text-muted mb-2">{entry.description}</p>
                    </div>
                    <span className="pill">Portfolio</span>
                  </div>
                  <div className="mb-3">
                    {entry.skills.map((skill) => (
                      <span className="skill-pill" key={`${entry.id}-${skill}`}>
                        {skill}
                      </span>
                    ))}
                  </div>
                  {entry.certifications.length ? (
                    <p className="mb-2">
                      <strong>Certifications:</strong> {entry.certifications.join(", ")}
                    </p>
                  ) : null}
                  {entry.work_experience ? (
                    <p className="mb-2">
                      <strong>Work experience:</strong> {entry.work_experience}
                    </p>
                  ) : null}
                  {entry.github_link ? (
                    <a href={entry.github_link} target="_blank" rel="noreferrer">
                      View GitHub Project
                    </a>
                  ) : null}
                </div>
              ))}
            </div>
          </SectionCard>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default PortfolioPage;
