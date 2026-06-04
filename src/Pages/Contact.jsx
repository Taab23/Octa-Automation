import React, { useState } from "react";

function Contact() {
  // Dark/Light Mode State (Unified layout variable)
  const [darkMode, setDarkMode] = useState(false);

  // Track active state behaviors
  const [btnHovered, setBtnHovered] = useState(false);
  const [activeInput, setActiveInput] = useState(null);

  // Consolidated System Theme Color Palette
  const theme = {
    bg: darkMode ? "#0F172A" : "#F8FAFC",
    surface: darkMode ? "#1E293B" : "#FFFFFF",
    text: darkMode ? "#F8FAFC" : "#0F172A",
    textMuted: darkMode ? "#94A3B8" : "#64748B",
    border: darkMode ? "#334155" : "#E2E8F0",
    inputBg: darkMode ? "#141E30" : "#F1F5F9",
    accent: "#00A3FF",
    accentSuccess: "#10B981", // Signal Green
  };

  // Reusable styling logic for input form parameters
  const getInputStyle = (fieldName) => ({
    width: "100%",
    padding: "14px 16px",
    backgroundColor: theme.inputBg,
    color: theme.text,
    border: `2px solid ${activeInput === fieldName ? theme.accent : theme.border}`,
    borderRadius: "6px",
    fontSize: "15px",
    outline: "none",
    fontFamily: "inherit",
    transition: "all 0.2s ease",
    boxSizing: "border-box"
  });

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
            Project Scope Intake
          </p>
          <h1 style={{ fontSize: "48px", fontWeight: "800", margin: 0, lineHeight: "1.2" }}>
            Contact Our <span style={{ color: theme.accent }}>Engineering Lab</span>
          </h1>
          <div style={{ width: "80px", height: "4px", backgroundColor: theme.accent, marginTop: "20px" }}></div>
        </section>

        {/* --- TWO-COLUMN CONTACT & FORM SECTION --- */}
        <section style={{ padding: "60px 10%", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "60px" }}>

          {/* Left Column: Corporate Channels */}
          <div style={{ display: "flex", flexDirection: "column", gap: "35px" }}>
            <div>
              <h2 style={{ fontSize: "28px", fontWeight: "700", margin: "0 0 15px 0" }}>Initiate An RFQ</h2>
              <p style={{ color: theme.textMuted, lineHeight: "1.6", fontSize: "15px", margin: 0 }}>
                Submit your Functional Design Specifications (FDS), process loop P&ID blueprints, or electrical system wiring layouts. Our engineering division will analyze your documentation and provide a formal system proposal.
              </p>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              {[
                { label: "Control Room Desk", details: "+1 (555) 019-2831", badge: "24/7 Support Tier" },
                { label: "Engineering Proposals Group", details: "rfq@octa-automation.com", badge: "Secure Data Transfer" },
                { label: "Main Laboratory HQ", details: "Industrial Zone Phase II, Tech Corridor", badge: "FAT Field Lab" }
              ].map((channel, i) => (
                <div key={i} style={{ backgroundColor: theme.surface, padding: "20px 25px", borderRadius: "6px", border: `1px solid ${theme.border}` }}>
                  <span style={{ fontSize: "11px", backgroundColor: darkMode ? "#14213D" : "#E0F2FE", color: theme.accent, padding: "2px 8px", borderRadius: "4px", fontWeight: "700", float: "right" }}>
                    {channel.badge}
                  </span>
                  <h4 style={{ margin: "0 0 5px 0", fontSize: "14px", color: theme.textMuted, textTransform: "uppercase", letterSpacing: "0.5px" }}>{channel.label}</h4>
                  <p style={{ margin: 0, fontSize: "16px", fontWeight: "600" }}>{channel.details}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Upgraded System Intake Form */}
          <div style={{ backgroundColor: theme.surface, padding: "40px", borderRadius: "8px", border: `1px solid ${theme.border}`, boxShadow: `0 10px 30px ${darkMode ? "rgba(0,0,0,0.2)" : "rgba(0,0,0,0.03)"}` }}>
            <h3 style={{ margin: "0 0 25px 0", fontSize: "22px", fontWeight: "700" }}>System Spec Submission</h3>

            <form
              onSubmit={(e) => e.preventDefault()}
              style={{ display: "flex", flexDirection: "column", gap: "20px" }}
            >
              <div>
                <input
                  type="text"
                  placeholder="Full Name / Company Representative"
                  style={getInputStyle("name")}
                  onFocus={() => setActiveInput("name")}
                  onBlur={() => setActiveInput(null)}
                />
              </div>

              <div>
                <input
                  type="email"
                  placeholder="Corporate Email Address"
                  style={getInputStyle("email")}
                  onFocus={() => setActiveInput("email")}
                  onBlur={() => setActiveInput(null)}
                />
              </div>

              <div>
                <input
                  type="text"
                  placeholder="Phone (Include Extension if applicable)"
                  style={getInputStyle("phone")}
                  onFocus={() => setActiveInput("phone")}
                  onBlur={() => setActiveInput(null)}
                />
              </div>

              <div>
                <textarea
                  rows="5"
                  placeholder="Outline your automation system requirement (e.g., Siemens PLC migration, new SCADA topology, electrical cabinet engineering)..."
                  style={getInputStyle("requirement")}
                  onFocus={() => setActiveInput("requirement")}
                  onBlur={() => setActiveInput(null)}
                ></textarea>
              </div>

              <button
                onMouseEnter={() => setBtnHovered(true)}
                onMouseLeave={() => setBtnHovered(false)}
                style={{
                  width: "100%",
                  padding: "16px",
                  background: btnHovered ? theme.accentSuccess : theme.accent,
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  fontSize: "16px",
                  fontWeight: "bold",
                  cursor: "pointer",
                  boxShadow: `0 4px 15px ${btnHovered ? "rgba(16,185,129,0.3)" : "rgba(0,163,255,0.3)"}`,
                  transition: "all 0.25s ease",
                  marginTop: "10px"
                }}
              >
                Dispatch Technical Request
              </button>
            </form>
          </div>

        </section>

        {/* --- COMPLIANCE STRIP FOOTER --- */}
        <footer style={{ backgroundColor: darkMode ? "#0B0F19" : "#E2E8F0", padding: "20px 10%", textAlign: "center", borderTop: `1px solid ${theme.border}`, fontSize: "13px", color: theme.textMuted }}>
          <p style={{ margin: 0 }}>Octa Automation Solution • Secure Data Cryptography Protocols Protected • ISO 27001 Infrastructure Standard</p>
        </footer>

      </div>
    </div>
  );
}

export default Contact;