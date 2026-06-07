import { NavLink } from "react-router-dom";
import logo from "../Assets/Images/logo.png";

function Navbar() {
    return (
        <nav
            style={{
                background: "#0f172a",
                padding: "20px 60px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                position: "sticky",
                top: 0,
                zIndex: 1000,
            }}
        >
            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "15px",
                }}
            >
                <img
                    src={logo}
                    alt="Octa Automation"
                    style={{
                        height: "50px",
                        width: "auto",
                    }}
                />

            {/*    <div>
                    <h2
                        style={{
                            color: "#00A3FF",
                            margin: 0,
                            fontSize: "28px",
                            fontWeight: "800",
                        }}
                    >
                        OCTA
                    </h2>

                    <p
                        style={{
                            color: "#fff",
                            margin: 0,
                            fontSize: "12px",
                            letterSpacing: "2px",
                        }}
                    >
                        AUTOMATION SOLUTION
                    </p>
                </div> */}
            </div>

            <div
                style={{
                    display: "flex",
                    gap: "25px",
                    marginRight: "115px",
                }}
            >
                <NavLink to="/" style={navStyle}>Home</NavLink>
                <NavLink to="/about" style={navStyle}>About</NavLink>
                <NavLink to="/products" style={navStyle}>Products</NavLink>
                <NavLink to="/service" style={navStyle}>Services</NavLink>
                <NavLink to="/solutions" style={navStyle}>Solutions</NavLink>
                <NavLink to="/project" style={navStyle}>Projects</NavLink>
                <NavLink to="/career" style={navStyle}>Career</NavLink>
                <NavLink to="/contact" style={navStyle}>Contact</NavLink>
            </div>
        </nav>
    );
}

const navStyle = ({ isActive }) => ({
    color: isActive ? "#00A3FF" : "white",
    textDecoration: "none",
    fontWeight: isActive ? "700" : "500",
    borderBottom: isActive ? "2px solid #00A3FF" : "none",
    paddingBottom: "4px",
});

export default Navbar;