function StatCard({ title, value, subtitle, icon, accent = "var(--brand-teal)" }) {
  return (
    <div className="surface-card p-4 h-100">
      <div className="d-flex justify-content-between align-items-start">
        <div>
          <p className="text-uppercase text-muted small mb-2">{title}</p>
          <h3 className="fw-bold mb-1">{value}</h3>
          <p className="text-muted mb-0">{subtitle}</p>
        </div>
        <div
          className="rounded-circle d-flex align-items-center justify-content-center"
          style={{ width: 52, height: 52, backgroundColor: `${accent}1a`, color: accent }}
        >
          <i className={`bi ${icon} fs-4`} />
        </div>
      </div>
    </div>
  );
}

export default StatCard;
