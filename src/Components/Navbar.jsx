import { Link } from "react-router-dom";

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
            <h2 style={{ color: "#00A3FF" }}>
                OCTA AUTOMATION SOLUTION
            </h2>

            <div
                style={{
                    display: "flex",
                    gap: "25px",
                    marginRight: "115px",
                }}
            >
                <Link style={linkStyle} to="/">Home</Link>
                <Link style={linkStyle} to="/about">About</Link>
                <Link style={linkStyle} to="/products">Products</Link>
                <Link style={linkStyle} to="/service">Services</Link>
                <Link style={linkStyle} to="/solutions">Solutions</Link>
                <Link style={linkStyle} to="/project">Projects</Link>
                <Link style={linkStyle} to="/career">Career</Link>
                <Link style={linkStyle} to="/contact">Contact</Link>
            </div>
        </nav>
    );
}

const linkStyle = {
    color: "white",
    textDecoration: "none",
    fontWeight: "500",
};

export default Navbar;