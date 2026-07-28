import { useEffect, useMemo, useState } from "react";

import SectionCard from "../components/SectionCard";
import StatCard from "../components/StatCard";
import DashboardLayout from "../dashboard/DashboardLayout";
import { fetchRankedCandidates, fetchJobs, postJob } from "../services/jobService";

const initialJobState = {
  title: "",
  company: "",
  description: "",
  skills_required: "",
  experience_level: "",
  location: "",
};

function RecruiterDashboard() {
  const [jobs, setJobs] = useState([]);
  const [selectedJobId, setSelectedJobId] = useState(null);
  const [rankings, setRankings] = useState([]);
  const [jobForm, setJobForm] = useState(initialJobState);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadJobs = async () => {
    try {
      const data = await fetchJobs();
      setJobs(data);
      if (!selectedJobId && data.length) {
        setSelectedJobId(data[0].id);
      }
    } catch (err) {
      setError(err.response?.data?.detail || "Unable to load recruiter jobs.");
    }
  };

  useEffect(() => {
    loadJobs();
  }, []);

  useEffect(() => {
    const loadRankings = async () => {
      if (!selectedJobId) {
        return;
      }
      try {
        const data = await fetchRankedCandidates(selectedJobId);
        setRankings(data);
      } catch (err) {
        setError(err.response?.data?.detail || "Unable to rank candidates.");
      }
    };

    loadRankings();
  }, [selectedJobId]);

  const stats = useMemo(
    () => ({
      activeJobs: jobs.length,
      candidatesRanked: rankings.length,
      topFit: rankings[0]?.match_percentage || 0,
    }),
    [jobs.length, rankings]
  );

  const handlePostJob = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");
    try {
      await postJob({
        ...jobForm,
        skills_required: jobForm.skills_required.split(",").map((item) => item.trim()).filter(Boolean),
      });
      setJobForm(initialJobState);
      setMessage("Job posted successfully.");
      loadJobs();
    } catch (err) {
      setError(err.response?.data?.detail || "Unable to post job.");
    }
  };

  return (
    <DashboardLayout
      title="Recruiter Dashboard"
      subtitle="Post roles, inspect candidate quality, and shortlist talent using AI-based skill match ranking."
    >
      {message ? <div className="alert alert-success">{message}</div> : null}
      {error ? <div className="alert alert-danger">{error}</div> : null}

      <div className="row g-4 mb-4">
        <div className="col-md-4">
          <StatCard title="Active Jobs" value={stats.activeJobs} subtitle="Published opportunities" icon="bi-briefcase-fill" />
        </div>
        <div className="col-md-4">
          <StatCard
            title="Candidates Ranked"
            value={stats.candidatesRanked}
            subtitle="Applicants scored against job fit"
            icon="bi-people-fill"
            accent="#ffb703"
          />
        </div>
        <div className="col-md-4">
          <StatCard
            title="Top Match"
            value={`${stats.topFit}%`}
            subtitle="Highest candidate-job alignment"
            icon="bi-trophy-fill"
            accent="#102542"
          />
        </div>
      </div>

      <div className="row g-4">
        <div className="col-lg-5">
          <SectionCard title="Post New Job" subtitle="Create recruiter-facing roles with required skill signals.">
            <form onSubmit={handlePostJob}>
              <div className="mb-3">
                <label className="form-label">Title</label>
                <input
                  className="form-control"
                  value={jobForm.title}
                  onChange={(event) => setJobForm({ ...jobForm, title: event.target.value })}
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Company</label>
                <input
                  className="form-control"
                  value={jobForm.company}
                  onChange={(event) => setJobForm({ ...jobForm, company: event.target.value })}
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Description</label>
                <textarea
                  className="form-control"
                  rows="4"
                  value={jobForm.description}
                  onChange={(event) => setJobForm({ ...jobForm, description: event.target.value })}
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Skills Required</label>
                <input
                  className="form-control"
                  value={jobForm.skills_required}
                  onChange={(event) => setJobForm({ ...jobForm, skills_required: event.target.value })}
                  placeholder="react, fastapi, postgresql"
                  required
                />
              </div>
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label">Experience Level</label>
                  <input
                    className="form-control"
                    value={jobForm.experience_level}
                    onChange={(event) => setJobForm({ ...jobForm, experience_level: event.target.value })}
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Location</label>
                  <input
                    className="form-control"
                    value={jobForm.location}
                    onChange={(event) => setJobForm({ ...jobForm, location: event.target.value })}
                  />
                </div>
              </div>
              <button className="btn btn-dark mt-3">Post Job</button>
            </form>
          </SectionCard>
        </div>

        <div className="col-lg-7">
          <SectionCard
            title="Candidate Ranking"
            subtitle="AI sorts applicants by cosine-similarity skill fit against the selected job."
            action={
              <select
                className="form-select"
                style={{ maxWidth: 280 }}
                value={selectedJobId || ""}
                onChange={(event) => setSelectedJobId(Number(event.target.value))}
              >
                {jobs.map((job) => (
                  <option key={job.id} value={job.id}>
                    {job.title} - {job.company}
                  </option>
                ))}
              </select>
            }
          >
            <div className="d-grid gap-3">
              {rankings.map((candidate) => (
                <div key={candidate.user_id} className="border rounded-4 p-4">
                  <div className="d-flex justify-content-between align-items-start">
                    <div>
                      <h5 className="fw-bold mb-1">{candidate.candidate_name}</h5>
                      <p className="text-muted mb-2">{candidate.email}</p>
                    </div>
                    <span className="pill">{candidate.match_percentage}% fit</span>
                  </div>
                  <p className="mb-2">
                    <strong>Matched skills:</strong> {candidate.matched_skills.join(", ") || "None yet"}
                  </p>
                  <p className="mb-0 text-muted">
                    <strong>Missing skills:</strong> {candidate.missing_skills.join(", ") || "No major gaps"}
                  </p>
                </div>
              ))}
              {!rankings.length ? <p className="text-muted mb-0">No applicants ranked for this job yet.</p> : null}
            </div>
          </SectionCard>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default RecruiterDashboard;
