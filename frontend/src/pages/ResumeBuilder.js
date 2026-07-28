import { useEffect, useState } from "react";
import jsPDF from "jspdf";

import ResumePreview from "../components/ResumePreview";
import SectionCard from "../components/SectionCard";
import DashboardLayout from "../dashboard/DashboardLayout";
import { analyzeResume, uploadResume } from "../services/resumeService";

const starterResume = `Aarav Sharma
Full Stack AI Engineer
Email: aarav@example.com | GitHub: github.com/aarav

Summary
Full-stack developer with experience building React, FastAPI, PostgreSQL, Docker, and AWS applications.

Projects
- Built an AI-powered job matching system that improved recommendation quality by 35%.
- Developed recruiter dashboards with analytics, resume parsing, and candidate ranking workflows.

Skills
Python, React, FastAPI, PostgreSQL, Docker, AWS, Machine Learning, Communication
`;

function ResumeBuilder() {
  const [resumeText, setResumeText] = useState(starterResume);
  const [analysis, setAnalysis] = useState(null);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  const loadLatestAnalysis = async () => {
    try {
      const response = await analyzeResume();
      setAnalysis(response);
    } catch (err) {
      if (err.response?.status !== 404) {
        setError(err.response?.data?.detail || "Unable to analyze resume.");
      }
    }
  };

  useEffect(() => {
    loadLatestAnalysis();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus("");
    setError("");
    try {
      await uploadResume({ resume_text: resumeText });
      setStatus("Resume uploaded and analyzed successfully.");
      loadLatestAnalysis();
    } catch (err) {
      setError(err.response?.data?.detail || "Unable to save resume.");
    }
  };

  const handleExportPdf = () => {
    const pdf = new jsPDF();
    const lines = pdf.splitTextToSize(resumeText, 180);
    pdf.setFont("times", "normal");
    pdf.setFontSize(12);
    pdf.text(lines, 15, 20);
    pdf.save("ai-career-assistant-resume.pdf");
  };

  return (
    <DashboardLayout
      title="AI Resume Builder"
      subtitle="Create ATS-friendly resumes, get AI feedback, and export polished versions as PDF."
    >
      {status ? <div className="alert alert-success">{status}</div> : null}
      {error ? <div className="alert alert-danger">{error}</div> : null}

      <div className="row g-4">
        <div className="col-lg-6">
          <SectionCard
            title="Resume Workspace"
            subtitle="Draft or paste your resume content, then let AI extract skills and optimization tips."
            action={
              <button className="btn btn-outline-dark btn-sm" onClick={handleExportPdf}>
                Export PDF
              </button>
            }
          >
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <textarea
                  className="form-control"
                  rows="18"
                  value={resumeText}
                  onChange={(event) => setResumeText(event.target.value)}
                />
              </div>
              <button className="btn btn-dark">Save and Analyze Resume</button>
            </form>
          </SectionCard>
        </div>
        <div className="col-lg-6">
          <SectionCard title="Resume Preview" subtitle="See how your content reads before export or submission.">
            <ResumePreview content={resumeText} />
          </SectionCard>
        </div>
      </div>

      <div className="row g-4 mt-1">
        <div className="col-lg-4">
          <SectionCard title="Extracted Skills">
            {(analysis?.skills_extracted || []).map((skill) => (
              <span className="skill-pill" key={skill}>
                {skill}
              </span>
            ))}
          </SectionCard>
        </div>
        <div className="col-lg-4">
          <SectionCard title="ATS Keywords">
            {(analysis?.ats_keywords || []).map((keyword) => (
              <span className="skill-pill" key={keyword}>
                {keyword}
              </span>
            ))}
          </SectionCard>
        </div>
        <div className="col-lg-4">
          <SectionCard title="AI Recommendations">
            <ul className="mb-0">
              {(analysis?.ai_suggestions || []).map((suggestion) => (
                <li key={suggestion} className="mb-2">
                  {suggestion}
                </li>
              ))}
            </ul>
            {analysis ? (
              <div className="mt-3">
                <span className="pill">Improvement Score: {analysis.improvement_score}/100</span>
              </div>
            ) : null}
          </SectionCard>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default ResumeBuilder;
