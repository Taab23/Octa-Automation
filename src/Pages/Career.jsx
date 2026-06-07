import React, { useState } from "react";

function Career() {
  // Dark/Light Mode State (Keep unified across your router/navbar)
  const [darkMode, setDarkMode] = useState(false);

  // Track active hovered career card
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

  // Open Positions Database
  const jobOpenings = [
    {
      role: "PLC Automation Engineer",
      department: "Control Systems Division",
      type: "Full-Time",
      experience: "3+ Years",
      stack: "Siemens TIA Portal • Rockwell Studio 5000",
      duties: "Draft complex functional sequence blocks, configure fail-safe safety logic, and map industrial networking architectures."
    },
    {
      role: "SCADA Systems Engineer",
      department: "HMI & SCADA Applications Group",
      type: "Full-Time",
      experience: "2+ Years",
      stack: "Ignition SCADA • WinCC Professional • SQL",
      duties: "Develop High-Situational Awareness plant graphics, configure historic data logging engines, and customize complex alarm topologies."
    },
    {
      role: "Site Commissioning Engineer",
      department: "Field Operations & Projects",
      type: "Full-Time / Field",
      experience: "4+ Years",
      stack: "Loop Checking • Instrument Calibration • VFD Tuning",
      duties: "Lead site loop checks, execute structural Factory/Site Acceptance Testing (FAT/SAT), and manage live control loop tuning."
    },
    {
      role: "Industrial IoT (IIoT) Developer",
      department: "Digitalization & Industry 4.0 Labs",
      type: "Full-Time",
      experience: "2+ Years",
      stack: "MQTT • OPC UA • Node-RED • Python",
      duties: "Bridge physical shop-floor data streams to enterprise cloud layers, construct OEE monitoring pipelines, and manage API gateways."
    },
    {
      role: "Industrial IoT (IIoT) Developer",
      department: "Digitalization & Industry 4.0 Labs",
      type: "Full-Time",
      experience: "2+ Years",
      stack: "MQTT • OPC UA • Node-RED • Python",
      duties: "Bridge physical shop-floor data streams to enterprise cloud layers, construct OEE monitoring pipelines, and manage API gateways."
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
            Join Octa Engineering
          </p>
          <h1 style={{ fontSize: "48px", fontWeight: "800", margin: 0, lineHeight: "1.2" }}>
            Build the Future of <span style={{ color: theme.accent }}>Industry 4.0</span>
          </h1>
          <div style={{ width: "80px", height: "4px", backgroundColor: theme.accent, marginTop: "20px" }}></div>
        </section>

        {/* --- BENEFITS BRIEFING MATRIX --- */}
        <section style={{ padding: "40px 10%", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "20px" }}>
          {[
            { icon: "🔬", title: "Advanced Staging Labs", desc: "Work directly on real hardware-in-the-loop (HIL) PLC staging racks." },
            { icon: "📈", title: "Skill Progression", desc: "Access direct OEM training licenses for leading automation ecosystems." },
            { icon: "⛑️", title: "Safety First Culture", desc: "Comprehensive field safety protocols and complete professional equipment toolkits." }
          ].map((b, i) => (
            <div key={i} style={{ backgroundColor: theme.surface, padding: "25px", borderRadius: "6px", border: `1px solid ${theme.border}` }}>
              <div style={{ fontSize: "28px", marginBottom: "10px" }}>{b.icon}</div>
              <h4 style={{ margin: "0 0 8px 0", fontSize: "16px", fontWeight: "700" }}>{b.title}</h4>
              <p style={{ margin: 0, fontSize: "13.5px", color: theme.textMuted, lineHeight: "1.5" }}>{b.desc}</p>
            </div>
          ))}
        </section>

        {/* --- JOB VACANCY LISTING MATRIX --- */}
        <section style={{ padding: "40px 10% 80px 10%" }}>
          <h2 style={{ fontSize: "28px", fontWeight: "700", marginBottom: "30px" }}>Active Engineering Vacancies</h2>

          <div style={{ display: "flex", flexDirection: "column", gap: "25px" }}>
            {jobOpenings.map((job, idx) => (
              <div
                key={idx}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                style={{
                  backgroundColor: theme.surface,
                  borderRadius: "8px",
                  border: `1px solid ${hoveredIdx === idx ? theme.accent : theme.border}`,
                  padding: "35px",
                  boxShadow: hoveredIdx === idx ? `0 10px 25px ${darkMode ? "rgba(0,163,255,0.08)" : "rgba(0,0,0,0.04)"}` : "none",
                  transform: hoveredIdx === idx ? "translateY(-3px)" : "none",
                  transition: "all 0.25s ease",
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                  gap: "25px",
                  alignItems: "center"
                }}
              >
                {/* Profile Requirements Meta */}
                <div>
                  <span style={{
                    fontSize: "11px",
                    color: theme.accent,
                    fontWeight: "700",
                    textTransform: "uppercase",
                    letterSpacing: "1px",
                    display: "block",
                    marginBottom: "6px"
                  }}>
                    {job.department}
                  </span>
                  <h3 style={{ fontSize: "22px", margin: "0 0 15px 0", fontWeight: "700" }}>{job.role}</h3>

                  <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", fontSize: "13px", fontWeight: "600" }}>
                    <span style={{ backgroundColor: darkMode ? "#14213D" : "#E0F2FE", padding: "4px 10px", borderRadius: "4px" }}>⏱️ {job.type}</span>
                    <span style={{ backgroundColor: darkMode ? "#14213D" : "#E0F2FE", padding: "4px 10px", borderRadius: "4px" }}>💼 Exp: {job.experience}</span>
                  </div>
                </div>

                {/* Core Execution Summary & Button Action */}
                <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
                  <p style={{ margin: 0, fontSize: "14.5px", color: theme.textMuted, lineHeight: "1.6" }}>
                    {job.duties}
                  </p>
                  <div style={{ fontSize: "13px", color: theme.textMuted }}>
                    <strong>Key Requirements:</strong> <span style={{ color: theme.text }}>{job.stack}</span>
                  </div>

                  <button style={{
                    alignSelf: "flex-start",
                    backgroundColor: hoveredIdx === idx ? theme.accentSuccess : "transparent",
                    color: hoveredIdx === idx ? "#FFFFFF" : theme.accent,
                    border: `1px solid ${hoveredIdx === idx ? theme.accentSuccess : theme.accent}`,
                    padding: "8px 18px",
                    borderRadius: "4px",
                    fontWeight: "bold",
                    cursor: "pointer",
                    fontSize: "14px",
                    transition: "all 0.2s ease"
                  }}>
                    Submit Engineering CV
                  </button>
                </div>

              </div>
            ))}
          </div>
        </section>

        {/* --- STANDARDIZED TALENT STRIP --- */}
        <footer style={{ backgroundColor: darkMode ? "#0B0F19" : "#E2E8F0", padding: "25px 10%", textAlign: "center", borderTop: `1px solid ${theme.border}`, fontSize: "13px", color: theme.textMuted }}>
          <p style={{ margin: 0 }}>Octa Automation Solution Recruitment Desk • Equal Opportunity Systems Engineering Group</p>
        </footer>

      </div>
    </div>
  );
}

export default Career;