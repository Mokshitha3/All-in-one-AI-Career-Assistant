import { CartesianGrid, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis, Cell } from "recharts";

function InsightCharts({ applicationData, profileData }) {
  const colors = ["#1b998b", "#ffb703", "#0d1b2a", "#83c5be"];

  return (
    <div className="row g-4">
      <div className="col-lg-7">
        <div className="surface-card p-4 h-100">
          <h5 className="fw-bold mb-3">Application Momentum</h5>
          <div className="chart-wrap">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={applicationData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#dfe7ef" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="applications" stroke="#1b998b" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      <div className="col-lg-5">
        <div className="surface-card p-4 h-100">
          <h5 className="fw-bold mb-3">Profile Readiness Split</h5>
          <div className="chart-wrap">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={profileData} dataKey="value" nameKey="name" innerRadius={70} outerRadius={100}>
                  {profileData.map((entry, index) => (
                    <Cell key={entry.name} fill={colors[index % colors.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

export default InsightCharts;
