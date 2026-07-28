import { useEffect, useState } from "react";

import SectionCard from "../components/SectionCard";
import StatCard from "../components/StatCard";
import DashboardLayout from "../dashboard/DashboardLayout";
import InsightCharts from "../dashboard/InsightCharts";
import { fetchAnalyticsDashboard } from "../services/analyticsService";
import { fetchApplications } from "../services/applicationService";
import { getSession } from "../services/authService";

function CandidateDashboard() {
  const session = getSession();
  const [dashboard, setDashboard] = useState(null);
  const [applications, setApplications] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadData = async () => {
      try {
        const [analyticsData, applicationData] = await Promise.all([
          fetchAnalyticsDashboard(session.user_id),
          fetchApplications(session.user_id),
        ]);
        setDashboard(analyticsData);
        setApplications(applicationData);
      } catch (err) {
        setError(err.response?.data?.detail || "Unable to load dashboard.");
      }
    };

    loadData();
  }, [session.user_id]);

  const applicationTrend = [
    { name: "Week 1", applications: 2 },
    { name: "Week 2", applications: 4 },
    { name: "Week 3", applications: 3 },
    { name: "Week 4", applications: applications.length || 5 },
  ];

  const profileSplit = dashboard
    ? [
        { name: "Complete", value: dashboard.profile_completeness_score },
        { name: "Remaining", value: 100 - dashboard.profile_completeness_score },
      ]
    : [];

  return (
    <DashboardLayout
      title="Candidate Dashboard"
      subtitle="Monitor career momentum, optimize your profile, and act on the strongest job matches."
    >
      {error ? <div className="alert alert-danger">{error}</div> : null}

      <div className="row g-4 mb-4">
        <div className="col-md-6 col-xl-3">
          <StatCard
            title="Profile Completeness"
            value={`${dashboard?.profile_completeness_score || 0}%`}
            subtitle="Add portfolio and resume signals"
            icon="bi-person-check-fill"
          />
        </div>
        <div className="col-md-6 col-xl-3">
          <StatCard
            title="Success Rate"
            value={`${dashboard?.application_success_rate || 0}%`}
            subtitle="Interview and offer conversion"
            icon="bi-graph-up-arrow"
            accent="#ffb703"
          />
        </div>
        <div className="col-md-6 col-xl-3">
          <StatCard
            title="Readiness Score"
            value={`${dashboard?.interview_readiness_score || 0}/100`}
            subtitle="Resume, projects, and application health"
            icon="bi-lightning-charge-fill"
            accent="#102542"
          />
        </div>
        <div className="col-md-6 col-xl-3">
          <StatCard
            title="Tracked Applications"
            value={applications.length}
            subtitle="Pipeline currently in motion"
            icon="bi-kanban-fill"
            accent="#83c5be"
          />
        </div>
      </div>

      <InsightCharts applicationData={applicationTrend} profileData={profileSplit} />

      <div className="row g-4 mt-1">
        <div className="col-lg-6">
          <SectionCard
            title="Recommended Jobs"
            subtitle="Best-fit roles based on your latest resume and skills."
          >
            <div className="d-grid gap-3">
              {(dashboard?.recommended_jobs || []).map((job) => (
                <div className="border rounded-4 p-3" key={job.id}>
                  <div className="d-flex justify-content-between align-items-start">
                    <div>
                      <h6 className="fw-bold mb-1">{job.title}</h6>
                      <p className="text-muted mb-2">
                        {job.company} {job.location ? `• ${job.location}` : ""}
                      </p>
                    </div>
                    <span className="pill">{job.match_percentage}% match</span>
                  </div>
                  <div>
                    {job.skills_required.map((skill) => (
                      <span className="skill-pill" key={`${job.id}-${skill}`}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>
        <div className="col-lg-6">
          <SectionCard
            title="AI Insights"
            subtitle="High-value actions to strengthen applications and recruiter visibility."
          >
            <div className="mb-4">
              <h6 className="fw-bold">Skill Gaps</h6>
              <div>
                {(dashboard?.skill_gap_analysis || []).map((skill) => (
                  <span className="skill-pill" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div className="mb-4">
              <h6 className="fw-bold">ATS Optimization Tips</h6>
              <ul className="mb-0">
                {(dashboard?.ats_optimization_tips || []).map((tip) => (
                  <li key={tip} className="mb-2">
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h6 className="fw-bold">Notifications</h6>
              <ul className="mb-0">
                {(dashboard?.notification_feed || []).map((item) => (
                  <li key={item} className="mb-2">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </SectionCard>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default CandidateDashboard;
