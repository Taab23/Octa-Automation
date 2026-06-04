import React, { useState } from "react";

function About() {
  // Dark/Light Mode State (Keep this matching your App-wide state or navbar)
  const [darkMode, setDarkMode] = useState(false);

  // Hover states for interactive elements
  const [hoveredValue, setHoveredValue] = useState(null);
  const [hoveredStep, setHoveredStep] = useState(null);

  // Unified Industrial Theme Color Palette
  const theme = {
    bg: darkMode ? "#0F172A" : "#F8FAFC",
    surface: darkMode ? "#1E293B" : "#FFFFFF",
    text: darkMode ? "#F8FAFC" : "#0F172A",
    textMuted: darkMode ? "#94A3B8" : "#64748B",
    border: darkMode ? "#334155" : "#E2E8F0",
    accent: "#00A3FF",
    accentSuccess: "#10B981", // Signal Green
  };

  const coreValues = [
    { id: 1, title: "Operational Precision", desc: "Every rung of logic and network packet is optimized for zero-fault deterministic execution.", icon: "🎯" },
    { id: 2, title: "Fail-Safe Engineering", desc: "Prioritizing human-machine safety standards (IEC 61508 / SIL3) across all hardware and software layouts.", icon: "🛡️" },
    { id: 3, title: "Future-Proof IIoT", desc: "Bridging legacy fieldbus instrumentation seamlessly with modern cloud and MQTT architecture.", icon: "🚀" },
  ];

  const executionProcess = [
    { step: "01", phase: "FDS & Architecture Design", detail: "Developing Functional Design Specifications and high-level industrial network topologies." },
    { step: "02", phase: "Panel Build & Coding", detail: "Assembling electrical panels and drafting robust PLC logic (Siemens TIA Portal / Rockwell)." },
    { step: "03", phase: "FAT & Staging Validation", detail: "Rigorous Factory Acceptance Testing using Hardware-in-the-Loop simulators before deployment." },
    { step: "04", phase: "Site Commissioning", detail: "On-site SAT, loop checking, valve tuning, and final hand-over to control-room operators." },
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
            System Integrators & Engineers
          </p>
          <h1 style={{ fontSize: "48px", fontWeight: "800", margin: 0, lineHeight: "1.2" }}>
            About <span style={{ color: theme.accent }}>Octa Automation Solution</span>
          </h1>
          <div style={{ width: "80px", height: "4px", backgroundColor: theme.accent, marginTop: "20px" }}></div>
        </section>

        {/* --- MISSION & CORPORATE OVERVIEW --- */}
        <section style={{ padding: "60px 10%", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "60px", alignItems: "center" }}>
          <div>
            <h2 style={{ fontSize: "28px", fontWeight: "700", marginBottom: "20px" }}>The Standard in Industrial Control</h2>
            <p style={{ fontSize: "17px", lineHeight: "1.8", color: theme.textMuted, marginBottom: "20px" }}>
              Octa Automation Solution delivers high-tier industrial automation systems. We specialize in developing robust, scalable architectures across complex manufacturing and processing plants.
            </p>
            <p style={{ fontSize: "16px", lineHeight: "1.8", color: theme.textMuted }}>
              From setting up standalone PLC/HMI configurations to programming multi-node distributed control systems (DCS) and industrial networking infrastructure, our engineering methodologies ensure maximum plant uptime and seamless operations.
            </p>
          </div>

          {/* Feature Highlights Panel */}
          <div style={{ backgroundColor: theme.surface, borderLeft: `6px solid ${theme.accent}`, padding: "40px", borderRadius: "0 8px 8px 0", boxShadow: "0 10px 30px rgba(0,0,0,0.05)" }}>
            <h3 style={{ margin: "0 0 20px 0", fontSize: "22px", color: theme.accent }}>Turnkey Capability Matrix</h3>
            <ul style={{ paddingLeft: "20px", margin: 0, lineHeight: "2.2", fontSize: "16px", fontWeight: "500" }}>
              <li>⚡ Certified Panel Engineering & MCC integration</li>
              <li>🖥️ WinCC, Ignition, & FactoryTalk SCADA topologies</li>
              <li>🌐 Managed Industrial Networks & OPC UA Data Bridging</li>
              <li>📊 Smart Instrument Calibration (Mass, Flow, Pressure)</li>
            </ul>
          </div>
        </section>

        {/* --- CORE VALUES CARDS SECTION --- */}
        <section style={{ padding: "60px 10%", backgroundColor: darkMode ? "#0B0F19" : "#F1F5F9" }}>
          <div style={{ textAlign: "center", marginBottom: "50px" }}>
            <h2 style={{ fontSize: "32px", fontWeight: "700", margin: "0 0 10px 0" }}>Our Engineering Benchmarks</h2>
            <p style={{ color: theme.textMuted, fontSize: "15px" }}>The principles driving every project we deploy in the field.</p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "30px" }}>
            {coreValues.map((value) => (
              <div
                key={value.id}
                onMouseEnter={() => setHoveredValue(value.id)}
                onMouseLeave={() => setHoveredValue(null)}
                style={{
                  backgroundColor: theme.surface,
                  padding: "40px 30px",
                  borderRadius: "8px",
                  border: `1px solid ${hoveredValue === value.id ? theme.accent : theme.border}`,
                  transform: hoveredValue === value.id ? "translateY(-4px)" : "none",
                  boxShadow: hoveredValue === value.id ? `0 12px 24px ${darkMode ? "rgba(0,0,0,0.4)" : "rgba(0,0,0,0.05)"}` : "none",
                  transition: "all 0.25s ease"
                }}
              >
                <div style={{ fontSize: "36px", marginBottom: "15px" }}>{value.icon}</div>
                <h3 style={{ fontSize: "20px", marginBottom: "12px", fontWeight: "600" }}>{value.title}</h3>
                <p style={{ color: theme.textMuted, fontSize: "14px", lineHeight: "1.6", margin: 0 }}>{value.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* --- EXECUTION ROADMAP / TIMELINE SECTION --- */}
        <section style={{ padding: "80px 10%" }}>
          <div style={{ textAlign: "center", marginBottom: "60px" }}>
            <h2 style={{ fontSize: "32px", fontWeight: "700", margin: "0 0 10px 0" }}>Project Lifecycle Management</h2>
            <p style={{ color: theme.textMuted, fontSize: "15px" }}>How we take a project from concept blueprint to operational reality.</p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "25px" }}>
            {executionProcess.map((item, idx) => (
              <div
                key={idx}
                onMouseEnter={() => setHoveredStep(idx)}
                onMouseLeave={() => setHoveredStep(null)}
                style={{
                  backgroundColor: theme.surface,
                  border: `1px solid ${theme.border}`,
                  borderRadius: "6px",
                  padding: "30px 20px",
                  position: "relative",
                  borderColor: hoveredStep === idx ? theme.accentSuccess : theme.border,
                  transition: "all 0.2s ease"
                }}
              >
                <div style={{
                  position: "absolute",
                  top: "-15px",
                  left: "20px",
                  backgroundColor: hoveredStep === idx ? theme.accentSuccess : theme.accent,
                  color: "#FFFFFF",
                  fontWeight: "bold",
                  padding: "4px 10px",
                  borderRadius: "4px",
                  fontSize: "13px",
                  transition: "background-color 0.2s"
                }}>
                  PHASE {item.step}
                </div>
                <h4 style={{ marginTop: "15px", marginBottom: "10px", fontSize: "18px", fontWeight: "600" }}>{item.phase}</h4>
                <p style={{ color: theme.textMuted, fontSize: "14px", lineHeight: "1.6", margin: 0 }}>{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* --- FOOTER STATUS STRIP --- */}
        <footer style={{ backgroundColor: darkMode ? "#0B0F19" : "#E2E8F0", padding: "20px 10%", textAlign: "center", borderTop: `1px solid ${theme.border}`, fontSize: "14px", color: theme.textMuted }}>
          <p style={{ margin: 0 }}>Octa Automation Solution Engineering Lab • ISO 9001:2015 Standards Framework</p>
        </footer>

      </div>
    </div>
  );
}

export default About;