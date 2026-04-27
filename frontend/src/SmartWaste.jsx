import { useState, useEffect } from "react";
import MapView from "./MapView";

const API_BASE = "http://localhost:5000/api/waste";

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

  /* ─── MOBILE RESPONSIVE ─────────────────────────────────────────────────────── */
  @media (max-width: 768px) {
    body { font-size: 14px; }
    
    /* Navbar - Stack on mobile */
    nav { padding: 0 12px !important; }
    nav > div { padding: 0 8px; height: 56px; }
    .logo-text { display: none !important; }
    .nav-desktop { display: none !important; }
    .nav-buttons { gap: 2px !important; flex: 1; }
    .nav-buttons button { padding: 5px 8px !important; font-size: 11px !important; }
    .nav-status { display: none !important; }
    .nav-toggle { display: inline-flex !important; }
    .nav-mobile-panel { display: flex !important; }
    
    /* Hero Section */
    section { padding: 40px 0 30px !important; }
    section > div { padding: 0 16px !important; max-width: 100% !important; }
    
    h1 { font-size: clamp(28px, 8vw, 40px) !important; letter-spacing: -1px !important; }
    p { font-size: 14px !important; line-height: 1.6 !important; }
    
    /* Hero Grid - Single column */
    .hero-grid { grid-template-columns: 1fr !important; gap: 30px !important; }
    
    /* Stats Grid - 2 columns */
    .stats-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 12px !important; }
    .stats-grid > div { padding: 16px 12px !important; font-size: 24px !important; }
    .stats-grid > div > div:last-child { font-size: 11px !important; }
    
    /* Buttons */
    button { padding: 12px 20px !important; font-size: 13px !important; min-height: 44px; }
    .button-group { flex-direction: column !important; gap: 10px !important; }
    
    /* Cards - Single column */
    .card-grid, .category-grid { 
      grid-template-columns: 1fr !important; 
      gap: 16px !important; 
    }
    
    /* Two-column layouts */
    .two-column { grid-template-columns: 1fr !important; gap: 24px !important; }
    
    /* Three-column grids */
    .three-column { grid-template-columns: 1fr !important; }
    
    /* Section titles */
    .section-header h2 { font-size: 24px !important; }
    .section-header p { font-size: 13px !important; }
    
    /* Spacing */
    .spacing-lg { margin-bottom: 20px !important; }
    .spacing-md { margin-bottom: 12px !important; }
    
    /* Modals and overlays */
    .modal { max-width: 95vw !important; }
    
    /* Badge adjustments */
    .badge { padding: 4px 12px !important; font-size: 11px !important; }
  }

  @media (max-width: 480px) {
    h1 { font-size: clamp(22px, 7vw, 32px) !important; }
    p { font-size: 13px !important; }
    
    section { padding: 30px 0 20px !important; }
    section > div { padding: 0 12px !important; }
    
    /* Very small buttons */
    button { padding: 10px 16px !important; font-size: 12px !important; }
    
    /* Single column for stats */
    .stats-grid { grid-template-columns: 1fr !important; }
    
    /* Smaller fonts */
    .nav-buttons button { font-size: 10px !important; padding: 4px 6px !important; }
    
    .modal { max-width: 98vw !important; }
  }

  /* Touch-friendly adjustments */
  @media (hover: none) {
    button { 
      padding: 12px 18px !important;
      min-height: 48px !important;
      min-width: 48px !important;
    }
    button:active { opacity: 0.9; }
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
    id: "recyclable",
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
    id: "hazardous",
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
  { name: "Plastic Bottle", cat: "recyclable", emoji: "🥤", sub: "PET Plastic", conf: 99 },
  { name: "AA Battery", cat: "hazardous", emoji: "🔋", sub: "E-Waste", conf: 95 },
  { name: "Coffee Cup", cat: "general", emoji: "☕", sub: "Non-recyclable", conf: 89 },
  { name: "Cardboard Box", cat: "recyclable", emoji: "📦", sub: "Paper/Cardboard", conf: 98 },
  { name: "Paint Can", cat: "hazardous", emoji: "🎨", sub: "Household Hazard", conf: 97 },
  { name: "Apple Core", cat: "organic", emoji: "🍎", sub: "Food Waste", conf: 99 },
  { name: "Glass Jar", cat: "recyclable", emoji: "🫙", sub: "Glass", conf: 96 },
  { name: "Plastic Bag", cat: "general", emoji: "🛍️", sub: "Soft Plastic", conf: 91 },
];

