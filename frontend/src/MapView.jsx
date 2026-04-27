import { useState, useEffect, useRef } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const API_URL = "http://localhost:5000/api/bins";

// ─── Custom marker icons ──────────────────────────────────────
const createIcon = (emoji, color) => {
  return L.divIcon({
    html: `<div style="
      width:38px;height:38px;border-radius:10px;
      background:${color};display:flex;align-items:center;justify-content:center;
      font-size:18px;box-shadow:0 3px 12px ${color}60;
      border:2.5px solid white;
    ">${emoji}</div>`,
    className: "",
    iconSize: [38, 38],
    iconAnchor: [19, 38],
    popupAnchor: [0, -40],
  });
};

const userIcon = L.divIcon({
  html: `<div style="
    width:18px;height:18px;border-radius:50%;
    background:#3b82f6;border:3px solid white;
    box-shadow:0 0 0 6px rgba(59,130,246,0.25), 0 2px 8px rgba(0,0,0,0.2);
  "></div>`,
  className: "",
  iconSize: [18, 18],
  iconAnchor: [9, 9],
});

const WASTE_STYLES = {
  organic: { emoji: "🌿", color: "#16a34a", label: "Organic" },
  recyclable: { emoji: "♻️", color: "#0284c7", label: "Recyclable" },
  recycl: { emoji: "♻️", color: "#0284c7", label: "Recyclable" },
  hazardous:  { emoji: "⚠️", color: "#ea580c", label: "Hazardous" },
  hazard:  { emoji: "⚠️", color: "#ea580c", label: "Hazardous" },
  general: { emoji: "🗑️", color: "#7c3aed", label: "General" },
  mixed:   { emoji: "🔄", color: "#6366f1", label: "Mixed" },
};

// ─── Fly to user location ─────────────────────────────────────
function FlyToLocation({ position }) {
  const map = useMap();
  useEffect(() => {
    if (position) {
      map.flyTo(position, 15, { duration: 1.5 });
    }
  }, [position, map]);
  return null;
}

