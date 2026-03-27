function Navbar({ active, setActive }) {
  const sections = ["Home", "Scanner", "Bins", "Map", "Analytics", "Tips", "History"];
  
  return (
    <nav style={{
      position: "sticky", top: 0, zIndex: 100,
      background: "rgba(240,247,240,0.88)", backdropFilter: "blur(20px)",
      borderBottom: "1px solid var(--border)",
      padding: "0 32px",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: "'Outfit'", fontWeight: 800, fontSize: 20, letterSpacing: -0.5 }}>
          <div style={{ width: 36, height: 36, background: "var(--green)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>♻</div>
          <span style={{ display: 'none' }} className="logo-text">Eco<span style={{ color: "var(--green)" }}>Sort</span></span>
        </div>
        <div style={{ display: "flex", gap: 4, overflowX: "auto", WebkitOverflowScrolling: "touch" }} className="nav-buttons">
          {sections.map(s => (
            <button key={s} onClick={() => setActive(s)}
              style={{
                background: active === s ? "var(--green)" : "transparent",
                color: active === s ? "white" : "var(--muted)",
                border: "none", borderRadius: 8, padding: "7px 14px",
                fontFamily: "'Outfit'", fontSize: 13, fontWeight: 500,
                cursor: "pointer", transition: "all 0.2s", whiteSpace: "nowrap", minHeight: 36
              }}>
              {s}
            </button>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "var(--muted)" }} className="nav-status">
          <span style={{ width: 7, height: 7, background: "var(--green-light)", borderRadius: "50%", display: "inline-block", animation: "pulse 2s infinite" }}></span>
          AI Online
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
