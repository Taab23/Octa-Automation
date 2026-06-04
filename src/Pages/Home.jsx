import React, { useState } from "react";

function Home() {
    // Dark/Light Mode State
    const [darkMode, setDarkMode] = useState(false);

    // Hover states for dynamic UI elements
    const [hoveredCard, setHoveredCard] = useState(null);
    const [hoveredClient, setHoveredClient] = useState(null);
    const [btnHovered, setBtnHovered] = useState(false);

    // Theme Color Palettes
    const theme = {
        bg: darkMode ? "#0F172A" : "#F8FAFC",
        surface: darkMode ? "#1E293B" : "#FFFFFF",
        text: darkMode ? "#F8FAFC" : "#0F172A",
        textMuted: darkMode ? "#94A3B8" : "#64748B",
        border: darkMode ? "#334155" : "#E2E8F0",
        accent: "#00A3FF",
        accentSuccess: "#10B981", // Signal Green
    };

    // Sample Data for Automation Services
    const services = [
        { id: 1, title: "DCS & PLC Programming", desc: "Fail-safe logic development for Siemens TIA Portal, Rockwell Studio 5000, and distributed control systems.", icon: "⚙️" },
        { id: 2, title: "SCADA & HMI Systems", desc: "High-performance, high-situational-awareness graphics using WinCC and Ignition for live process topologies.", icon: "🖥️" },
        { id: 3, title: "IIoT & Industrial Networks", desc: "Edge computing, MQTT/OPC UA data bridging, managed switch diagnostics, and AS-i gateway topologies.", icon: "🌐" },
        { id: 4, title: "Control Panel Engineering", desc: "Turnkey electrical design, MCC/PCC integration, and smart instrumentation calibration.", icon: "⚡" },
        { id: 5, title: "Safety Instrumented Systems (SIS)", desc: "Emergency Shutdown (ESD) configurations complying with IEC 61511 and SIL2/3 functional safety architectures.", icon: "🛡️" },
        { id: 6, title: "VFD & Motion Control", desc: "Precision tuning for multi-axis servo drives and high-horsepower Variable Frequency Drives over EtherNet/IP or Profibus.", icon: "🔄" },
        { id: 7, title: "Legacy System Migrations", desc: "Seamlessly hot-swapping end-of-life systems like Siemens S5 to S7-1500 or Allen-Bradley SLC 500 to ControlLogix.", icon: "⏳" },
        { id: 8, title: "Data Historian & Analytics", desc: "Configuring SQL logging, reporting templates, and plant-floor KPI generation engines for full operations visibility.", icon: "📈" }
    ];

    // Plant Engineering & Enterprise Clients Data
    const clients = [
        { id: 1, name: "Apex Food & Beverage", industry: "Process Plant", logo: "🏭" },
        { id: 2, name: "Global Petrochemical Corp", industry: "Hazardous Area Group", logo: "🛢️" },
        { id: 3, name: "Nexus Power Systems", industry: "SCADA Infrastructure", logo: "⚡" },
        { id: 4, name: "HFL Manufacturing Group", industry: "Automated Assembly Line", logo: "🍦" },
        { id: 5, name: "Matrix Pharma Labs", industry: "Cleanroom Batching", logo: "🧪" },
        { id: 6, name: "HydroFlow Utilities", industry: "Water Treatment Automation", logo: "💧" },
        { id: 7, name: "Titan Steelworks", industry: "Heavy Metallurgy Control", logo: "🏗️" },
        { id: 8, name: "EcoGrid Renewables", industry: "Substation Monitoring", logo: "☀️" }
    ];

    return (
        <div className="page-fade-in">
            <div style={{ backgroundColor: theme.bg, color: theme.text, fontFamily: "'Segoe UI', Roboto, sans-serif", transition: "all 0.3s ease" }}>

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

                {/* --- HERO SECTION --- */}
                <section
                    style={{
                        height: "95vh",
                        background: `linear-gradient(rgba(15, 23, 42, ${darkMode ? 0.85 : 0.6}), rgba(15, 23, 42, 0.9)), url('https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=1920&q=80')`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        backgroundAttachment: "fixed",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        padding: "0 10% 0 10%",
                    }}
                >
                    <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "15px" }}>
                        <span style={{ width: "12px", height: "12px", borderRadius: "50%", backgroundColor: theme.accentSuccess, display: "inline-block" }}></span>
                        <p style={{ color: theme.accent, textTransform: "uppercase", letterSpacing: "3px", fontWeight: "bold", margin: 0, fontSize: "14px" }}>
                            Industry 4.0 Systems Integrator
                        </p>
                    </div>

                    <h1 style={{ fontSize: "65px", fontWeight: "800", marginBottom: "20px", lineHeight: "1.1", maxWidth: "800px", color: "#FFFFFF" }}>
                        Engineering The <span style={{ color: theme.accent }}>Future</span> of Automation
                    </h1>

                    <p style={{ maxWidth: "650px", fontSize: "19px", lineHeight: "1.6", color: "#E2E8F0", marginBottom: "35px" }}>
                        Deploying robust DCS, PLC, SCADA, and IIoT architectures. From complex field instrumentation to complete turnkey control-room commissioning.
                    </p>

                    <button
                        onMouseEnter={() => setBtnHovered(true)}
                        onMouseLeave={() => setBtnHovered(false)}
                        style={{
                            width: "220px",
                            padding: "16px 24px",
                            background: btnHovered ? theme.accentSuccess : theme.accent,
                            color: "white",
                            border: "none",
                            borderRadius: "4px",
                            fontSize: "16px",
                            fontWeight: "bold",
                            cursor: "pointer",
                            transition: "all 0.3s ease",
                            boxShadow: `0 4px 20px ${btnHovered ? "rgba(16,185,129,0.4)" : "rgba(0,163,255,0.4)"}`,
                        }}
                    >
                        Get Technical Proposal
                    </button>
                </section>

                {/* --- INDUSTRIAL METRICS STATUS BAR --- */}
                <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "20px", padding: "40px 10%", backgroundColor: darkMode ? "#0B0F19" : "#E2E8F0", borderBottom: `1px solid ${theme.border}` }}>
                    {[
                        { metric: "150+", label: "Commissioned Nodes" },
                        { metric: "99.99%", label: "System Uptime Design" },
                        { metric: "24/7", label: "SCADA Diagnostics Support" },
                        { metric: "100%", label: "IEC 61131-3 Compliant" }
                    ].map((item, i) => (
                        <div key={i} style={{ textAlign: "center" }}>
                            <h3 style={{ fontSize: "36px", color: theme.accent, margin: "0 0 5px 0", fontWeight: "700" }}>{item.metric}</h3>
                            <p style={{ margin: 0, fontSize: "14px", color: theme.textMuted, fontWeight: "500" }}>{item.label}</p>
                        </div>
                    ))}
                </section>

                {/* --- CORE CAPABILITIES & CARDS SECTION --- */}
                <section style={{ padding: "80px 10%" }}>
                    <div style={{ textAlign: "center", marginBottom: "50px" }}>
                        <h2 style={{ fontSize: "38px", fontWeight: "700", margin: "0 0 10px 0" }}>System Capabilities</h2>
                        <div style={{ width: "60px", height: "4px", backgroundColor: theme.accent, margin: "0 auto 15px auto" }}></div>
                        <p style={{ color: theme.textMuted, maxWidth: "600px", margin: "0 auto" }}>Engineered architectures built for precision, predictability, and minimal plant downtime.</p>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "30px" }}>
                        {services.map((srv) => (
                            <div
                                key={srv.id}
                                onMouseEnter={() => setHoveredCard(srv.id)}
                                onMouseLeave={() => setHoveredCard(null)}
                                style={{
                                    backgroundColor: theme.surface,
                                    padding: "40px 30px",
                                    borderRadius: "8px",
                                    border: `1px solid ${hoveredCard === srv.id ? theme.accent : theme.border}`,
                                    boxShadow: hoveredCard === srv.id ? "0 10px 30px rgba(0,163,255,0.15)" : "none",
                                    transform: hoveredCard === srv.id ? "translateY(-5px)" : "none",
                                    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                }}
                            >
                                <div style={{ fontSize: "40px", marginBottom: "20px" }}>{srv.icon}</div>
                                <h3 style={{ fontSize: "22px", marginBottom: "15px", fontWeight: "600" }}>{srv.title}</h3>
                                <p style={{ color: theme.textMuted, lineHeight: "1.6", fontSize: "15px", margin: 0 }}>{srv.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* --- ENGINEERING TEAM / SPECS SECTION --- */}
                <section style={{ backgroundColor: darkMode ? "#0B0F19" : "#F1F5F9", padding: "80px 10%" }}>
                    <div style={{ textAlign: "center", marginBottom: "50px" }}>
                        <h2 style={{ fontSize: "38px", fontWeight: "700", margin: "0 0 10px 0" }}>Lead Automation Engineers</h2>
                        <div style={{ width: "60px", height: "4px", backgroundColor: theme.accent, margin: "0 auto 15px auto" }}></div>
                    </div>

                    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "40px" }}>
                        {[
                            { name: "Sharif sheikh", role: "Principal Systems Architect", spec: "DCS & Redundant Fieldbus Topologies", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIf4R5qPKHPNMyAqV-FjS_OTBB8pfUV29Phg&s" },
                            { name: "MD Mohiuddin", role: "PLC/SCADA Programmer, Database", spec: "WinCC Professional & Safety Integrated Database Reports", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIf4R5qPKHPNMyAqV-FjS_OTBB8pfUV29Phg&s" },
                            { name: "Noman Khan", role: "Electrical Dept Head", spec: "Panel & MCC specialist", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIf4R5qPKHPNMyAqV-FjS_OTBB8pfUV29Phg&s" },
                            { name: "Aafin Ansari", role: "Lead PLC/SCADA Programmer, Reports Master", spec: "WinCC Professional & Safety Integrated  Database Reports", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIf4R5qPKHPNMyAqV-FjS_OTBB8pfUV29Phg&s" },

                        ].map((eng, idx) => (
                            <div key={idx} style={{ backgroundColor: theme.surface, borderRadius: "8px", overflow: "hidden", display: "flex", width: "100%", maxWidth: "500px", border: `1px solid ${theme.border}` }}>
                                <img src={eng.img} alt={eng.name} style={{ width: "180px", height: "200px", objectFit: "cover" }} />
                                <div style={{ padding: "30px" }}>
                                    <h3 style={{ margin: "0 0 5px 0", fontSize: "20px" }}>{eng.name}</h3>
                                    <p style={{ color: theme.accent, fontWeight: "600", fontSize: "14px", margin: "0 0 15px 0" }}>{eng.role}</p>
                                    <p style={{ fontSize: "14px", color: theme.textMuted, margin: 0 }}><strong>Focus:</strong> {eng.spec}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* --- NEW: CLIENTS & TRUSTED PARTNERS SECTION --- */}
                <section style={{ padding: "80px 10%", backgroundColor: theme.bg }}>
                    <div style={{ textAlign: "center", marginBottom: "50px" }}>
                        <h2 style={{ fontSize: "32px", fontWeight: "700", margin: "0 0 10px 0" }}>Trusted Across Process & Plant Architectures</h2>
                        <div style={{ width: "60px", height: "4px", backgroundColor: theme.accentSuccess, margin: "0 auto 15px auto" }}></div>
                        <p style={{ color: theme.textMuted, fontSize: "15px" }}>Successfully integrated projects passing strict Factory Acceptance Testing (FAT).</p>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "25px" }}>
                        {clients.map((client) => (
                            <div
                                key={client.id}
                                onMouseEnter={() => setHoveredClient(client.id)}
                                onMouseLeave={() => setHoveredClient(null)}
                                style={{
                                    backgroundColor: theme.surface,
                                    border: `1px solid ${theme.border}`,
                                    borderRadius: "6px",
                                    padding: "30px 20px",
                                    textAlign: "center",
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    boxShadow: hoveredClient === client.id ? `0 6px 20px ${darkMode ? "rgba(0,0,0,0.3)" : "rgba(0,0,0,0.05)"}` : "none",
                                    borderColor: hoveredClient === client.id ? theme.accentSuccess : theme.border,
                                    transition: "all 0.25s ease",
                                }}
                            >
                                <div style={{ fontSize: "32px", marginBottom: "12px", filter: hoveredClient === client.id ? "grayscale(0%)" : "grayscale(40%)", transition: "filter 0.2s" }}>
                                    {client.logo}
                                </div>
                                <h4 style={{ margin: "0 0 4px 0", fontSize: "16px", fontWeight: "600" }}>{client.name}</h4>
                                <span style={{ fontSize: "12px", color: theme.accent, textTransform: "uppercase", letterSpacing: "1px", fontWeight: "500" }}>
                                    {client.industry}
                                </span>
                            </div>
                        ))}
                    </div>
                </section>

                {/* --- INTERACTIVE MAP & PLANT HQ SECTION --- */}
                <section style={{ padding: "80px 10%", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "50px", alignItems: "center" }}>
                    <div>
                        <h2 style={{ fontSize: "36px", fontWeight: "700", marginBottom: "20px" }}>Head Office </h2>
                        <p style={{ color: theme.textMuted, lineHeight: "1.7", marginBottom: "25px" }}>
                            Our central lab features hardware-in-the-loop (HIL) staging racks where complete panel FATs (Factory Acceptance Tests) are performed before system deployment.
                        </p>
                        <div style={{ lineHeight: "2" }}>
                            <p style={{ margin: 0 }}>📍 <strong>Address:</strong> Pune Maharastra india</p>
                            <p style={{ margin: 0 }}>📞 <strong>Control Desk:</strong> 100102112</p>
                            <p style={{ margin: 0 }}>✉️ <strong>Engineering Group:</strong> systems@automation-hq.com</p>
                        </div>
                    </div>

                    {/* Google Maps Wrapper with Industrial Frame */}
                    <div style={{ border: `4px solid ${theme.surface}`, borderRadius: "8px", overflow: "hidden", boxShadow: "0 15px 35px rgba(0,0,0,0.2)", height: "350px" }}>
                        <iframe
                            title="Pune Location"
                            src="https://maps.google.com/maps?q=Pune,%20Maharashtra,%20India&t=&z=13&ie=UTF8&iwloc=&output=embed"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            loading="lazy"
                        ></iframe>
                    </div>
                </section>

                {/* --- INDUSTRIAL FOOTER & SOCIAL CONNECT --- */}
                <footer style={{ backgroundColor: darkMode ? "#0B0F19" : "#0F172A", color: "#94A3B8", padding: "60px 10% 30px 10%", borderTop: `1px solid ${theme.border}` }}>
                    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "40px", marginBottom: "40px" }}>
                        <div style={{ maxWidth: "350px" }}>
                            <h3 style={{ color: "#FFFFFF", fontSize: "22px", fontWeight: "700", marginBottom: "15px" }}>AUTOMATION ENG</h3>
                            <p style={{ fontSize: "14px", lineHeight: "1.6" }}>Delivering ISO-compliant, functional safety architectures and integrated SCADA ecosystems globally.</p>
                        </div>

                        <div>
                            <h4 style={{ color: "#FFFFFF", fontSize: "16px", marginBottom: "15px" }}>Connect With Us</h4>
                            <div style={{ display: "flex", gap: "15px" }}>
                                {[
                                    { name: "LinkedIn", url: "#" },
                                    { name: "GitHub / Code", url: "#" },
                                    { name: "YouTube Labs", url: "#" },
                                    { name: "Industrial IoT Blog", url: "#" }
                                ].map((soc, i) => (
                                    <a
                                        key={i}
                                        href={soc.url}
                                        style={{
                                            color: theme.accent,
                                            textDecoration: "none",
                                            fontSize: "14px",
                                            fontWeight: "500",
                                            border: `1px solid ${darkMode ? "#1E293B" : "#334155"}`,
                                            padding: "8px 12px",
                                            borderRadius: "4px",
                                            backgroundColor: darkMode ? "#141E30" : "#1E293B",
                                            color: "#FFFFFF"
                                        }}
                                    >
                                        {soc.name}
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div style={{ borderTop: "1px solid #334155", paddingTop: "20px", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "10px", fontSize: "13px" }}>
                        <p style={{ margin: 0 }}>© 2026 Automation Engineering Corp. All rights reserved.</p>
                        <p style={{ margin: 0 }}>System Integrator Status: <span style={{ color: theme.accentSuccess }}>● Connected</span></p>
                    </div>
                </footer>

            </div>
        </div>
    );
}

export default Home;