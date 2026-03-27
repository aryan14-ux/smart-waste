import { useState } from "react";
import { globalStyles } from "./styles";
import { API_BASE } from "./constants";
import Navbar from "./components/Navbar";
// import HeroSection from "./components/HeroSection";
// import ScannerSection from "./components/ScannerSection";
// import BinsSection from "./components/BinsSection";
// import AnalyticsSection from "./components/AnalyticsSection";
// import TipsSection from "./components/TipsSection";
// import HistorySection from "./components/HistorySection";
// import Footer from "./components/Footer";

/**
 * SmartWaste - Main Application Component
 * 
 * This is the refactored version with components separated into individual files.
 * All components are now in the /components directory for better organization.
 * 
 * NOTE: The remaining large components (HeroSection, ScannerSection, etc.)
 * should be extracted from the current SmartWaste.jsx and placed in separate files.
 * See /components/README.md for structure details.
 */

function SmartWaste() {
  const [active, setActive] = useState("Home");

  return (
    <>
      <style>{globalStyles}</style>

      {/* Navigation */}
      <Navbar active={active} setActive={setActive} />

      {/* Sections - Conditionally render based on active section */}
      {/* Uncomment when components are ready:
      {active === "Home" && <HeroSection setActive={setActive} />}
      {active === "Scanner" && <ScannerSection />}
      {active === "Bins" && <BinsSection />}
      {active === "Map" && <MapView />}
      {active === "Analytics" && <AnalyticsSection />}
      {active === "Tips" && <TipsSection />}
      {active === "History" && <HistorySection />}
      <Footer />
      */}

      {/* Temporary message */}
      <div style={{ textAlign: "center", padding: "100px 32px", color: "var(--text2)" }}>
        <h1 style={{ marginBottom: 20 }}>📦 Components Refactoring</h1>
        <p style={{ fontSize: 16, marginBottom: 20 }}>
          The SmartWaste app is being reorganized with components separated into individual files.
        </p>
        <p style={{ fontSize: 14, color: "var(--muted)" }}>
          ✓ Navbar component created<br/>
          ✓ Constants and helpers extracted<br/>
          ✓ Styles organized<br/>
          <br/>
          📋 Still need to be modularized:<br/>
          - HeroSection
          - ScannerSection
          - BinsSection
          - AnalyticsSection
          - TipsSection
          - HistorySection
          - Footer
        </p>
      </div>
    </>
  );
}

export default SmartWaste;
