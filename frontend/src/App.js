import { Navigate, Route, Routes } from "react-router-dom";

import ProtectedRoute from "./components/ProtectedRoute";
import AnalyticsDashboard from "./pages/AnalyticsDashboard";
import ApplicationTracker from "./pages/ApplicationTracker";
import AuthPage from "./pages/AuthPage";
import CandidateDashboard from "./pages/CandidateDashboard";
import JobSearchPage from "./pages/JobSearchPage";
import LandingPage from "./pages/LandingPage";
import PortfolioPage from "./pages/PortfolioPage";
import RecruiterDashboard from "./pages/RecruiterDashboard";
import ResumeBuilder from "./pages/ResumeBuilder";
import { getSession } from "./services/authService";

function App() {
  const session = getSession();

  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/auth" element={<AuthPage />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute roles={["candidate", "admin"]}>
            <CandidateDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/resume"
        element={
          <ProtectedRoute roles={["candidate", "admin"]}>
            <ResumeBuilder />
          </ProtectedRoute>
        }
      />
      <Route
        path="/portfolio"
        element={
          <ProtectedRoute roles={["candidate", "admin", "recruiter"]}>
            <PortfolioPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/jobs"
        element={
          <ProtectedRoute roles={["candidate", "admin"]}>
            <JobSearchPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/applications"
        element={
          <ProtectedRoute roles={["candidate", "admin"]}>
            <ApplicationTracker />
          </ProtectedRoute>
        }
      />
      <Route
        path="/recruiter"
        element={
          <ProtectedRoute roles={["recruiter", "admin"]}>
            <RecruiterDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/analytics"
        element={
          <ProtectedRoute roles={["candidate", "admin"]}>
            <AnalyticsDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="*"
        element={
          <Navigate
            to={
              session?.role === "recruiter"
                ? "/recruiter"
                : session?.access_token
                  ? "/dashboard"
                  : "/"
            }
            replace
          />
        }
      />
    </Routes>
  );
}

export default App;