// ─── Main MapView Component ───────────────────────────────────
export default function MapView() {
  const [bins, setBins] = useState([]);
  const [userPos, setUserPos] = useState(null);
  const [locError, setLocError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [seeding, setSeeding] = useState(false);
  const mapRef = useRef(null);

  const defaultCenter = [28.6139, 77.2090]; // New Delhi fallback

  // Fetch bins from backend
  useEffect(() => {
    const fetchBins = async () => {
      try {
        const res = await fetch(API_URL);
        const json = await res.json();
        if (json.success) {
          setBins(json.data);
        }
      } catch {
        // Use fallback empty array
      } finally {
        setLoading(false);
      }
    };
    fetchBins();
  }, []);

  // Get user location
  useEffect(() => {
    if (!navigator.geolocation) {
      setLocError("Geolocation is not supported by your browser.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => setUserPos([pos.coords.latitude, pos.coords.longitude]),
      (err) => {
        switch (err.code) {
          case 1: setLocError("Location permission denied."); break;
          case 2: setLocError("Location unavailable."); break;
          case 3: setLocError("Location request timed out."); break;
          default: setLocError("Could not get your location.");
        }
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }, []);

  // Seed bins
  const handleSeed = async () => {
    setSeeding(true);
    try {
      const res = await fetch(`${API_URL}/seed`, { method: "POST" });
      const json = await res.json();
      if (json.success) {
        // Refetch bins
        const r2 = await fetch(API_URL);
        const j2 = await r2.json();
        if (j2.success) setBins(j2.data);
      }
    } catch {
      // ignore
    } finally {
      setSeeding(false);
    }
  };

  const filteredBins = filter === "all" ? bins : bins.filter(b => b.wasteType === filter);

  const fillColor = (level) => {
    if (level > 80) return "#ef4444";
    if (level > 50) return "#f59e0b";
    return "#22c55e";
  };

  return (
    <section style={{ padding: "60px 0" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px" }}>
        {/* Header */}
        <div style={{ maxWidth: 600 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "#16a34a", marginBottom: 10 }}>— Map</div>
          <h2 style={{ fontFamily: "'Outfit'", fontSize: "clamp(28px,3vw,42px)", fontWeight: 900, letterSpacing: -1.5, marginBottom: 12, color: "#0f1f0f" }}>Find Nearby Bins</h2>
          <p style={{ fontSize: 15, color: "#3d5a3d", lineHeight: 1.7 }}>Locate waste collection points near you. Each bin shows type, fill level, and what to dispose there.</p>
        </div>

        {/* Controls */}
        <div style={{ display: "flex", gap: 8, marginTop: 24, marginBottom: 20, flexWrap: "wrap", alignItems: "center" }}>
          {["all", "organic", "recycl", "hazard", "general", "mixed"].map(f => {
            const isActive = filter === f;
            const s = f !== "all" ? WASTE_STYLES[f] : null;
            return (
              <button key={f} onClick={() => setFilter(f)} style={{
                background: isActive ? (s ? s.color : "#16a34a") : "#ffffff",
                color: isActive ? "white" : "#6b8f6b",
                border: "1px solid #d4e8d4", borderRadius: 8,
                padding: "7px 14px", fontFamily: "'Outfit'", fontSize: 13, fontWeight: 500,
                cursor: "pointer", transition: "all 0.2s"
              }}>
                {f === "all" ? "All Bins" : `${s?.emoji} ${s?.label}`}
              </button>
            );
          })}

          <div style={{ flex: 1 }}></div>

          {bins.length === 0 && !loading && (
            <button onClick={handleSeed} disabled={seeding} style={{
              background: "#16a34a", color: "white", border: "none",
              padding: "8px 18px", borderRadius: 8,
              fontFamily: "'Outfit'", fontSize: 13, fontWeight: 600,
              cursor: seeding ? "not-allowed" : "pointer",
              opacity: seeding ? 0.7 : 1
            }}>
              {seeding ? "Seeding..." : "🌱 Seed Sample Bins"}
            </button>
          )}

          {userPos && (
            <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "#6b8f6b" }}>
              <span style={{ width: 7, height: 7, background: "#3b82f6", borderRadius: "50%", display: "inline-block" }}></span>
              Location active
            </div>
          )}
        </div>

        {locError && (
          <div style={{ padding: "10px 16px", background: "#fff7ed", border: "1px solid #fed7aa", borderRadius: 10, fontSize: 13, color: "#ea580c", fontWeight: 500, marginBottom: 16 }}>
            📍 {locError} Showing default map center.
          </div>
        )}

        {/* Map */}
        <div style={{ borderRadius: 20, overflow: "hidden", border: "1px solid #d4e8d4", boxShadow: "0 4px 24px rgba(22,163,74,0.08)", height: 520 }}>
          <MapContainer
            ref={mapRef}
            center={userPos || defaultCenter}
            zoom={14}
            style={{ height: "100%", width: "100%" }}
            zoomControl={true}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <FlyToLocation position={userPos} />

            {/* User marker */}
            {userPos && (
              <Marker position={userPos} icon={userIcon}>
                <Popup>
                  <div style={{ fontFamily: "'Outfit'", textAlign: "center", padding: 4 }}>
                    <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 2 }}>📍 You are here</div>
                    <div style={{ fontSize: 11, color: "#666" }}>{userPos[0].toFixed(4)}, {userPos[1].toFixed(4)}</div>
                  </div>
                </Popup>
              </Marker>
            )}

            {/* Bin markers */}
            {filteredBins.map((bin) => {
              const ws = WASTE_STYLES[bin.wasteType] || WASTE_STYLES.general;
              return (
                <Marker
                  key={bin._id}
                  position={[bin.lat, bin.lng]}
                  icon={createIcon(ws.emoji, ws.color)}
                >
                  <Popup>
                    <div style={{ fontFamily: "'Outfit'", minWidth: 200, padding: 4 }}>
                      <div style={{ fontWeight: 800, fontSize: 16, marginBottom: 6, color: "#0f1f0f" }}>{bin.name}</div>
                      <div style={{ display: "inline-block", background: ws.color, color: "white", padding: "2px 10px", borderRadius: 100, fontSize: 11, fontWeight: 600, marginBottom: 8 }}>
                        {ws.emoji} {ws.label}
                      </div>
                      <div style={{ fontSize: 13, color: "#3d5a3d", lineHeight: 1.5, marginBottom: 10 }}>{bin.description}</div>
                      {/* Fill level */}
                      <div style={{ fontSize: 11, color: "#6b8f6b", marginBottom: 4 }}>Fill Level</div>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div style={{ flex: 1, height: 6, background: "#f0f7f0", borderRadius: 3, overflow: "hidden" }}>
                          <div style={{ height: "100%", width: `${bin.fillLevel}%`, background: fillColor(bin.fillLevel), borderRadius: 3, transition: "width 0.5s" }}></div>
                        </div>
                        <span style={{ fontSize: 12, fontWeight: 700, color: fillColor(bin.fillLevel) }}>{bin.fillLevel}%</span>
                      </div>
                    </div>
                  </Popup>
                </Marker>
              );
            })}
          </MapContainer>
        </div>

        {/* Legend */}
        <div style={{ display: "flex", gap: 20, marginTop: 20, flexWrap: "wrap" }}>
          {Object.entries(WASTE_STYLES).filter(([key]) => !["recycl", "hazard"].includes(key)).map(([key, ws]) => (
            <div key={key} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: "#3d5a3d" }}>
              <div style={{ width: 12, height: 12, borderRadius: 4, background: ws.color }}></div>
              {ws.emoji} {ws.label}
            </div>
          ))}
          <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: "#3d5a3d" }}>
            <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#3b82f6", border: "2px solid white", boxShadow: "0 0 0 2px rgba(59,130,246,0.3)" }}></div>
            Your Location
          </div>
        </div>

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginTop: 28 }}>
          {[
            { emoji: "📍", val: bins.length, label: "Total Bins" },
            { emoji: "🟢", val: bins.filter(b => b.fillLevel <= 50).length, label: "Available (<50%)" },
            { emoji: "🟡", val: bins.filter(b => b.fillLevel > 50 && b.fillLevel <= 80).length, label: "Filling Up" },
            { emoji: "🔴", val: bins.filter(b => b.fillLevel > 80).length, label: "Almost Full" },
          ].map((s, i) => (
            <div key={i} style={{ background: "#ffffff", border: "1px solid #d4e8d4", borderRadius: 14, padding: "18px", textAlign: "center", boxShadow: "0 4px 24px rgba(22,163,74,0.08)" }}>
              <div style={{ fontSize: 24, marginBottom: 4 }}>{s.emoji}</div>
              <div style={{ fontFamily: "'Outfit'", fontSize: 28, fontWeight: 900, color: "#16a34a" }}>{s.val}</div>
              <div style={{ fontSize: 12, color: "#6b8f6b" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
