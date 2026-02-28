import { useState, useEffect, useRef } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@300;400;500&display=swap');

  * { margin: 0; padding: 0; box-sizing: border-box; }

  :root {
    --bg: #f0f7f0;
    --surface: #ffffff;
    --surface2: #e8f5e8;
    --border: #d4e8d4;
    --green: #16a34a;
    --green-light: #22c55e;
    --green-pale: #dcfce7;
    --blue: #0284c7;
    --blue-pale: #e0f2fe;
    --orange: #ea580c;
    --orange-pale: #fff7ed;
    --purple: #7c3aed;
    --purple-pale: #f3e8ff;
    --text: #0f1f0f;
    --text2: #3d5a3d;
    --muted: #6b8f6b;
    --shadow: 0 4px 24px rgba(22,163,74,0.08);
    --shadow-lg: 0 16px 48px rgba(22,163,74,0.12);
  }

  body { font-family: 'Outfit', sans-serif; background: var(--bg); color: var(--text); }

  /* Scrollbar */
  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: var(--bg); }
  ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 3px; }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(24px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes spin { to { transform: rotate(360deg); } }
  @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.5;transform:scale(.8)} }
  @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
  @keyframes scanner {
    0% { top: 0; }
    50% { top: calc(100% - 3px); }
    100% { top: 0; }
  }
  @keyframes fillBar {
    from { width: 0; }
  }
  @keyframes countUp {
    from { opacity: 0; transform: scale(0.8); }
    to { opacity: 1; transform: scale(1); }
  }
