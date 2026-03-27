function SectionHeader({ label, title, sub }) {
  return (
    <div className="section-header" style={{ marginBottom: 20 }}>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "var(--green-pale)", border: "1px solid var(--border)", borderRadius: 100, padding: "6px 16px", fontSize: 12, color: "var(--green)", fontWeight: 600, marginBottom: 20, letterSpacing: "0.08em", textTransform: "uppercase", className: "badge" }}>
        <span style={{ width: 6, height: 6, background: "var(--green-light)", borderRadius: "50%", animation: "pulse 2s infinite" }}></span>
        {label}
      </div>
      <h2 style={{ fontFamily: "'Outfit'", fontSize: "clamp(32px,5vw,52px)", fontWeight: 900, lineHeight: 1.1, letterSpacing: -1, marginBottom: 16 }}>{title}</h2>
      <p style={{ fontSize: 16, color: "var(--text2)", lineHeight: 1.7, maxWidth: 560 }}>{sub}</p>
    </div>
  );
}

export default SectionHeader;
