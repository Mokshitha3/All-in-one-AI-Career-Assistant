import { useEffect, useState } from "react";

import SectionCard from "../components/SectionCard";
import DashboardLayout from "../dashboard/DashboardLayout";
import { applyToJob } from "../services/applicationService";
import { getSession } from "../services/authService";
import { fetchJobs, fetchRecommendedJobs } from "../services/jobService";

function JobSearchPage() {
  const session = getSession();
  const [jobs, setJobs] = useState([]);
  const [recommended, setRecommended] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const loadJobs = async () => {
      try {
        const [jobData, recommendedData] = await Promise.all([
          fetchJobs(),
          fetchRecommendedJobs(session.user_id),
        ]);
        setJobs(jobData);
        setRecommended(recommendedData);
      } catch (err) {
        setError(err.response?.data?.detail || "Unable to load jobs.");
      }
    };

    loadJobs();
  }, [session.user_id]);

  const handleApply = async (jobId) => {
    setMessage("");
    setError("");
    try {
      await applyToJob({
        job_id: jobId,
        status: "Applied",
        interview_stage: "Application Submitted",
        note: "Applied through AI Career Assistant",
      });
      setMessage("Application submitted successfully.");
    } catch (err) {
      setError(err.response?.data?.detail || "Unable to apply for this job.");
    }
  };

  const recommendedById = new Map(recommended.map((job) => [job.id, job]));

  return (
    <DashboardLayout
      title="Job Search"
      subtitle="Discover open roles, compare match scores, and act on the opportunities most aligned with your profile."
    >
      {message ? <div className="alert alert-success">{message}</div> : null}
      {error ? <div className="alert alert-danger">{error}</div> : null}

      <div className="row g-4">
        <div className="col-12">
          <SectionCard title="Open Jobs" subtitle="Roles from recruiters and admins across the platform.">
            <div className="row g-4">
              {jobs.map((job) => {
                const recommendation = recommendedById.get(job.id);
                return (
                  <div className="col-lg-6" key={job.id}>
                    <div className="border rounded-4 p-4 h-100">
                      <div className="d-flex justify-content-between align-items-start gap-3">
                        <div>
                          <h5 className="fw-bold mb-1">{job.title}</h5>
                          <p className="text-muted mb-2">
                            {job.company} {job.location ? `• ${job.location}` : ""}
                          </p>
                        </div>
                        {recommendation ? <span className="pill">{recommendation.match_percentage}% match</span> : null}
                      </div>
                      <p className="text-muted">{job.description}</p>
                      <div className="mb-3">
                        {job.skills_required.map((skill) => (
                          <span className="skill-pill" key={`${job.id}-${skill}`}>
                            {skill}
                          </span>
                        ))}
                      </div>
                      {recommendation?.missing_skills?.length ? (
                        <p className="small text-muted">
                          Missing skills: {recommendation.missing_skills.join(", ")}
                        </p>
                      ) : null}
                      <button className="btn btn-dark" onClick={() => handleApply(job.id)}>
                        Apply Now
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </SectionCard>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default JobSearchPage;
