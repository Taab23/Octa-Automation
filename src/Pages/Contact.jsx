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
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "24px",
                maxWidth: "700px",
                margin: "0 auto",
                textAlign: "left"
              }}
            >
              <h2 style={{ fontSize: "28px", color: darkMode ? "#FFF" : "#0B0F19", fontWeight: "bold", marginBottom: "10px" }}>
                Send Us a Message
              </h2>

              {/* 1. Why are you contacting us? Dropdown */}
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <label style={{ fontSize: "14px", fontWeight: "6px", color: darkMode ? "#CCC" : "#333" }}>
                  Why are you contacting us? <span style={{ color: "red" }}>*</span>
                </label>
                <select
                  style={getInputStyle("contactReason")}
                  onFocus={() => setActiveInput("contactReason")}
                  onBlur={() => setActiveInput(null)}
                  defaultValue=""
                >
                  <option value="" disabled>What info are you looking for?</option>
                  <option value="quote">Request a Project Quote</option>
                  <option value="support">Technical Support</option>
                  <option value="partnership">Partnership Opportunity</option>
                </select>
              </div>

              {/* 2. What are you interested in? Dropdown */}
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <label style={{ fontSize: "14px", fontWeight: "6px", color: darkMode ? "#CCC" : "#333" }}>
                  What are you interested in? <span style={{ color: "red" }}>*</span>
                </label>
                <select
                  style={getInputStyle("interest")}
                  onFocus={() => setActiveInput("interest")}
                  onBlur={() => setActiveInput(null)}
                  defaultValue=""
                >
                  <option value="" disabled>Select topic</option>
                  <option value="plc">Siemens PLC Migration / Programming</option>
                  <option value="scada">SCADA & HMI Topology Design</option>
                  <option value="cabinet">Electrical Cabinet Engineering</option>
                </select>
              </div>

              {/* 3. First Name & Last Name (Side by Side Grid) */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <label style={{ fontSize: "14px", color: darkMode ? "#CCC" : "#333" }}>First Name <span style={{ color: "red" }}>*</span></label>
                  <input
                    type="text"
                    style={getInputStyle("firstName")}
                    onFocus={() => setActiveInput("firstName")}
                    onBlur={() => setActiveInput(null)}
                  />
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <label style={{ fontSize: "14px", color: darkMode ? "#CCC" : "#333" }}>Last Name <span style={{ color: "red" }}>*</span></label>
                  <input
                    type="text"
                    style={getInputStyle("lastName")}
                    onFocus={() => setActiveInput("lastName")}
                    onBlur={() => setActiveInput(null)}
                  />
                </div>
              </div>

              {/* 4. Corporate Email Address */}
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <label style={{ fontSize: "14px", color: darkMode ? "#CCC" : "#333" }}>Email Address <span style={{ color: "red" }}>*</span></label>
                <input
                  type="email"
                  style={getInputStyle("email")}
                  onFocus={() => setActiveInput("email")}
                  onBlur={() => setActiveInput(null)}
                />
              </div>

              {/* 5. Phone */}
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <label style={{ fontSize: "14px", color: darkMode ? "#CCC" : "#333" }}>Phone <span style={{ color: "red" }}>*</span></label>
                <input
                  type="text"
                  placeholder="Include Extension if applicable"
                  style={getInputStyle("phone")}
                  onFocus={() => setActiveInput("phone")}
                  onBlur={() => setActiveInput(null)}
                />
              </div>

              {/* 6. Country Dropdown */}
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <label style={{ fontSize: "14px", color: darkMode ? "#CCC" : "#333" }}>Country <span style={{ color: "red" }}>*</span></label>
                <select
                  style={getInputStyle("country")}
                  onFocus={() => setActiveInput("country")}
                  onBlur={() => setActiveInput(null)}
                  defaultValue="India"
                >
                  <option value="India">India</option>
                  <option value="US">United States</option>
                  <option value="DE">Germany</option>
                </select>
              </div>

              {/* 7. Company Name */}
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <label style={{ fontSize: "14px", color: darkMode ? "#CCC" : "#333" }}>Company <span style={{ color: "red" }}>*</span></label>
                <input
                  type="text"
                  style={getInputStyle("company")}
                  onFocus={() => setActiveInput("company")}
                  onBlur={() => setActiveInput(null)}
                />
              </div>

              {/* 8. Industry Dropdown */}
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <label style={{ fontSize: "14px", color: darkMode ? "#CCC" : "#333" }}>Industry <span style={{ color: "red" }}>*</span></label>
                <select
                  style={getInputStyle("industry")}
                  onFocus={() => setActiveInput("industry")}
                  onBlur={() => setActiveInput(null)}
                  defaultValue=""
                >
                  <option value="" disabled>Select Industry</option>
                  <option value="automation">Industrial Automation</option>
                  <option value="food">Food & Beverage (Ice Cream Plant)</option>
                  <option value="power">Power & Energy</option>
                </select>
              </div>

              {/* 9. Job Function & Job Role (Side by Side Grid) */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <label style={{ fontSize: "14px", color: darkMode ? "#CCC" : "#333" }}>Job Function <span style={{ color: "red" }}>*</span></label>
                  <select
                    style={getInputStyle("jobFunction")}
                    onFocus={() => setActiveInput("jobFunction")}
                    onBlur={() => setActiveInput(null)}
                    defaultValue=""
                  >
                    <option value="" disabled>Select a job function</option>
                    <option value="engineering">Engineering</option>
                    <option value="operations">Operations</option>
                  </select>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <label style={{ fontSize: "14px", color: darkMode ? "#CCC" : "#333" }}>Job Role <span style={{ color: "red" }}>*</span></label>
                  <select
                    style={getInputStyle("jobRole")}
                    onFocus={() => setActiveInput("jobRole")}
                    onBlur={() => setActiveInput(null)}
                    defaultValue=""
                  >
                    <option value="" disabled>Select a job role</option>
                    <option value="programmer">PLC/SCADA Programmer</option>
                    <option value="manager">Project Manager</option>
                  </select>
                </div>
              </div>

              {/* 10. Comments Layout with Character Counter header */}
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <div style={{ display: "flex", justifyContent: "between", alignItems: "center", justifyContent: "space-between" }}>
                  <label style={{ fontSize: "14px", color: darkMode ? "#CCC" : "#333" }}>Comments <span style={{ color: "red" }}>*</span></label>
                  <span style={{ fontSize: "12px", color: "#777" }}>0 of 900 max characters</span>
                </div>
                <textarea
                  rows="5"
                  maxLength="900"
                  placeholder="Outline your automation system requirement..."
                  style={getInputStyle("requirement")}
                  onFocus={() => setActiveInput("requirement")}
                  onBlur={() => setActiveInput(null)}
                ></textarea>
              </div>

              {/* 11. Marketing Consent Checkbox */}
              <div style={{ display: "flex", alignItems: "flex-start", gap: "10px", marginTop: "10px" }}>
                <input type="checkbox" id="marketing" style={{ marginTop: "4px", cursor: "pointer" }} />
                <label htmlFor="marketing" style={{ fontSize: "13px", color: darkMode ? "#BBB" : "#555", lineHeight: "1.4", cursor: "pointer" }}>
                  Yes, I would like to receive technical updates and solutions updates from Octa Automation based on my preferences. See <span style={{ color: theme.accent, textDecoration: "underline", cursor: "pointer" }}>consent statement</span>.
                </label>
              </div>

              {/* 12. ACTION BUTTONS ROW (Cancel and Submit side-by-side) */}
              <div style={{ display: "flex", gap: "16px", justifyContent: "flex-end", marginTop: "20px" }}>
                <button
                  type="button"
                  onClick={() => alert("Form Cleared/Cancelled")}
                  style={{
                    padding: "12px 28px",
                    background: "transparent",
                    color: darkMode ? "#FFF" : "#333",
                    border: darkMode ? "1px solid #555" : "1px solid #CCC",
                    borderRadius: "4px",
                    fontSize: "15px",
                    fontWeight: "bold",
                    cursor: "pointer",
                    transition: "all 0.2s ease"
                  }}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  onMouseEnter={() => setBtnHovered(true)}
                  onMouseLeave={() => setBtnHovered(false)}
                  style={{
                    padding: "12px 32px",
                    background: btnHovered ? theme.accentSuccess : theme.accent,
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    fontSize: "15px",
                    fontWeight: "bold",
                    cursor: "pointer",
                    boxShadow: `0 4px 12px ${btnHovered ? "rgba(16,185,129,0.2)" : "rgba(0,163,255,0.2)"}`,
                    transition: "all 0.25s ease"
                  }}
                >
                  Submit
                </button>
              </div>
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