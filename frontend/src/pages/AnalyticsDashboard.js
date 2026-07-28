import { useEffect, useMemo, useState } from "react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import SectionCard from "../components/SectionCard";
import StatCard from "../components/StatCard";
import DashboardLayout from "../dashboard/DashboardLayout";
import { fetchAnalyticsDashboard } from "../services/analyticsService";
import { getSession } from "../services/authService";

function AnalyticsDashboard() {
  const session = getSession();
  const [dashboard, setDashboard] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const data = await fetchAnalyticsDashboard(session.user_id);
        setDashboard(data);
      } catch (err) {
        setError(err.response?.data?.detail || "Unable to load analytics.");
      }
    };

    loadDashboard();
  }, [session.user_id]);

  const readinessChartData = useMemo(
    () => [
      { metric: "Profile", score: dashboard?.profile_completeness_score || 0 },
      { metric: "Success", score: dashboard?.application_success_rate || 0 },
      { metric: "Interview", score: dashboard?.interview_readiness_score || 0 },
    ],
    [dashboard]
  );

  return (
    <DashboardLayout
      title="Analytics Dashboard"
      subtitle="Translate profile data into clear career insights, progress signals, and next-step recommendations."
    >
      {error ? <div className="alert alert-danger">{error}</div> : null}

      <div className="row g-4 mb-4">
        <div className="col-md-4">
          <StatCard
            title="Profile Score"
            value={`${dashboard?.profile_completeness_score || 0}%`}
            subtitle="Strength of current public profile"
            icon="bi-person-bounding-box"
          />
        </div>
        <div className="col-md-4">
          <StatCard
            title="Application Success"
            value={`${dashboard?.application_success_rate || 0}%`}
            subtitle="Conversion toward interviews and offers"
            icon="bi-bullseye"
            accent="#ffb703"
          />
        </div>
        <div className="col-md-4">
          <StatCard
            title="Interview Readiness"
            value={`${dashboard?.interview_readiness_score || 0}/100`}
            subtitle="Composite confidence estimate"
            icon="bi-mortarboard-fill"
            accent="#102542"
          />
        </div>
      </div>

      <div className="row g-4">
        <div className="col-lg-7">
          <SectionCard title="Career Performance Snapshot" subtitle="A compact view of core readiness signals.">
            <div className="chart-wrap">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={readinessChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#dfe7ef" />
                  <XAxis dataKey="metric" />
                  <YAxis domain={[0, 100]} />
                  <Tooltip />
                  <Bar dataKey="score" fill="#1b998b" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </SectionCard>
        </div>
        <div className="col-lg-5">
          <SectionCard title="Notification Feed" subtitle="What the platform wants you to act on next.">
            <ul className="mb-0">
              {(dashboard?.notification_feed || []).map((item) => (
                <li key={item} className="mb-3">
                  {item}
                </li>
              ))}
            </ul>
          </SectionCard>
        </div>
      </div>

      <div className="row g-4 mt-1">
        <div className="col-lg-6">
          <SectionCard title="Skill Gap Analysis" subtitle="Skills commonly requested in relevant jobs but missing from your profile.">
            <div>
              {(dashboard?.skill_gap_analysis || []).map((skill) => (
                <span className="skill-pill" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </SectionCard>
        </div>
        <div className="col-lg-6">
          <SectionCard title="ATS Optimization Checklist" subtitle="AI-generated resume improvements to increase visibility.">
            <ul className="mb-0">
              {(dashboard?.ats_optimization_tips || []).map((tip) => (
                <li key={tip} className="mb-2">
                  {tip}
                </li>
              ))}
            </ul>
          </SectionCard>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default AnalyticsDashboard;
