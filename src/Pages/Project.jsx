import React, { useState } from "react";

function Project() {
  // Dark/Light Mode State 
  const [darkMode, setDarkMode] = useState(false);

  // Track active hovered project card
  const [hoveredIdx, setHoveredIdx] = useState(null);

  // Consolidated System Theme Color Palette
  const theme = {
    bg: darkMode ? "#0F172A" : "#F8FAFC",
    surface: darkMode ? "#1E293B" : "#FFFFFF",
    text: darkMode ? "#F8FAFC" : "#0F172A",
    textMuted: darkMode ? "#94A3B8" : "#64748B",
    border: darkMode ? "#334155" : "#E2E8F0",
    accent: "#00A3FF",
    accentSuccess: "#10B981", // Signal Green
  };

  // Realistic Portfolio Database matching Octa's domain
  const portfolioProjects = [
    {
      title: "HFL Ice Cream & Beverage Plant Automation",
      category: "Process Automation",
      status: "Commissioned",
      year: "2026",
      stack: "Siemens S7-1500 • WinCC Professional • Profinet",
      summary: "End-to-end routing, pasteurization loops, and clean-in-place (CIP) sequencing logic. Configured a complete redundant server scheme using Simatic Shell architectures."
    },
    {
      title: "High-Speed Sortation Conveyor System",
      category: "Discrete Control",
      status: "Commissioned",
      year: "2025",
      stack: "Rockwell CompactLogix • PowerFlex VFDs • Ethernet/IP",
      summary: "Integrated material tracking over managed network switches with high-density photo-eye sensor arrays to optimize plant sorting throughput."
    },
    {
      title: "Industrial Water Treatment Plant (WTP)",
      category: "Environmental Infrastructure",
      status: "Commissioned",
      year: "2026",
      stack: "Schneider Modicon • ifm IO-Link Sensors • Modbus/TCP",
      summary: "Automated valve calibration matrices (0kg to 5000kg) and chemical dosing loop tuning via high-reliability functional safety PLC logic."
    },
    {
      title: "Enterprise OEE Monitoring Dashboard",
      category: "Industrial IoT & Industry 4.0",
      status: "Live Optimization",
      year: "2026",
      stack: "Ignition SCADA • MQTT Sparkplug B • Node-RED • SQL",
      summary: "Bridged plant floor PLCs to high-level cloud management systems, yielding direct real-time data transparency on system availability, performance, and quality indicators."
    }
  ];

  return (
    <div className="page-fade-in">
      <div style={{ backgroundColor: theme.bg, color: theme.text, fontFamily: "'Segoe UI', Roboto, sans-serif", minHeight: "100vh", transition: "all 0.3s ease" }}>

        {/* --- FLOATING THEME TOGGLE CONTROLLER --- */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          style={{
            position: "fixed",
            top: "35px",
            right: "20px",
            zIndex: 1000,
            padding: "10px 20px",
            borderRadius: "30px",
            border: `1px solid ${theme.border}`,
            backgroundColor: theme.surface,
            color: theme.text,
            fontWeight: "bold",
            cursor: "pointer",
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            display: "flex",
            alignItems: "center",
            gap: "8px"
          }}
        >
          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>

        {/* --- PAGE HEADER --- */}
        <section style={{ padding: "80px 10% 40px 10%", backgroundColor: darkMode ? "#0B0F19" : "#F1F5F9", borderBottom: `1px solid ${theme.border}` }}>
          <p style={{ color: theme.accent, textTransform: "uppercase", letterSpacing: "3px", fontWeight: "bold", margin: "0 0 10px 0", fontSize: "14px" }}>
            Proven Field Architecture
          </p>
          <h1 style={{ fontSize: "48px", fontWeight: "800", margin: 0, lineHeight: "1.2" }}>
            Engineered <span style={{ color: theme.accent }}>Projects</span> Portfolio
          </h1>
          <div style={{ width: "80px", height: "4px", backgroundColor: theme.accent, marginTop: "20px" }}></div>
        </section>

        {/* --- PROJECTS PORTFOLIO BLOCK --- */}
        <section style={{ padding: "60px 10%" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "35px" }}>
            {portfolioProjects.map((proj, idx) => (
              <div
                key={idx}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                style={{
                  backgroundColor: theme.surface,
                  borderRadius: "8px",
                  border: `1px solid ${hoveredIdx === idx ? theme.accent : theme.border}`,
                  padding: "35px 40px",
                  boxShadow: hoveredIdx === idx ? `0 10px 30px ${darkMode ? "rgba(0,163,255,0.1)" : "rgba(0,0,0,0.05)"}` : "none",
                  transform: hoveredIdx === idx ? "translateX(6px)" : "none",
                  transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                  gap: "20px",
                  alignItems: "start"
                }}
              >
                {/* Left Column: Scope Context */}
                <div>
                  <div style={{ display: "flex", gap: "10px", alignItems: "center", marginBottom: "15px" }}>
                    <span style={{
                      fontSize: "11px",
                      backgroundColor: theme.accent,
                      color: "#FFFFFF",
                      padding: "3px 8px",
                      borderRadius: "4px",
                      fontWeight: "bold"
                    }}>
                      {proj.category}
                    </span>
                    <span style={{
                      fontSize: "11px",
                      backgroundColor: "rgba(16, 185, 129, 0.15)",
                      color: theme.accentSuccess,
                      padding: "3px 8px",
                      borderRadius: "4px",
                      fontWeight: "bold",
                      display: "flex",
                      alignItems: "center",
                      gap: "4px"
                    }}>
                      ● {proj.status}
                    </span>
                  </div>

                  <h3 style={{ fontSize: "24px", margin: "0 0 10px 0", fontWeight: "700", lineHeight: "1.3" }}>
                    {proj.title}
                  </h3>

                  <p style={{ margin: 0, fontSize: "14px", color: theme.accent, fontWeight: "600" }}>
                    ⚡ Stack: <span style={{ color: theme.text }}>{proj.stack}</span>
                  </p>
                </div>

                {/* Right Column: Execution Summary */}
                <div style={{ display: "flex", flexDirection: "column", height: "100%", justifyContent: "space-between" }}>
                  <p style={{ color: theme.textMuted, fontSize: "15px", lineHeight: "1.7", margin: "0 0 20px 0" }}>
                    {proj.summary}
                  </p>
                  <div style={{ fontSize: "13px", color: theme.textMuted, fontWeight: "600", alignSelf: "flex-end" }}>
                    Commissioned Year: <span style={{ color: theme.text }}>{proj.year}</span>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </section>

        {/* --- DOCUMENTATION LINK FOOTER STRIP --- */}
        <section style={{ backgroundColor: darkMode ? "#0B0F19" : "#F1F5F9", padding: "45px 10%", textAlign: "center", borderTop: `1px solid ${theme.border}` }}>
          <p style={{ margin: "0 0 15px 0", fontSize: "15px", color: theme.textMuted }}>
            Looking for a reference check or specific sequence of operations (SOP) blueprints?
          </p>
          <button style={{
            backgroundColor: "transparent",
            color: theme.text,
            border: `1px solid ${theme.border}`,
            padding: "10px 20px",
            fontWeight: "600",
            borderRadius: "4px",
            cursor: "pointer",
            fontSize: "14px"
          }}
            onMouseEnter={(e) => e.target.style.borderColor = theme.accent}
            onMouseLeave={(e) => e.target.style.borderColor = theme.border}
          >
            Request Client Case Studies
          </button>
        </section>

        {/* --- SIGN OFF --- */}
        <footer style={{ backgroundColor: theme.bg, padding: "20px 10%", textAlign: "center", borderTop: `1px solid ${theme.border}`, fontSize: "13px", color: theme.textMuted }}>
          <p style={{ margin: 0 }}>Octa Automation Solution Labs • Verified System Performance Index</p>
        </footer>

      </div>
    </div>
  );
}

export default Project;