import React, { useState } from "react";

function Service() {
  // Dark/Light Mode State (Keep unified across your router/navbar)
  const [darkMode, setDarkMode] = useState(false);

  // Track which service card is actively hovered
  const [hoveredCard, setHoveredCard] = useState(null);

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

  // Detailed Industrial Service Database
  const industrialServices = [
    {
      id: 1,
      title: "PLC Programming",
      icon: "💾",
      spec: "IEC 61131-3 Standard",
      desc: "Custom logic development for critical plant workflows. Expert deployment in Siemens TIA Portal (S7-1200/1500), Rockwell Studio 5000 (ControlLogix), and Schneider EcoStruxure.",
    },
    {
      id: 2,
      title: "SCADA Development",
      icon: "🖥️",
      spec: "High-Situational Awareness",
      desc: "Centralized control room development using WinCC Professional, Ignition, and Wonderware. Features native client-server redundancy, historic data logging, and advanced alarm zoning.",
    },
    {
      id: 3,
      title: "HMI Design",
      icon: "📱",
      spec: "Optimized Operator UX",
      desc: "Intuitive touch panel interfaces designed directly for the plant floor. High visibility layouts with structured diagnostic faceplates reducing operator reaction times.",
    },
    {
      id: 4,
      title: "Industrial IoT (IIoT)",
      icon: "🌐",
      spec: "Edge to Cloud Ecosystems",
      desc: "Bridging field devices to enterprise systems. Safe cloud integration using secure OPC UA servers, MQTT brokers, node-RED pipelines, and live database logging.",
    },
    {
      id: 5,
      title: "Panel Design & Engineering",
      icon: "⚡",
      spec: "MCC & PCC Assemblies",
      desc: "Full hardware drafting including schematics, internal component mapping, and thermal calculation. Compliant with international electrical engineering standards.",
    },
    {
      id: 6,
      title: "Site Commissioning",
      icon: "🔧",
      spec: "FAT / SAT Validation",
      desc: "Rigorous site execution loop checks, automated valve tuning, network profiling, and functional safety hand-over tests to minimize startup delays.",
    },
    {
      id: 7,
      title: "Safety Instrumented Systems (SIS)",
      icon: "🛡️",
      spec: "IEC 61511 / SIL 3",
      desc: "Design and configuration of dedicated Emergency Shutdown (ESD) systems, Burner Management Systems (BMS), and fail-safe interlocking loops.",
    },
    {
      id: 8,
      title: "VFD & Motion Control",
      icon: "🔄",
      spec: "Multi-Axis Synchronization",
      desc: "Configuration and tuning of high-horsepower Variable Frequency Drives and servo systems over industrial networks like Profibus, Profinet, and EtherNet/IP.",
    },
    {
      id: 9,
      title: "Legacy Control Migrations",
      icon: "⏳",
      spec: "Hot-Swap Minimization",
      desc: "Upgrading end-of-life hardware infrastructures like legacy Siemens S5 to S7-1500 or Allen-Bradley SLC 500/PLC-5 to ControlLogix platforms with minimal plant downtime.",
    },
    {
      id: 10,
      title: "Industrial Cyber Security",
      icon: "🔒",
      spec: "IEC 62443 Standards",
      desc: "Securing operational technology (OT) networks. Implementation of managed switch zoning, firewall deep-packet inspection, secure remote access tunnels, and DMZ topologies.",
    },
    {
      id: 11,
      title: "Database Reports & Historians",
      icon: "📊",
      spec: "SQL & Plant Analytics",
      desc: "Developing localized and enterprise-wide data logging systems. Configuring Microsoft SQL Server, factory historians, automated shift report generators, and real-time KPI tracking tools.",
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
            Engineering Execution Spectrum
          </p>
          <h1 style={{ fontSize: "48px", fontWeight: "800", margin: 0, lineHeight: "1.2" }}>
            Our Core Technical <span style={{ color: theme.accent }}>Services</span>
          </h1>
          <div style={{ width: "80px", height: "4px", backgroundColor: theme.accent, marginTop: "20px" }}></div>
        </section>

        {/* --- SERVICES GRID DISPLAY --- */}
        <section style={{ padding: "60px 10%" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: "30px",
            }}
          >
            {industrialServices.map((srv) => (
              <div
                key={srv.id}
                onMouseEnter={() => setHoveredCard(srv.id)}
                onMouseLeave={() => setHoveredCard(null)}
                style={{
                  backgroundColor: theme.surface,
                  padding: "40px 30px",
                  borderRadius: "8px",
                  border: `1px solid ${hoveredCard === srv.id ? theme.accent : theme.border}`,
                  boxShadow: hoveredCard === srv.id ? `0 12px 30px ${darkMode ? "rgba(0,163,255,0.15)" : "rgba(0,0,0,0.06)"}` : "none",
                  transform: hoveredCard === srv.id ? "translateY(-5px)" : "none",
                  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  position: "relative"
                }}
              >
                <div>
                  {/* Section Icon & Spec Badge */}
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "25px" }}>
                    <div style={{ fontSize: "42px", margin: 0 }}>{srv.icon}</div>
                    <span style={{
                      fontSize: "11px",
                      backgroundColor: darkMode ? "#14213D" : "#E0F2FE",
                      color: theme.accent,
                      padding: "4px 10px",
                      borderRadius: "4px",
                      fontWeight: "bold",
                      letterSpacing: "0.5px"
                    }}>
                      {srv.spec}
                    </span>
                  </div>

                  {/* Service Heading */}
                  <h3 style={{ fontSize: "22px", fontWeight: "700", margin: "0 0 15px 0" }}>{srv.title}</h3>

                  {/* Description Block */}
                  <p style={{ color: theme.textMuted, lineHeight: "1.7", fontSize: "14.5px", margin: 0 }}>{srv.desc}</p>
                </div>

                {/* Dynamic Bottom Accent Line indicating interaction */}
                <div style={{
                  width: hoveredCard === srv.id ? "100%" : "0%",
                  height: "3px",
                  backgroundColor: theme.accent,
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  transition: "width 0.3s ease"
                }}></div>
              </div>
            ))}
          </div>
        </section>

        {/* --- BOTTOM CALL TO ACTION STRIP --- */}
        <section style={{ backgroundColor: darkMode ? "#0B0F19" : "#F1F5F9", padding: "60px 10%", textAlign: "center", borderTop: `1px solid ${theme.border}` }}>
          <h3 style={{ fontSize: "26px", margin: "0 0 15px 0", fontWeight: "700" }}>Have an upcoming project or plant shut-down requirement?</h3>
          <p style={{ color: theme.textMuted, maxWidth: "600px", margin: "0 auto 25px auto", fontSize: "15px" }}>
            Contact our control engineers to review your electrical layouts or Functional Design Specifications (FDS).
          </p>
          <button style={{
            backgroundColor: theme.accent,
            color: "#FFFFFF",
            border: "none",
            padding: "14px 28px",
            fontWeight: "bold",
            borderRadius: "4px",
            cursor: "pointer",
            boxShadow: "0 4px 14px rgba(0,163,255,0.3)"
          }}>
            Initiate Technical Audit
          </button>
        </section>

        {/* --- SERVICES STATIC FOOTER --- */}
        <footer style={{ backgroundColor: theme.bg, padding: "20px 10%", textAlign: "center", borderTop: `1px solid ${theme.border}`, fontSize: "13px", color: theme.textMuted }}>
          <p style={{ margin: 0 }}>Octa Automation Solution Labs • Certified Lifecycle System Integrators</p>
        </footer>

      </div>
    </div>
  );
}

export default Service;