`;

// ─── DATA ─────────────────────────────────────────────────────────────────────
const CATEGORIES = [
  {
    id: "organic",
    name: "Organic",
    emoji: "🌿",
    color: "#16a34a",
    pale: "#dcfce7",
    border: "#bbf7d0",
    fill: 68,
    count: 4820,
    items: ["Food scraps", "Fruit peels", "Vegetable waste", "Coffee grounds", "Eggshells", "Yard clippings"],
    desc: "Biodegradable food and plant material composted into nutrient-rich soil.",
    tip: "Compost within 48 hours to prevent odors."
  },
  {
    id: "recycl",
    name: "Recyclable",
    emoji: "♻️",
    color: "#0284c7",
    pale: "#e0f2fe",
    border: "#bae6fd",
    fill: 45,
    count: 5103,
    items: ["Plastic bottles", "Cardboard", "Glass jars", "Aluminum cans", "Newspapers", "Metal tins"],
    desc: "Clean, dry materials that can be processed into new products.",
    tip: "Rinse containers before placing in recycling."
  },
  {
    id: "hazard",
    name: "Hazardous",
    emoji: "⚠️",
    color: "#ea580c",
    pale: "#fff7ed",
    border: "#fed7aa",
    fill: 22,
    count: 1204,
    items: ["Batteries", "Paint cans", "Chemicals", "E-waste", "Medications", "Fluorescent bulbs"],
    desc: "Materials requiring special handling to prevent environmental damage.",
    tip: "Never mix hazardous waste with regular trash."
  },
  {
    id: "general",
    name: "General",
    emoji: "🗑️",
    color: "#7c3aed",
    pale: "#f3e8ff",
    border: "#ddd6fe",
    fill: 81,
    count: 1720,
    items: ["Tissue paper", "Plastic bags", "Chip packets", "Broken ceramics", "Rubber items", "Foam cups"],
    desc: "Non-recyclable waste that goes to landfill. Minimize this bin.",
    tip: "Try to reduce general waste by choosing recyclable alternatives."
  }
];

const SCAN_ITEMS = [
  { name: "Banana Peel", cat: "organic", emoji: "🍌", sub: "Food Waste", conf: 97 },
  { name: "Plastic Bottle", cat: "recycl", emoji: "🥤", sub: "PET Plastic", conf: 99 },
  { name: "AA Battery", cat: "hazard", emoji: "🔋", sub: "E-Waste", conf: 95 },
  { name: "Coffee Cup", cat: "general", emoji: "☕", sub: "Non-recyclable", conf: 89 },
  { name: "Cardboard Box", cat: "recycl", emoji: "📦", sub: "Paper/Cardboard", conf: 98 },
  { name: "Paint Can", cat: "hazard", emoji: "🎨", sub: "Household Hazard", conf: 97 },
  { name: "Apple Core", cat: "organic", emoji: "🍎", sub: "Food Waste", conf: 99 },
  { name: "Glass Jar", cat: "recycl", emoji: "🫙", sub: "Glass", conf: 96 },
  { name: "Plastic Bag", cat: "general", emoji: "🛍️", sub: "Soft Plastic", conf: 91 },
];

const HISTORY = [
  { item: "Pizza Box", emoji: "🍕", cat: "organic", sub: "Food-contaminated", conf: 91, time: "2m ago" },
  { item: "Newspaper", emoji: "📰", cat: "recycl", sub: "Paper", conf: 99, time: "5m ago" },
  { item: "Medicine Bottle", emoji: "💊", cat: "hazard", sub: "Pharmaceutical", conf: 88, time: "12m ago" },
  { item: "Shampoo Bottle", emoji: "🧴", cat: "recycl", sub: "HDPE Plastic", conf: 96, time: "18m ago" },
  { item: "Tissue Paper", emoji: "🧻", cat: "general", sub: "Non-recyclable", conf: 94, time: "31m ago" },
  { item: "Eggshell", emoji: "🥚", cat: "organic", sub: "Food Waste", conf: 99, time: "45m ago" },
];

const TIPS = [
  { icon: "💡", title: "Rinse Before Recycling", desc: "Food residue contaminates entire batches. A quick rinse can save thousands of recyclables." },
  { icon: "🏷️", title: "Check the Number", desc: "Look for the resin code (1–7) on plastics. #1 and #2 are most widely accepted." },
  { icon: "🔋", title: "Battery Drop-offs", desc: "Most electronics stores accept used batteries for safe disposal. Never bin them." },
  { icon: "🌱", title: "Compost at Home", desc: "A small countertop bin can handle daily food scraps, reducing landfill waste by 30%." },
];

// ─── HELPERS ──────────────────────────────────────────────────────────────────
const catStyle = (id) => {
  const map = {
    organic: { color: "#16a34a", pale: "#dcfce7", label: "Organic" },
    recycl:  { color: "#0284c7", pale: "#e0f2fe", label: "Recyclable" },
    hazard:  { color: "#ea580c", pale: "#fff7ed", label: "Hazardous" },
    general: { color: "#7c3aed", pale: "#f3e8ff", label: "General" },
  };
  return map[id] || map.general;
};

// ─── COMPONENTS ───────────────────────────────────────────────────────────────

function Navbar({ active, setActive }) {
  const sections = ["Home", "Scanner", "Bins", "Analytics", "Tips", "History"];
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
          <span>Eco<span style={{ color: "var(--green)" }}>Sort</span></span>
        </div>
        <div style={{ display: "flex", gap: 4 }}>
          {sections.map(s => (
            <button key={s} onClick={() => setActive(s)}
              style={{
                background: active === s ? "var(--green)" : "transparent",
                color: active === s ? "white" : "var(--muted)",
                border: "none", borderRadius: 8, padding: "7px 14px",
                fontFamily: "'Outfit'", fontSize: 13, fontWeight: 500,
                cursor: "pointer", transition: "all 0.2s"
              }}>
              {s}
            </button>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "var(--muted)" }}>
          <span style={{ width: 7, height: 7, background: "var(--green-light)", borderRadius: "50%", display: "inline-block", animation: "pulse 2s infinite" }}></span>
          AI Online
        </div>
      </div>
    </nav>
  );
}

function HeroSection({ setActive }) {
  const stats = [
    { val: "12,847", label: "Items Today" },
    { val: "98.4%", label: "Accuracy" },
    { val: "2.3t", label: "Waste Diverted" },
    { val: "200+", label: "Categories" },
  ];
  return (
    <section style={{ padding: "80px 0 60px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px" }}>
        {/* Badge */}
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "var(--green-pale)", border: "1px solid var(--border)", borderRadius: 100, padding: "6px 16px", fontSize: 12, color: "var(--green)", fontWeight: 600, marginBottom: 28, letterSpacing: "0.08em", textTransform: "uppercase" }}>
          <span style={{ width: 6, height: 6, background: "var(--green-light)", borderRadius: "50%", animation: "pulse 2s infinite" }}></span>
          AI-Powered Classification
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
          <div style={{ animation: "fadeUp 0.7s ease" }}>
            <h1 style={{ fontFamily: "'Outfit'", fontSize: "clamp(44px,5vw,72px)", fontWeight: 900, lineHeight: 1.0, letterSpacing: -3, marginBottom: 24 }}>
              Smarter<br /><span style={{ color: "var(--green)", position: "relative" }}>Waste</span><br />Sorting.
            </h1>
            <p style={{ fontSize: 16, color: "var(--text2)", lineHeight: 1.8, marginBottom: 40, maxWidth: 460 }}>
              Identify any waste item instantly with our AI scanner. Get the right bin every time — reducing contamination, maximizing recycling, and building a cleaner planet.
            </p>
            <div style={{ display: "flex", gap: 14 }}>
              <button onClick={() => setActive("Scanner")} style={{ background: "var(--green)", color: "white", border: "none", padding: "14px 30px", borderRadius: 10, fontFamily: "'Outfit'", fontSize: 15, fontWeight: 600, cursor: "pointer", boxShadow: "0 8px 24px rgba(22,163,74,0.3)", transition: "all 0.2s" }}>
                🔍 Scan Now
              </button>
              <button onClick={() => setActive("Analytics")} style={{ background: "var(--surface)", color: "var(--text2)", border: "1px solid var(--border)", padding: "14px 30px", borderRadius: 10, fontFamily: "'Outfit'", fontSize: 15, fontWeight: 600, cursor: "pointer", transition: "all 0.2s" }}>
                View Analytics →
              </button>
            </div>
          </div>

          {/* Floating Visual */}
          <div style={{ animation: "fadeUp 0.9s ease", position: "relative" }}>
            <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 20, padding: 28, boxShadow: "var(--shadow-lg)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                <span style={{ fontWeight: 700, fontSize: 15 }}>Live Classification</span>
                <span style={{ background: "#dcfce7", color: "var(--green)", fontSize: 11, padding: "4px 10px", borderRadius: 6, fontWeight: 600 }}>● LIVE</span>
              </div>
              {[
                { emoji: "🍌", name: "Banana Peel", cat: "organic", sub: "Food Waste", conf: 97 },
                { emoji: "🫙", name: "Glass Jar", cat: "recycl", sub: "Glass", conf: 99 },
                { emoji: "🔋", name: "AA Battery", cat: "hazard", sub: "E-Waste", conf: 95 },
              ].map((item, i) => {
                const c = catStyle(item.cat);
                return (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 14px", borderRadius: 10, border: "1px solid var(--border)", marginBottom: 10, animation: `fadeUp 0.5s ease ${i*0.15}s both` }}>
                    <div style={{ width: 42, height: 42, borderRadius: 10, background: c.pale, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>{item.emoji}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: 14 }}>{item.name}</div>
                      <div style={{ fontSize: 12, color: "var(--muted)" }}>{item.sub}</div>
                    </div>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: c.color }}>{item.conf}%</div>
                      <div style={{ fontSize: 10, color: c.color, background: c.pale, padding: "2px 7px", borderRadius: 4, textAlign: "center", marginTop: 3 }}>{c.label}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Floating badge */}
            <div style={{ position: "absolute", top: -14, right: -14, background: "var(--green)", color: "white", borderRadius: 12, padding: "8px 14px", fontSize: 12, fontWeight: 700, boxShadow: "0 4px 12px rgba(22,163,74,0.4)", animation: "float 3s ease-in-out infinite" }}>
              ✓ 98.4% Accurate
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 20, marginTop: 64 }}>
          {stats.map((s, i) => (
            <div key={i} style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 14, padding: "24px", textAlign: "center", boxShadow: "var(--shadow)", animation: `fadeUp 0.6s ease ${0.1*i}s both` }}>
              <div style={{ fontFamily: "'Outfit'", fontSize: 36, fontWeight: 900, letterSpacing: -1, color: "var(--green)", marginBottom: 6 }}>{s.val}</div>
              <div style={{ fontSize: 13, color: "var(--muted)" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ScannerSection() {
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState(null);
  const [selected, setSelected] = useState(null);

  const handleScan = (item) => {
    setSelected(item);
    setResult(null);
    setScanning(true);
    setTimeout(() => {
      setScanning(false);
      setResult(item);
    }, 2000);
  };

  const reset = () => { setResult(null); setSelected(null); setScanning(false); };

  const c = result ? catStyle(result.cat) : null;

  return (
    <section style={{ padding: "60px 0", background: "var(--surface2)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px" }}>
        <SectionHeader label="AI Scanner" title="Identify Any Waste Item" sub="Choose a sample item or upload a photo — get instant classification with confidence score." />

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, marginTop: 40 }}>
          {/* Left: Item grid */}
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text2)", marginBottom: 16 }}>Quick Scan Samples</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10 }}>
              {SCAN_ITEMS.map((item, i) => {
                const isSelected = selected?.name === item.name;
                const c2 = catStyle(item.cat);
                return (
                  <button key={i} onClick={() => handleScan(item)} style={{
                    background: isSelected ? c2.pale : "var(--surface)",
                    border: `1.5px solid ${isSelected ? c2.color : "var(--border)"}`,
                    borderRadius: 12, padding: "16px 10px",
                    cursor: "pointer", transition: "all 0.2s",
                    textAlign: "center", fontFamily: "'Outfit'"
                  }}>
                    <div style={{ fontSize: 28, marginBottom: 6 }}>{item.emoji}</div>
                    <div style={{ fontSize: 12, fontWeight: 600, color: "var(--text)" }}>{item.name}</div>
                    <div style={{ fontSize: 10, color: "var(--muted)" }}>{item.sub}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Scan viewport */}
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 20, padding: 28, flex: 1, boxShadow: "var(--shadow)" }}>
              {!selected && !scanning && !result && (
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: 240, textAlign: "center" }}>
                  <div style={{ fontSize: 56, marginBottom: 16, animation: "float 3s ease-in-out infinite" }}>📷</div>
                  <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 8 }}>Select an item to scan</div>
                  <div style={{ fontSize: 13, color: "var(--muted)" }}>Choose from the samples on the left</div>
                </div>
              )}

              {scanning && (
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: 240 }}>
                  <div style={{ position: "relative", width: 100, height: 100, marginBottom: 24 }}>
                    <div style={{ fontSize: 60, textAlign: "center", lineHeight: "100px" }}>{selected.emoji}</div>
                    <div style={{ position: "absolute", inset: 0, border: "2px solid var(--green)", borderRadius: 12 }}></div>
                    <div style={{ position: "absolute", left: 0, right: 0, height: 3, background: "var(--green)", animation: "scanner 1.5s linear infinite", borderRadius: 2 }}></div>
                  </div>
                  <div style={{ fontWeight: 700, color: "var(--green)", marginBottom: 6 }}>Analyzing...</div>
                  <div style={{ fontSize: 12, color: "var(--muted)", fontFamily: "'JetBrains Mono'" }}>Running AI classification model</div>
                </div>
              )}

              {result && c && (
                <div style={{ animation: "fadeUp 0.5s ease" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 20, padding: 20, background: c.pale, borderRadius: 14, marginBottom: 20, border: `1.5px solid ${c.color}30` }}>
                    <div style={{ fontSize: 60 }}>{result.emoji}</div>
                    <div>
                      <div style={{ fontFamily: "'Outfit'", fontSize: 24, fontWeight: 800, color: c.color }}>{result.name}</div>
                      <div style={{ fontSize: 14, color: "var(--text2)", marginBottom: 4 }}>→ {c.label} Bin · {result.sub}</div>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div style={{ height: 6, width: 120, background: "var(--border)", borderRadius: 3, overflow: "hidden" }}>
                          <div style={{ height: "100%", width: `${result.conf}%`, background: c.color, borderRadius: 3, transition: "width 1s ease" }}></div>
                        </div>
                        <span style={{ fontSize: 13, fontWeight: 700, color: c.color }}>{result.conf}% confident</span>
                      </div>
                    </div>
                  </div>

                  <div style={{ fontSize: 13, color: "var(--text2)", marginBottom: 16 }}>
                    <strong>Disposal Instructions:</strong> Place this item in the <strong style={{ color: c.color }}>{c.label}</strong> bin.
                    {result.cat === "organic" && " This will be composted into nutrient-rich soil."}
                    {result.cat === "recycl" && " Make sure it is clean and dry before disposal."}
                    {result.cat === "hazard" && " Take to a designated hazardous waste drop-off point."}
                    {result.cat === "general" && " This will go to landfill — consider alternatives next time."}
                  </div>

                  <button onClick={reset} style={{ background: "var(--bg)", border: "1px solid var(--border)", borderRadius: 8, padding: "10px 20px", fontFamily: "'Outfit'", fontSize: 13, fontWeight: 600, cursor: "pointer", color: "var(--text2)" }}>
                    ↩ Scan Another
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function BinsSection() {
  const [expanded, setExpanded] = useState(null);

  return (
    <section style={{ padding: "60px 0" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px" }}>
        <SectionHeader label="Waste Categories" title="Four Bins. Zero Confusion." sub="Understand exactly what goes where — and why it matters." />

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 20, marginTop: 40 }}>
          {CATEGORIES.map((cat, i) => {
            const isExp = expanded === cat.id;
            return (
              <div key={cat.id} onClick={() => setExpanded(isExp ? null : cat.id)}
                style={{
                  background: "var(--surface)", border: `1.5px solid ${isExp ? cat.color : "var(--border)"}`,
                  borderRadius: 18, padding: "24px 20px",
                  cursor: "pointer", transition: "all 0.3s",
                  boxShadow: isExp ? `0 12px 40px ${cat.color}20` : "var(--shadow)",
                  transform: isExp ? "translateY(-4px)" : "none",
                  animation: `fadeUp 0.5s ease ${i*0.1}s both`
                }}>
                <div style={{ fontSize: 42, marginBottom: 16 }}>{cat.emoji}</div>
                <div style={{ fontFamily: "'Outfit'", fontSize: 20, fontWeight: 800, color: cat.color, marginBottom: 8 }}>{cat.name}</div>
                <div style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.6, marginBottom: 18 }}>{cat.desc}</div>

                {/* Fill bar */}
                <div style={{ marginBottom: 14 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "var(--muted)", marginBottom: 6 }}>
                    <span>BIN CAPACITY</span>
                    <span style={{ fontWeight: 700, color: cat.fill > 70 ? cat.color : "var(--muted)" }}>{cat.fill}%</span>
                  </div>
                  <div style={{ height: 6, background: "var(--bg)", borderRadius: 3, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${cat.fill}%`, background: cat.color, borderRadius: 3, transition: "width 1.5s ease" }}></div>
                  </div>
                </div>

                <div style={{ fontSize: 12, color: cat.color, fontWeight: 600 }}>{cat.count.toLocaleString()} items classified</div>

                {isExp && (
                  <div style={{ marginTop: 18, paddingTop: 18, borderTop: `1px solid ${cat.border}`, animation: "fadeUp 0.3s ease" }}>
                    <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 10, color: "var(--text2)" }}>COMMON ITEMS</div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                      {cat.items.map(item => (
                        <span key={item} style={{ background: cat.pale, color: cat.color, padding: "3px 10px", borderRadius: 100, fontSize: 11, fontWeight: 500 }}>{item}</span>
                      ))}
                    </div>
                    <div style={{ marginTop: 14, fontSize: 12, color: "var(--text2)", background: cat.pale, padding: "10px 12px", borderRadius: 8 }}>
                      💡 {cat.tip}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function AnalyticsSection() {
  const total = CATEGORIES.reduce((a, c) => a + c.count, 0);
  const weekData = [62, 78, 54, 89, 73, 95, 82];
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  return (
    <section style={{ padding: "60px 0", background: "var(--surface2)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px" }}>
        <SectionHeader label="Analytics" title="Waste Insights & Trends" sub="Track classification patterns, bin usage, and environmental impact at a glance." />

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28, marginTop: 40 }}>
          {/* Pie / Distribution */}
          <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 18, padding: 28, boxShadow: "var(--shadow)" }}>
            <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 24 }}>Waste Distribution</div>
            {CATEGORIES.map(cat => {
              const pct = Math.round((cat.count / total) * 100);
              return (
                <div key={cat.id} style={{ marginBottom: 16 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 6, fontWeight: 500 }}>
                    <span>{cat.emoji} {cat.name}</span>
                    <span style={{ color: cat.color, fontFamily: "'JetBrains Mono'" }}>{pct}% · {cat.count.toLocaleString()}</span>
                  </div>
                  <div style={{ height: 8, background: "var(--bg)", borderRadius: 4, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${pct}%`, background: cat.color, borderRadius: 4, transition: "width 1.5s ease" }}></div>
                  </div>
                </div>
              );
            })}
            <div style={{ marginTop: 20, paddingTop: 16, borderTop: "1px solid var(--border)", display: "flex", justifyContent: "space-between", fontSize: 13 }}>
              <span style={{ color: "var(--muted)" }}>Total Classified</span>
              <span style={{ fontWeight: 800, fontFamily: "'Outfit'" }}>{total.toLocaleString()}</span>
            </div>
          </div>

          {/* Weekly Chart */}
          <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 18, padding: 28, boxShadow: "var(--shadow)" }}>
            <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 24 }}>Weekly Scans</div>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 12, height: 160 }}>
              {weekData.map((val, i) => (
                <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                  <div style={{ fontSize: 11, fontFamily: "'JetBrains Mono'", color: "var(--muted)" }}>{val}</div>
                  <div style={{ width: "100%", height: `${val}%`, background: i === 6 ? "var(--green)" : "var(--green-pale)", borderRadius: "6px 6px 0 0", transition: "all 0.5s ease", border: i === 6 ? "none" : "1px solid var(--border)" }}></div>
                  <div style={{ fontSize: 11, color: "var(--muted)" }}>{days[i]}</div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 20, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {[
                { label: "Avg Daily Scans", val: "1,835", trend: "+12%" },
                { label: "Peak Hour", val: "12 PM", trend: "Lunch" },
              ].map((m, i) => (
                <div key={i} style={{ background: "var(--bg)", borderRadius: 10, padding: "12px 14px" }}>
                  <div style={{ fontSize: 11, color: "var(--muted)", marginBottom: 4 }}>{m.label}</div>
                  <div style={{ fontSize: 20, fontWeight: 800, fontFamily: "'Outfit'" }}>{m.val}</div>
                  <div style={{ fontSize: 11, color: "var(--green)", fontWeight: 600 }}>{m.trend}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Impact cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20, marginTop: 28 }}>
          {[
            { icon: "🌳", val: "428", unit: "trees", label: "Equivalent CO₂ Saved", color: "#16a34a", pale: "#dcfce7" },
            { icon: "💧", val: "2.1M", unit: "liters", label: "Water Saved via Recycling", color: "#0284c7", pale: "#e0f2fe" },
            { icon: "⚡", val: "18,400", unit: "kWh", label: "Energy Recovered This Month", color: "#ea580c", pale: "#fff7ed" },
          ].map((m, i) => (
            <div key={i} style={{ background: m.pale, border: `1px solid ${m.color}30`, borderRadius: 16, padding: "24px", animation: `fadeUp 0.5s ease ${i*0.1}s both` }}>
              <div style={{ fontSize: 36, marginBottom: 12 }}>{m.icon}</div>
              <div style={{ fontFamily: "'Outfit'", fontSize: 32, fontWeight: 900, color: m.color, letterSpacing: -1 }}>{m.val} <span style={{ fontSize: 16, fontWeight: 500, color: "var(--text2)" }}>{m.unit}</span></div>
              <div style={{ fontSize: 13, color: "var(--text2)", marginTop: 4 }}>{m.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TipsSection() {
  return (
    <section style={{ padding: "60px 0" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px" }}>
        <SectionHeader label="Tips & Guides" title="Waste Better." sub="Simple habits that significantly reduce contamination and increase recycling rates." />

        <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 20, marginTop: 40 }}>
          {TIPS.map((tip, i) => (
            <div key={i} style={{
              background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 16, padding: "28px",
              display: "flex", gap: 20, alignItems: "flex-start",
              boxShadow: "var(--shadow)", animation: `fadeUp 0.5s ease ${i*0.1}s both`,
              transition: "all 0.2s"
            }}>
              <div style={{ width: 52, height: 52, background: "var(--green-pale)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, flexShrink: 0 }}>{tip.icon}</div>
              <div>
                <div style={{ fontFamily: "'Outfit'", fontWeight: 700, fontSize: 17, marginBottom: 8 }}>{tip.title}</div>
                <div style={{ fontSize: 14, color: "var(--text2)", lineHeight: 1.7 }}>{tip.desc}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Do/Don't */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28, marginTop: 28 }}>
          {[
            {
              title: "✅ DO Recycle These", color: "#16a34a", pale: "#dcfce7",
              items: ["Cardboard boxes (flattened)", "Plastic bottles #1 & #2", "Glass bottles & jars", "Aluminum & steel cans", "Office paper, magazines", "Milk & juice cartons"]
            },
            {
              title: "❌ DON'T Recycle These", color: "#dc2626", pale: "#fee2e2",
              items: ["Pizza boxes (greasy)", "Styrofoam / foam cups", "Plastic bags (take to stores)", "Shredded paper (loose)", "Ceramics & pyrex glass", "Disposable coffee cups"]
            }
          ].map((list, i) => (
            <div key={i} style={{ background: list.pale, border: `1px solid ${list.color}25`, borderRadius: 16, padding: 24 }}>
              <div style={{ fontFamily: "'Outfit'", fontWeight: 700, fontSize: 16, color: list.color, marginBottom: 16 }}>{list.title}</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {list.items.map(item => (
                  <div key={item} style={{ fontSize: 13, color: "var(--text2)", display: "flex", gap: 8, alignItems: "center" }}>
                    <span style={{ color: list.color, fontWeight: 700 }}>→</span> {item}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HistorySection() {
  const [filter, setFilter] = useState("all");

  const filtered = filter === "all" ? HISTORY : HISTORY.filter(h => h.cat === filter);

  return (
    <section style={{ padding: "60px 0", background: "var(--surface2)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px" }}>
        <SectionHeader label="Scan History" title="Recent Classifications" sub="All waste items scanned and categorized by the AI system." />

        {/* Filter tabs */}
        <div style={{ display: "flex", gap: 8, marginTop: 32, marginBottom: 24 }}>
          {["all", "organic", "recycl", "hazard", "general"].map(f => {
            const isActive = filter === f;
            const c2 = f !== "all" ? catStyle(f) : null;
            return (
              <button key={f} onClick={() => setFilter(f)} style={{
                background: isActive ? (c2 ? c2.color : "var(--green)") : "var(--surface)",
                color: isActive ? "white" : "var(--muted)",
                border: "1px solid var(--border)", borderRadius: 8,
                padding: "7px 16px", fontFamily: "'Outfit'", fontSize: 13, fontWeight: 500,
                cursor: "pointer", transition: "all 0.2s", textTransform: "capitalize"
              }}>{f === "all" ? "All" : f === "recycl" ? "Recyclable" : f.charAt(0).toUpperCase() + f.slice(1)}</button>
            );
          })}
        </div>

        <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 18, overflow: "hidden", boxShadow: "var(--shadow)" }}>
          {/* Table header */}
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1.5fr 1.5fr 1fr 80px", gap: 16, padding: "14px 24px", background: "var(--bg)", fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--muted)", borderBottom: "1px solid var(--border)" }}>
            <div>Item</div>
            <div>Category</div>
            <div>Sub-Type</div>
            <div>Confidence</div>
            <div>Time</div>
          </div>

          {filtered.map((row, i) => {
            const c2 = catStyle(row.cat);
            return (
              <div key={i} style={{
                display: "grid", gridTemplateColumns: "2fr 1.5fr 1.5fr 1fr 80px",
                gap: 16, padding: "16px 24px", borderBottom: i < filtered.length - 1 ? "1px solid var(--border)" : "none",
                alignItems: "center", fontSize: 14, transition: "background 0.2s",
                animation: `fadeUp 0.4s ease ${i*0.06}s both`
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, fontWeight: 600 }}>
                  <span style={{ fontSize: 22 }}>{row.emoji}</span> {row.item}
                </div>
                <div>
                  <span style={{ background: c2.pale, color: c2.color, padding: "4px 12px", borderRadius: 100, fontSize: 12, fontWeight: 600 }}>
                    {c2.label}
                  </span>
                </div>
                <div style={{ color: "var(--text2)", fontSize: 13 }}>{row.sub}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ flex: 1, height: 5, background: "var(--bg)", borderRadius: 3, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${row.conf}%`, background: c2.color, borderRadius: 3 }}></div>
                  </div>
                  <span style={{ fontSize: 12, fontFamily: "'JetBrains Mono'", color: c2.color, fontWeight: 600 }}>{row.conf}%</span>
                </div>
                <div style={{ fontSize: 12, color: "var(--muted)" }}>{row.time}</div>
              </div>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: 60, color: "var(--muted)" }}>No records found for this filter.</div>
        )}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{ background: "#0f1f0f", color: "#6b8f6b", padding: "40px 32px", marginTop: 0 }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: "'Outfit'", fontWeight: 800, fontSize: 18, color: "white" }}>
          <div style={{ width: 32, height: 32, background: "#16a34a", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>♻</div>
          Eco<span style={{ color: "#22c55e" }}>Sort</span>
        </div>
        <div style={{ fontSize: 13 }}>© 2026 EcoSort. Built for a cleaner planet 🌿</div>
        <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12 }}>
          <span style={{ width: 6, height: 6, background: "#22c55e", borderRadius: "50%", display: "inline-block", animation: "pulse 2s infinite" }}></span>
          AI Model v2.4.1 — Online
        </div>
      </div>
    </footer>
  );
}

function SectionHeader({ label, title, sub }) {
  return (
    <div style={{ maxWidth: 600 }}>
      <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--green)", marginBottom: 10 }}>— {label}</div>
      <h2 style={{ fontFamily: "'Outfit'", fontSize: "clamp(28px,3vw,42px)", fontWeight: 900, letterSpacing: -1.5, marginBottom: sub ? 12 : 0, color: "var(--text)" }}>{title}</h2>
      {sub && <p style={{ fontSize: 15, color: "var(--text2)", lineHeight: 1.7 }}>{sub}</p>}
    </div>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [active, setActive] = useState("Home");

  const renderSection = () => {
    switch (active) {
      case "Home": return <><HeroSection setActive={setActive} /><BinsSection /></>;
      case "Scanner": return <ScannerSection />;
      case "Bins": return <BinsSection />;
      case "Analytics": return <AnalyticsSection />;
      case "Tips": return <TipsSection />;
      case "History": return <HistorySection />;
      default: return <HeroSection setActive={setActive} />;
    }
  };

  return (
    <>
      <style>{styles}</style>
      <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        <Navbar active={active} setActive={setActive} />
        <main style={{ flex: 1 }}>
          {renderSection()}
        </main>
        <Footer />
      </div>
    </>
  );
}
