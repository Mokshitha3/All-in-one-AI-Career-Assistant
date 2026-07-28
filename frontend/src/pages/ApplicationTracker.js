import { useEffect, useState } from "react";

import SectionCard from "../components/SectionCard";
import DashboardLayout from "../dashboard/DashboardLayout";
import { fetchApplications } from "../services/applicationService";
import { getSession } from "../services/authService";

function ApplicationTracker() {
  const session = getSession();
  const [applications, setApplications] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadApplications = async () => {
      try {
        const data = await fetchApplications(session.user_id);
        setApplications(data);
      } catch (err) {
        setError(err.response?.data?.detail || "Unable to load applications.");
      }
    };

    loadApplications();
  }, [session.user_id]);

  return (
    <DashboardLayout
      title="Application Tracker"
      subtitle="Keep every application, note, stage, and follow-up visible in one place."
    >
      {error ? <div className="alert alert-danger">{error}</div> : null}

      <SectionCard title="Your Pipeline" subtitle="Track status, notes, interview stages, and timing.">
        <div className="table-responsive">
          <table className="table align-middle">
            <thead>
              <tr>
                <th>Job</th>
                <th>Company</th>
                <th>Status</th>
                <th>Stage</th>
                <th>Note</th>
                <th>Applied Date</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((application) => (
                <tr key={application.id}>
                  <td className="fw-semibold">{application.job_title}</td>
                  <td>{application.company}</td>
                  <td>
                    <span className="pill">{application.status}</span>
                  </td>
                  <td>{application.interview_stage}</td>
                  <td>{application.note || "No notes yet"}</td>
                  <td>{new Date(application.applied_date).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </DashboardLayout>
  );
}

export default ApplicationTracker;