const HISTORY = [
  { item: "Pizza Box", emoji: "🍕", cat: "organic", sub: "Food-contaminated", conf: 91, time: "2m ago" },
  { item: "Newspaper", emoji: "📰", cat: "recyclable", sub: "Paper", conf: 99, time: "5m ago" },
  { item: "Medicine Bottle", emoji: "💊", cat: "hazardous", sub: "Pharmaceutical", conf: 88, time: "12m ago" },
  { item: "Shampoo Bottle", emoji: "🧴", cat: "recyclable", sub: "HDPE Plastic", conf: 96, time: "18m ago" },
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
const getTimeAgo = (dateStr) => {
  const diff = Math.floor((Date.now() - new Date(dateStr).getTime()) / 1000);
  if (diff < 60) return `${diff}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
};

const catStyle = (id) => {
  const map = {
    organic:    { color: "#16a34a", pale: "#dcfce7", label: "Organic" },
    recyclable: { color: "#0284c7", pale: "#e0f2fe", label: "Recyclable" },
    recycl:     { color: "#0284c7", pale: "#e0f2fe", label: "Recyclable" },
    hazardous:  { color: "#ea580c", pale: "#fff7ed", label: "Hazardous" },
    hazard:     { color: "#ea580c", pale: "#fff7ed", label: "Hazardous" },
    general:    { color: "#7c3aed", pale: "#f3e8ff", label: "General" },
  };
  return map[id] || map.general;
};

// Map frontend category names to DB enum values
const toDbCategory = (cat) => {
  const map = { recyclable: "recycl", hazardous: "hazard" };
  return map[cat] || cat;
};

// ─── COMPONENTS ───────────────────────────────────────────────────────────────

function Navbar({ active, setActive }) {
  const sections = ["Home", "Scanner", "Bins", "Map", "Analytics", "Tips", "History"];
  const [mobileOpen, setMobileOpen] = useState(false);
  
  return (
    <nav style={{
      position: "sticky", top: 0, zIndex: 100,
      background: "rgba(240,247,240,0.88)", backdropFilter: "blur(20px)",
      borderBottom: "1px solid var(--border)",
      padding: "0 32px",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64, gap: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: "'Outfit'", fontWeight: 800, fontSize: 20, letterSpacing: -0.5 }}>
          <div style={{ width: 36, height: 36, background: "var(--green)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>♻</div>
          <span style={{ display: 'none' }} className="logo-text">Eco<span style={{ color: "var(--green)" }}>Sort</span></span>
        </div>
        <div style={{ display: "flex", gap: 4, overflowX: "auto", WebkitOverflowScrolling: "touch" }} className="nav-buttons nav-desktop">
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
        <button
          type="button"
          className="nav-toggle"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation"
          style={{
            display: "none",
            alignItems: "center",
            justifyContent: "center",
            width: 44,
            height: 44,
            borderRadius: 12,
            border: "1px solid var(--border)",
            background: "var(--surface)",
            color: "var(--text)",
            fontSize: 18,
            cursor: "pointer",
            boxShadow: "var(--shadow)",
          }}
        >
          {mobileOpen ? "✕" : "☰"}
        </button>
      </div>
      {mobileOpen && (
        <div className="nav-mobile-panel" style={{ display: "none", padding: "0 8px 12px", maxWidth: 1200, margin: "0 auto", flexDirection: "column", gap: 6 }}>
          {sections.map((s) => (
            <button
              key={s}
              onClick={() => {
                setActive(s);
                setMobileOpen(false);
              }}
              style={{
                width: "100%",
                background: active === s ? "var(--green)" : "var(--surface)",
                color: active === s ? "white" : "var(--text2)",
                border: "1px solid var(--border)",
                borderRadius: 10,
                padding: "12px 14px",
                fontFamily: "'Outfit'",
                fontSize: 14,
                fontWeight: 600,
                cursor: "pointer",
                textAlign: "left",
                boxShadow: "var(--shadow)",
              }}
            >
              {s}
            </button>
          ))}
        </div>
      )}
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

       <div className="hero-grid" style={{ 
  display: "grid", 
  gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
  gap: 80, 
  alignItems: "center" 
}}>
          <div style={{ animation: "fadeUp 0.7s ease" }}>
            <h1 style={{ fontFamily: "'Outfit'", fontSize: "clamp(44px,5vw,72px)", fontWeight: 900, lineHeight: 1.0, letterSpacing: -3, marginBottom: 24 }}>
              Smarter<br /><span style={{ color: "var(--green)", position: "relative" }}>Waste</span><br />Sorting.
            </h1>
            <p style={{ fontSize: 16, color: "var(--text2)", lineHeight: 1.8, marginBottom: 40, maxWidth: 460 }}>
              Identify any waste item instantly with our AI scanner. Get the right bin every time — reducing contamination, maximizing recycling, and building a cleaner planet.
            </p>
            <div className="button-group" style={{ display: "flex", gap: 14 }}>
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
                { emoji: "🫙", name: "Glass Jar", cat: "recyclable", sub: "Glass", conf: 99 },
                { emoji: "🔋", name: "AA Battery", cat: "hazardous", sub: "E-Waste", conf: 95 },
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
        <div className="stats-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 20, marginTop: 64 }}>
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
  const [mode, setMode] = useState("samples"); // "samples" or "upload"
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState(null);
  const [selected, setSelected] = useState(null);
  const [saveStatus, setSaveStatus] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [error, setError] = useState(null);
  const [dragOver, setDragOver] = useState(false);

  // ─── Quick Scan (samples) ────────────────────────────
  const handleScan = (item) => {
    setSelected(item);
    setResult(null);
    setSaveStatus(null);
    setError(null);
    setScanning(true);
    setTimeout(async () => {
      setScanning(false);
      setResult({ name: item.name, emoji: item.emoji, cat: item.cat, sub: item.sub, conf: item.conf, disposal: null });
      try {
        await fetch(API_BASE, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ itemName: item.name, emoji: item.emoji, category: toDbCategory(item.cat), subType: item.sub, confidence: item.conf }),
        });
        setSaveStatus("saved");
      } catch {
        setSaveStatus("offline");
      }
    }, 2000);
  };

  // ─── Image Upload ────────────────────────────────────
  const handleFileSelect = (file) => {
    if (!file) return;
    const allowed = ["image/jpeg", "image/png", "image/webp", "image/gif"];
    if (!allowed.includes(file.type)) {
      setError("Please upload a JPEG, PNG, WebP, or GIF image.");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError("Image must be under 10MB.");
      return;
    }
    setError(null);
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
    setResult(null);
    setSaveStatus(null);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    handleFileSelect(file);
  };

  // ─── Image Compression Helper ───────────────────────
  const _compressImage = (file) => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target.result;
        img.onload = () => {
          const canvas = document.createElement("canvas");
          const MAX_WIDTH = 300;
          let width = img.width;
          let height = img.height;

          if (width > MAX_WIDTH) {
            height *= MAX_WIDTH / width;
            width = MAX_WIDTH;
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, width, height);
          
          // Get base64 string without prefix
          const base64 = canvas.toDataURL("image/jpeg", 0.7);
          resolve(base64.split(",")[1]);
        };
      };
    });
  };

  const [analysisStep, setAnalysisStep] = useState("");

  const handleAIScan = async () => {
    if (!imageFile || scanning) return;

    setScanning(true);
    setResult(null);
    setError(null);
    setSaveStatus(null);

    try {
      // Immersive Simulation Steps
      const steps = [
        "📸 Analyzing visual patterns...",
        "🔍 Detecting material composition...",
        "🧪 Running heuristic inference...",
        "🧠 Finalizing classification..."
      ];
      
      for (const step of steps) {
        setAnalysisStep(step);
        await new Promise(r => setTimeout(r, 400)); // Faster for better UX
      }

      // NO Compression, NO Base64 needed anymore
      // Send ONLY the imageName
      const res = await fetch("http://localhost:5000/api/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageName: imageFile.name }),
      });

      const json = await res.json();
      if (!json.success) throw new Error(json.message);

      setResult({
        name: json.data.itemName,
        emoji: json.data.emoji,
        cat: json.data.category,
        sub: `AI Assessment (${json.confidence}% Confidence)`,
        conf: json.confidence,
        disposal: json.reason,
        aiModel: json.aiModel || "SmartWaste Advanced AI v2",
        matchedPatterns: json.matchedPatterns || [],
        processedAt: json.data.processedAt || new Date().toISOString()
      });
      setSaveStatus("saved");
    } catch (err) {
      console.error("Frontend Scan Error:", err);
      setError(err.message || "Failed to connect to AI engine");
    } finally {
      setScanning(false);
      setAnalysisStep("");
    }
  };

  const reset = () => {
    setResult(null);
    setSelected(null);
    setScanning(false);
    setSaveStatus(null);
    setImageFile(null);
    setImagePreview(null);
    setError(null);
  };

  const c = result ? catStyle(result.cat) : null;

  return (
    <section style={{ padding: "60px 0", background: "var(--surface2)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px" }}>
        <SectionHeader label="AI Scanner" title="Identify Any Waste Item" sub="Upload a photo for real-time AI classification, or choose a sample item for a quick demo." />

        {/* Mode Toggle */}
        <div style={{ display: "flex", gap: 4, marginTop: 28, background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 10, padding: 4, width: "fit-content" }}>
          {[
            { key: "samples", label: "⚡ Quick Samples" },
            { key: "upload", label: "📷 Upload Image" },
          ].map((m) => (
            <button key={m.key} onClick={() => { setMode(m.key); reset(); }}
              style={{
                background: mode === m.key ? "var(--green)" : "transparent",
                color: mode === m.key ? "white" : "var(--muted)",
                border: "none", borderRadius: 8, padding: "8px 18px",
                fontFamily: "'Outfit'", fontSize: 13, fontWeight: 600,
                cursor: "pointer", transition: "all 0.2s"
              }}>{m.label}</button>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, marginTop: 28 }}>
          {/* ─── LEFT PANEL ─────────────────────────────── */}
          <div>
            {mode === "samples" && (
              <>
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
              </>
            )}

            {mode === "upload" && (
              <>
                <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text2)", marginBottom: 16 }}>Upload Waste Image</div>
                {/* Drop Zone */}
                <div
                  onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                  onDragLeave={() => setDragOver(false)}
                  onDrop={handleDrop}
                  onClick={() => document.getElementById("waste-image-input").click()}
                  style={{
                    background: dragOver ? "var(--green-pale)" : "var(--surface)",
                    border: `2px dashed ${dragOver ? "var(--green)" : "var(--border)"}`,
                    borderRadius: 16, padding: "40px 24px",
                    textAlign: "center", cursor: "pointer",
                    transition: "all 0.3s", minHeight: 200,
                    display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center"
                  }}
                >
                  <input
                    id="waste-image-input"
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    style={{ display: "none" }}
                    onChange={(e) => handleFileSelect(e.target.files[0])}
                  />
                  {!imagePreview ? (
                    <>
                      <div style={{ fontSize: 52, marginBottom: 16 }}>{dragOver ? "📥" : "🖼️"}</div>
                      <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 6, color: "var(--text)" }}>
                        {dragOver ? "Drop it here!" : "Drag & drop an image"}
                      </div>
                      <div style={{ fontSize: 13, color: "var(--muted)", marginBottom: 16 }}>or click to browse files</div>
                      <div style={{ fontSize: 11, color: "var(--muted)", background: "var(--bg)", padding: "4px 12px", borderRadius: 6 }}>
                        JPEG, PNG, WebP, GIF — max 10MB
                      </div>
                    </>
                  ) : (
                    <div style={{ width: "100%" }} onClick={(e) => e.stopPropagation()}>
                      <img
                        src={imagePreview}
                        alt="Preview"
                        style={{ maxWidth: "100%", maxHeight: 220, borderRadius: 12, objectFit: "contain", marginBottom: 16, border: "1px solid var(--border)" }}
                      />
                      <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
                        <button onClick={(e) => { e.stopPropagation(); handleAIScan(); }} disabled={scanning}
                          style={{
                            background: "var(--green)", color: "white", border: "none",
                            padding: "12px 28px", borderRadius: 10,
                            fontFamily: "'Outfit'", fontSize: 14, fontWeight: 700,
                            cursor: scanning ? "not-allowed" : "pointer",
                            opacity: scanning ? 0.7 : 1,
                            boxShadow: "0 6px 20px rgba(22,163,74,0.3)",
                            transition: "all 0.2s"
                          }}>
                          {scanning ? "🔄 Analyzing..." : "🧠 Classify with AI"}
                        </button>
                        <button onClick={(e) => { e.stopPropagation(); reset(); }}
                          style={{
                            background: "var(--bg)", color: "var(--text2)",
                            border: "1px solid var(--border)", padding: "12px 20px",
                            borderRadius: 10, fontFamily: "'Outfit'", fontSize: 14,
                            fontWeight: 600, cursor: "pointer"
                          }}>
                          ✕ Clear
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {error && (
                  <div style={{ marginTop: 16, padding: "12px 16px", background: "#fff7ed", border: "1px solid #fed7aa", borderRadius: 10, fontSize: 13, color: "#ea580c", fontWeight: 500 }}>
                    ⚠️ {error}
                  </div>
                )}
              </>
            )}
          </div>

          {/* ─── RIGHT PANEL (Result Viewport) ──────────── */}
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 20, padding: 28, flex: 1, boxShadow: "var(--shadow)" }}>
              {/* Empty state */}
              {!selected && !scanning && !result && !imagePreview && (
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: 240, textAlign: "center" }}>
                  <div style={{ fontSize: 56, marginBottom: 16, animation: "float 3s ease-in-out infinite" }}>
                    {mode === "upload" ? "🧠" : "📷"}
                  </div>
                  <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 8 }}>
                    {mode === "upload" ? "Upload an image to scan" : "Select an item to scan"}
                  </div>
                  <div style={{ fontSize: 13, color: "var(--muted)" }}>
                    {mode === "upload" ? "Our AI will identify the waste type instantly" : "Choose from the samples on the left"}
                  </div>
                </div>
              )}

              {/* Scanning animation */}
              {scanning && (
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: 280 }}>
                  <div style={{ position: "relative", width: 140, height: 140, marginBottom: 24 }}>
                    {mode === "upload" && imagePreview ? (
                      <img src={imagePreview} alt="Scanning" style={{ width: 140, height: 140, objectFit: "cover", borderRadius: 14 }} />
                    ) : (
                      <div style={{ fontSize: 80, textAlign: "center", lineHeight: "140px" }}>{selected?.emoji || "📷"}</div>
                    )}
                    <div style={{ position: "absolute", inset: 0, border: "2.5px solid var(--green)", borderRadius: 14 }}></div>
                    <div style={{ position: "absolute", left: 0, right: 0, height: 3, background: "linear-gradient(90deg, transparent, var(--green), transparent)", animation: "scanner 1.5s linear infinite", borderRadius: 2 }}></div>
                  </div>
                  <div style={{ fontWeight: 700, color: "var(--green)", marginBottom: 6, fontSize: 16 }}>
                    {analysisStep || "Analyzing..."}
                  </div>
                  <div style={{ fontSize: 12, color: "var(--muted)", fontFamily: "'JetBrains Mono'" }}>
                    Running Advanced AI Classification
                  </div>
                  <div style={{ display: "flex", gap: 4, marginTop: 14 }}>
                    {[0, 1, 2].map((i) => (
                      <div key={i} style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--green)", animation: `pulse 1.2s ease-in-out ${i * 0.2}s infinite` }}></div>
                    ))}
                  </div>
                </div>
              )}

              {/* Result */}
              {result && c && !scanning && (
                <div style={{ animation: "fadeUp 0.5s ease" }}>
                  {mode === "upload" && (
                    <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 12 }}>
                      <span style={{ background: "#dcfce7", color: "#16a34a", fontSize: 10, padding: "3px 10px", borderRadius: 6, fontWeight: 700, letterSpacing: "0.05em" }}>🧠 AI CLASSIFIED</span>
                    </div>
                  )}

                  <div style={{ display: "flex", alignItems: "center", gap: 20, padding: 20, background: c.pale, borderRadius: 14, marginBottom: 20, border: `1.5px solid ${c.color}30` }}>
                    {mode === "upload" && imagePreview ? (
                      <img src={imagePreview} alt="Scanned" style={{ width: 72, height: 72, borderRadius: 12, objectFit: "cover", border: `2px solid ${c.color}40` }} />
                    ) : (
                      <div style={{ fontSize: 60 }}>{result.emoji}</div>
                    )}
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

                  <div style={{ fontSize: 13, color: "var(--text2)", marginBottom: 16, lineHeight: 1.7 }}>
                    <strong>🤖 AI Analysis:</strong>{" "}
                    {result.disposal ? (
                      result.disposal
                    ) : (
                      <>
                        Place this item in the <strong style={{ color: c.color }}>{c.label}</strong> bin.
                        {result.cat === "organic" && " This will be composted into nutrient-rich soil."}
                        {(result.cat === "recyclable" || result.cat === "recycl") && " Make sure it is clean and dry before disposal."}
                        {(result.cat === "hazardous" || result.cat === "hazard") && " Take to a designated hazardous waste drop-off point."}
                        {result.cat === "general" && " This will go to landfill — consider alternatives next time."}
                      </>
                    )}
                  </div>

                  {result.matchedPatterns && result.matchedPatterns.length > 0 && (
                    <div style={{ marginBottom: 16, padding: "12px 14px", background: "rgba(22,163,74,0.05)", border: "1px solid rgba(22,163,74,0.2)", borderRadius: 10 }}>
                      <div style={{ fontSize: 11, fontWeight: 700, color: "var(--green)", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.05em" }}>📍 Detected Patterns</div>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                        {result.matchedPatterns.map((pattern, i) => (
                          <span key={i} style={{ background: "var(--green-pale)", color: "var(--green)", padding: "4px 10px", borderRadius: 6, fontSize: 12, fontWeight: 600 }}>
                            {pattern}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 16, paddingBottom: 12, borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span>
                      <strong>🧠 Model:</strong> {result.aiModel || "SmartWaste Advanced AI v2"}
                    </span>
                    {result.processedAt && (
                      <span style={{ fontSize: 11 }}>
                        ⏱ {new Date(result.processedAt).toLocaleTimeString()}
                      </span>
                    )}
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <button onClick={reset} style={{ background: "var(--bg)", border: "1px solid var(--border)", borderRadius: 8, padding: "10px 20px", fontFamily: "'Outfit'", fontSize: 13, fontWeight: 600, cursor: "pointer", color: "var(--text2)" }}>
                      ↩ Scan Another
                    </button>
                    {saveStatus === "saved" && <span style={{ fontSize: 12, color: "var(--green)", fontWeight: 600 }}>✓ Saved to database</span>}
                    {saveStatus === "offline" && <span style={{ fontSize: 12, color: "var(--orange)", fontWeight: 600 }}>⚡ Backend offline — not saved</span>}
                  </div>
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
  const [history, setHistory] = useState(HISTORY);
  const [loading, setLoading] = useState(true);
  const [source, setSource] = useState("static");

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await fetch(API_BASE);
        const json = await res.json();
        if (json.success && json.data.length > 0) {
          const mapped = json.data.map((d) => {
            const ago = getTimeAgo(d.createdAt);
            return { item: d.itemName, emoji: d.emoji || "🗑️", cat: d.category, sub: d.subType, conf: d.confidence, time: ago };
          });
          setHistory(mapped);
          setSource("live");
        }
      } catch {
        // fallback to static HISTORY data
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  const filtered = filter === "all" ? history : history.filter(h => h.cat === filter);

  return (
    <section style={{ padding: "60px 0", background: "var(--surface2)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px" }}>
        <SectionHeader label="Scan History" title="Recent Classifications" sub="All waste items scanned and categorized by the AI system." />
        {!loading && (
          <div style={{ marginTop: 12, display: "inline-flex", alignItems: "center", gap: 6, background: source === "live" ? "#dcfce7" : "#f3e8ff", color: source === "live" ? "#16a34a" : "#7c3aed", padding: "4px 12px", borderRadius: 100, fontSize: 11, fontWeight: 600 }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: source === "live" ? "#16a34a" : "#7c3aed", display: "inline-block" }}></span>
            {source === "live" ? "Live from Database" : "Static Demo Data"}
          </div>
        )}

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
              }}>{f === "all" ? "All" : catStyle(f).label}</button>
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
      case "Map": return <MapView />;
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
