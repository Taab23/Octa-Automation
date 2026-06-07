import React, { useState } from "react";
import { Link } from "react-router-dom";

function Products() {
    // Dark/Light Mode State (Unified layout variable)
    const [darkMode, setDarkMode] = useState(false);

    // Track active hovered product asset card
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

    // Realistic Industrial Products Inventory matching Octa's domain
    const productCatalog = [
        {
            id: "OCTA-PLC-1500",
            name: "Advanced Programmable Logic Controller",
            category: "Control Hardware",
            status: "In Stock",
            compatibility: "Profinet • EtherNet/IP • Modbus/TCP",
            specs: "24V DC input, dual-port Ethernet interface, 10MB integrated work memory, fail-safe safety runtime engine.",
            img: "https://images.unsplash.com/photo-1618172193763-c511deb635ca?auto=format&fit=crop&w=400&q=80" // Modern abstract hardware representation
        },
        {
            id: "OCTA-SCADA-IGN",
            name: "Enterprise SCADA Control Engine License",
            category: "Software Ecosystems",
            status: "Instant Delivery",
            compatibility: "OPC UA • MQTT Sparkplug B • SQL",
            specs: "Unlimited tags, high-situational awareness graphics constructor, database historical trending logging module.",
            img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=400&q=80" // Dashboard layout representation
        },
        {
            id: "OCTA-HMI-10P",
            name: "High-Performance 10\" Operator Touch Panel",
            category: "Human Machine Interface",
            status: "In Stock",
            compatibility: "Siemens • Rockwell • Schneider Drivers",
            specs: "Widescreen TFT display, IP65 rated front protection panel, integrated diagnostic faceplates, USB/Ethernet logging.",
            img: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=400&q=80" // Electronic screen/interface representation
        },
        {
            id: "OCTA-GW-IIOT",
            name: "Industrial Intelligent IIoT Edge Gateway",
            category: "Networking & Edge",
            status: "Low Stock",
            compatibility: "Node-RED • AWS IoT Core • Azure",
            specs: "Secure hardware sandbox, serial RS-485 to Ethernet bridging, cryptographic encryption chip, hardware watchdog.",
            img: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=400&q=80" // Server/Networking infrastructure representation
        },
        {
            id: "OCTA-PLC-1500",
            name: "Advanced Programmable Logic Controller",
            category: "Control Hardware",
            status: "In Stock",
            compatibility: "Profinet • EtherNet/IP • Modbus/TCP",
            specs: "24V DC input, dual-port Ethernet interface, 10MB integrated work memory, fail-safe safety runtime engine.",
            img: "https://images.unsplash.com/photo-1618172193763-c511deb635ca?auto=format&fit=crop&w=400&q=80" // Modern abstract hardware representation
        },
        {
            id: "OCTA-SCADA-IGN",
            name: "Enterprise SCADA Control Engine License",
            category: "Software Ecosystems",
            status: "Instant Delivery",
            compatibility: "OPC UA • MQTT Sparkplug B • SQL",
            specs: "Unlimited tags, high-situational awareness graphics constructor, database historical trending logging module.",
            img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=400&q=80" // Dashboard layout representation
        },
        {
            id: "OCTA-HMI-10P",
            name: "High-Performance 10\" Operator Touch Panel",
            category: "Human Machine Interface",
            status: "In Stock",
            compatibility: "Siemens • Rockwell • Schneider Drivers",
            specs: "Widescreen TFT display, IP65 rated front protection panel, integrated diagnostic faceplates, USB/Ethernet logging.",
            img: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=400&q=80" // Electronic screen/interface representation
        },
        {
            id: "OCTA-GW-IIOT",
            name: "Industrial Intelligent IIoT Edge Gateway",
            category: "Networking & Edge",
            status: "Low Stock",
            compatibility: "Node-RED • AWS IoT Core • Azure",
            specs: "Secure hardware sandbox, serial RS-485 to Ethernet bridging, cryptographic encryption chip, hardware watchdog.",
            img: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=400&q=80" // Server/Networking infrastructure representation
        }
    ];

    return (
        <div className="page-fade-in" >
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
                        Certified Automation Inventory
                    </p>
                    <h1 style={{ fontSize: "48px", fontWeight: "800", margin: 0, lineHeight: "1.2" }}>
                        Hardware & Software <span style={{ color: theme.accent }}>Products</span>
                    </h1>
                    <div style={{ width: "80px", height: "4px", backgroundColor: theme.accent, marginTop: "20px" }}></div>
                </section>

                {/* --- TECHNICAL HARDWARE CATALOG GRID --- */}
                <section style={{ padding: "60px 10%" }}>
                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                            gap: "35px",
                        }}
                    >
                        {productCatalog.map((prod, idx) => (
                            <div
                                key={prod.id}
                                onMouseEnter={() => setHoveredIdx(idx)}
                                onMouseLeave={() => setHoveredIdx(null)}
                                style={{
                                    backgroundColor: theme.surface,
                                    borderRadius: "8px",
                                    border: `1px solid ${hoveredIdx === idx ? theme.accent : theme.border}`,
                                    boxShadow: hoveredIdx === idx ? `0 15px 30px ${darkMode ? "rgba(0,163,255,0.12)" : "rgba(0,0,0,0.06)"}` : "none",
                                    transform: hoveredIdx === idx ? "translateY(-5px)" : "none",
                                    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                    overflow: "hidden",
                                    display: "flex",
                                    flexDirection: "column"
                                }}
                            >
                                {/* Product Visual Frame */}
                                <div style={{ width: "100%", height: "200px", overflow: "hidden", position: "relative" }}>
                                    <img
                                        src={prod.img}
                                        alt={prod.name}
                                        style={{
                                            width: "100%",
                                            height: "100%",
                                            objectFit: "cover",
                                            filter: darkMode ? "brightness(85%) contrast(105%)" : "none"
                                        }}
                                    />
                                    <span style={{
                                        position: "absolute",
                                        bottom: "15px",
                                        left: "15px",
                                        fontSize: "11px",
                                        fontWeight: "700",
                                        backgroundColor: "rgba(15, 23, 42, 0.85)",
                                        color: "#FFFFFF",
                                        padding: "4px 8px",
                                        borderRadius: "4px"
                                    }}>
                                        CODE: {prod.id}
                                    </span>
                                </div>

                                {/* Product Metadata Info Block */}
                                <div style={{ padding: "30px", flexGrow: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                                    <div>
                                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                                            <span style={{ fontSize: "12px", color: theme.accent, fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                                                {prod.category}
                                            </span>
                                            <span style={{ fontSize: "11px", color: theme.accentSuccess, fontWeight: "700" }}>
                                                ● {prod.status}
                                            </span>
                                        </div>

                                        <h3 style={{ fontSize: "20px", fontWeight: "700", margin: "0 0 12px 0", lineHeight: "1.4" }}>
                                            {prod.name}
                                        </h3>

                                        <p style={{ color: theme.textMuted, fontSize: "14px", lineHeight: "1.6", margin: "0 0 20px 0" }}>
                                            {prod.specs}
                                        </p>
                                    </div>

                                    {/* Technical Specifications Sub-Section */}
                                    <div>
                                        <div style={{ width: "100%", height: "1px", backgroundColor: theme.border, marginBottom: "15px" }}></div>
                                        <div style={{ fontSize: "12.5px", color: theme.textMuted, marginBottom: "20px" }}>
                                            <strong>Protocols:</strong> <span style={{ color: theme.text }}>{prod.compatibility}</span>
                                        </div>

                                        <div style={{ display: "flex", gap: "12px", width: "100%", marginTop: "10px" }}>

                                            {/* 1. ORDER NOW BUTTON */}
                                            <button
                                                onClick={() => {
                                                    // Replace this alert with your state toggle to open the order form modal, 
                                                    // e.g., setOrderModalOpen(true)
                                                    alert("Opening Order Form...");
                                                }}
                                                style={{
                                                    flex: 1,
                                                    backgroundColor: theme.accent,
                                                    color: "white",
                                                    border: "none",
                                                    padding: "12px",
                                                    borderRadius: "4px",
                                                    fontWeight: "600",
                                                    fontSize: "13.5px",
                                                    cursor: "pointer",
                                                    transition: "all 0.2s ease",
                                                    boxShadow: `0 4px 10px rgba(0, 163, 255, 0.15)`
                                                }}
                                                onMouseEnter={(e) => {
                                                    // Optional subtle hover color change for solid button
                                                    e.target.style.opacity = "0.9";
                                                }}
                                                onMouseLeave={(e) => {
                                                    e.target.style.opacity = "1";
                                                }}
                                            >
                                                🛒 Order Now
                                            </button>

                                            {/* 2. SEND ENQUIRY BUTTON (Navigates to Contact Page) */}
                                            <Link
                                                to="/contact"
                                                style={{ flex: 1, textDecoration: "none" }}
                                            >
                                                <button
                                                    style={{
                                                        width: "100%",
                                                        backgroundColor: "transparent",
                                                        color: theme.text,
                                                        border: `1px solid ${theme.border}`,
                                                        padding: "11px", // Adjusting slightly to perfectly match height with the border
                                                        borderRadius: "4px",
                                                        fontWeight: "600",
                                                        fontSize: "13.5px",
                                                        cursor: "pointer",
                                                        transition: "all 0.2s ease"
                                                    }}
                                                    onMouseEnter={(e) => {
                                                        e.target.style.borderColor = theme.accent;
                                                        e.target.style.color = theme.accent;
                                                    }}
                                                    onMouseLeave={(e) => {
                                                        e.target.style.borderColor = theme.border;
                                                        e.target.style.color = theme.text;
                                                    }}
                                                >
                                                    ✉️ Send Enquiry
                                                </button>
                                            </Link>

                                        </div>
                                    </div>

                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* --- SYSTEM INTEGERS SUPPORT STRIP --- */}
                <section style={{ backgroundColor: darkMode ? "#0B0F19" : "#F1F5F9", padding: "50px 10%", textAlign: "center", borderTop: `1px solid ${theme.border}` }}>
                    <h3 style={{ fontSize: "24px", margin: "0 0 10px 0", fontWeight: "700" }}>Looking for custom configuration frameworks?</h3>
                    <p style={{ color: theme.textMuted, maxWidth: "600px", margin: "0 auto 25px auto", fontSize: "15px" }}>
                        Our engineering lab pre-configures hardware mapping panels to match your factory P&ID drawings prior to shipping.
                    </p>
                    <button style={{
                        backgroundColor: theme.accent,
                        color: "#FFFFFF",
                        border: "none",
                        padding: "12px 24px",
                        fontWeight: "bold",
                        borderRadius: "4px",
                        cursor: "pointer",
                        boxShadow: "0 4px 14px rgba(0,163,255,0.3)"
                    }}>
                        Consult Component Engineer
                    </button>
                </section>

                {/* --- FOOTER STATUS SPEC --- */}
                <footer style={{ backgroundColor: theme.bg, padding: "20px 10%", textAlign: "center", borderTop: `1px solid ${theme.border}`, fontSize: "13px", color: theme.textMuted }}>
                    <p style={{ margin: 0 }}>Octa Automation Solution Supplies • CE & UL Certified Industrial Field Equipment</p>
                </footer>

            </div>
        </div>
    );
}

export default Products;