function SectionCard({ title, action, children, subtitle }) {
  return (
    <div className="surface-card p-4 h-100">
      <div className="d-flex justify-content-between align-items-start mb-3">
        <div>
          <h5 className="fw-bold mb-1">{title}</h5>
          {subtitle ? <p className="text-muted mb-0">{subtitle}</p> : null}
        </div>
        {action}
      </div>
      {children}
    </div>
  );
}

export default SectionCard;
