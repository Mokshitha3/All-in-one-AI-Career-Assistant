import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { loginUser, registerUser } from "../services/authService";

const initialRegisterState = {
  name: "",
  email: "",
  password: "",
  role: "candidate",
};

const initialLoginState = {
  email: "",
  password: "",
};

function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState("login");
  const [loginData, setLoginData] = useState(initialLoginState);
  const [registerData, setRegisterData] = useState(initialRegisterState);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const goToHome = (role) => {
    navigate(role === "recruiter" ? "/recruiter" : "/dashboard");
  };

  const handleLogin = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const session = await loginUser(loginData);
      goToHome(session.role);
    } catch (err) {
      setError(err.response?.data?.detail || "Unable to login.");
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      await registerUser(registerData);
      const session = await loginUser({ email: registerData.email, password: registerData.password });
      goToHome(session.role);
    } catch (err) {
      setError(err.response?.data?.detail || "Unable to register.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-xl-10">
          <div className="hero-panel p-4 p-lg-5">
            <div className="row g-4 align-items-center">
              <div className="col-lg-6">
                <p className="metric-badge d-inline-flex mb-3">Secure Access</p>
                <h2 className="display-6 fw-bold mb-3">Join the all-in-one career development platform.</h2>
                <p className="text-white-50 mb-4">
                  Candidates can manage resumes, portfolios, and applications while recruiters rank
                  talent using AI-powered fit scoring.
                </p>
                <div className="surface-card p-4 text-dark">
                  <h5 className="fw-bold">Demo accounts after seeding</h5>
                  <p className="mb-1">Candidate: `candidate@example.com`</p>
                  <p className="mb-1">Recruiter: `recruiter@example.com`</p>
                  <p className="mb-0">Password: `Password123!`</p>
                </div>
              </div>

              <div className="col-lg-6">
                <div className="glass-card p-4 text-dark">
                  <div className="d-flex gap-2 mb-4">
                    <button
                      className={`btn ${mode === "login" ? "btn-dark" : "btn-outline-dark"}`}
                      onClick={() => setMode("login")}
                    >
                      Login
                    </button>
                    <button
                      className={`btn ${mode === "register" ? "btn-dark" : "btn-outline-dark"}`}
                      onClick={() => setMode("register")}
                    >
                      Register
                    </button>
                  </div>

                  {error ? <div className="alert alert-danger">{error}</div> : null}

                  {mode === "login" ? (
                    <form onSubmit={handleLogin}>
                      <div className="mb-3">
                        <label className="form-label">Email</label>
                        <input
                          className="form-control"
                          type="email"
                          value={loginData.email}
                          onChange={(event) => setLoginData({ ...loginData, email: event.target.value })}
                          required
                        />
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Password</label>
                        <input
                          className="form-control"
                          type="password"
                          value={loginData.password}
                          onChange={(event) => setLoginData({ ...loginData, password: event.target.value })}
                          required
                        />
                      </div>
                      <button className="btn btn-dark w-100" disabled={loading}>
                        {loading ? "Signing in..." : "Login"}
                      </button>
                    </form>
                  ) : (
                    <form onSubmit={handleRegister}>
                      <div className="mb-3">
                        <label className="form-label">Full Name</label>
                        <input
                          className="form-control"
                          value={registerData.name}
                          onChange={(event) => setRegisterData({ ...registerData, name: event.target.value })}
                          required
                        />
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Email</label>
                        <input
                          className="form-control"
                          type="email"
                          value={registerData.email}
                          onChange={(event) => setRegisterData({ ...registerData, email: event.target.value })}
                          required
                        />
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Password</label>
                        <input
                          className="form-control"
                          type="password"
                          value={registerData.password}
                          onChange={(event) => setRegisterData({ ...registerData, password: event.target.value })}
                          required
                        />
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Role</label>
                        <select
                          className="form-select"
                          value={registerData.role}
                          onChange={(event) => setRegisterData({ ...registerData, role: event.target.value })}
                        >
                          <option value="candidate">Candidate</option>
                          <option value="recruiter">Recruiter</option>
                        </select>
                      </div>
                      <button className="btn btn-dark w-100" disabled={loading}>
                        {loading ? "Creating account..." : "Create Account"}
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AuthPage;
