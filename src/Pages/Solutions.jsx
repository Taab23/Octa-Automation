import React, { useState } from "react";

function Solutions() {
  // Dark/Light Mode State (Unified layout variable)
  const [darkMode, setDarkMode] = useState(false);

  // Track active hovered solution track
  const [activeCard, setActiveCard] = useState(null);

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

  // Structured Sector Solutions Array
  const solutionTracks = [
    {
      id: 1,
      title: "Manufacturing Automation",
      tagline: "Discrete Control Systems",
      icon: "🤖",
      scope: ["High-speed assembly lines", "Machine-vision inspection", "Robotic pick & place integration", "Pick-to-light tracking systems"]
    },
    {
      id: 2,
      title: "Process Automation",
      tagline: "Continuous & Batch Regulation",
      icon: "🧪",
      scope: ["ISA-88 compliant batching", "PID tuning & multi-loop controls", "Hazardous area fieldbus design", "Raw material storage topologies"]
    },
    {
      id: 3,
      title: "Smart Factory Solutions",
      tagline: "Industry 4.0 Ecosystems",
      icon: "🏭",
      scope: ["Live OEE metrics dashboards", "ERP to shopfloor data bridging", "Predictive maintenance tracking", "Recipe management architectures"]
    },
    {
      id: 4,
      title: "Energy Monitoring",
      tagline: "Power Management Systems",
      icon: "📊",
      scope: ["Smart power meter networking", "Peak-demand control algorithms", "Carbon footprint analytics dashboards", "Substation monitoring via Modbus"]
    },
    {
      id: 5,
      title: "Water Treatment Automation",
      tagline: "Environmental Controls",
      icon: "💧",
      scope: ["WTP & STP plant sequence logic", "Distributed telemetry (RTU/Radio)", "Chemical dosing loop optimization", "Sludge level handling mechanics"]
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
            Engineered Sector Applications
          </p>
          <h1 style={{ fontSize: "48px", fontWeight: "800", margin: 0, lineHeight: "1.2" }}>
            Industrial <span style={{ color: theme.accent }}>Solutions</span> Deployment
          </h1>
          <div style={{ width: "80px", height: "4px", backgroundColor: theme.accent, marginTop: "20px" }}></div>
        </section>

        {/* --- SOLUTIONS ARCHITECTURE GRID --- */}
        <section style={{ padding: "60px 10%" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
              gap: "35px",
            }}
          >
            {solutionTracks.map((track) => (
              <div
                key={track.id}
                onMouseEnter={() => setActiveCard(track.id)}
                onMouseLeave={() => setActiveCard(null)}
                style={{
                  backgroundColor: theme.surface,
                  padding: "40px 35px",
                  borderRadius: "8px",
                  border: `1px solid ${activeCard === track.id ? theme.accent : theme.border}`,
                  boxShadow: activeCard === track.id ? `0 15px 35px ${darkMode ? "rgba(0,163,255,0.12)" : "rgba(0,0,0,0.06)"}` : "none",
                  transform: activeCard === track.id ? "translateY(-6px)" : "none",
                  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                  display: "flex",
                  flexDirection: "column",
                  position: "relative",
                  overflow: "hidden"
                }}
              >
                {/* Top Accent Strip */}
                <div style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "4px",
                  backgroundColor: activeCard === track.id ? theme.accent : "transparent",
                  transition: "background-color 0.2s"
                }}></div>

                {/* Header Info Block */}
                <div style={{ display: "flex", alignItems: "center", gap: "20px", marginBottom: "25px" }}>
                  <div style={{ fontSize: "45px", margin: 0 }}>{track.icon}</div>
                  <div>
                    <h3 style={{ fontSize: "22px", fontWeight: "700", margin: "0 0 4px 0" }}>{track.title}</h3>
                    <p style={{ margin: 0, fontSize: "13px", color: theme.accent, fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                      {track.tagline}
                    </p>
                  </div>
                </div>

                {/* Divider */}
                <div style={{ width: "100%", height: "1px", backgroundColor: theme.border, marginBottom: "20px" }}></div>

                {/* Implementation Scope Breakdown */}
                <h4 style={{ margin: "0 0 12px 0", fontSize: "14px", fontWeight: "700", color: theme.text, letterSpacing: "0.3px" }}>
                  ENGINEERING CORE SCOPE:
                </h4>
                <ul style={{ paddingLeft: "0", listStyle: "none", margin: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
                  {track.scope.map((item, index) => (
                    <li key={index} style={{ fontSize: "14.5px", color: theme.textMuted, display: "flex", alignItems: "flex-start", gap: "10px" }}>
                      <span style={{ color: theme.accentSuccess }}>✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* --- TECHNICAL CASE REQUEST FOOTER PANEL --- */}
        <section style={{ backgroundColor: darkMode ? "#0B0F19" : "#F1F5F9", padding: "60px 10%", textAlign: "center", borderTop: `1px solid ${theme.border}` }}>
          <h3 style={{ fontSize: "24px", margin: "0 0 10px 0", fontWeight: "700" }}>Need an architecture review or case study?</h3>
          <p style={{ color: theme.textMuted, maxWidth: "600px", margin: "0 auto 25px auto", fontSize: "15px" }}>
            We provide complete functional safety document validation and legacy control migration schemes.
          </p>
          <button style={{
            backgroundColor: "transparent",
            color: theme.accent,
            border: `2px solid ${theme.accent}`,
            padding: "12px 26px",
            fontWeight: "bold",
            borderRadius: "4px",
            cursor: "pointer",
            transition: "all 0.2s ease",
          }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = theme.accent;
              e.target.style.color = "#FFFFFF";
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = "transparent";
              e.target.style.color = theme.accent;
            }}
          >
            Request System Design Template
          </button>
        </section>

        {/* --- STANDARDIZED ACCREDITATION STRIP --- */}
        <footer style={{ backgroundColor: theme.bg, padding: "25px 10%", textAlign: "center", borderTop: `1px solid ${theme.border}`, fontSize: "13px", color: theme.textMuted }}>
          <p style={{ margin: 0 }}>Octa Automation Solution Engineering • High-Reliability Operational Architectures</p>
        </footer>

      </div>
    </div>
  );
}

export default Solutions;