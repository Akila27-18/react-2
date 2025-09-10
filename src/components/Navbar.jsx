import React from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
  const linkStyle = ({ isActive }) => ({
    margin: "1rem",
    textDecoration: "none",
    color: isActive ? "green" : "blue",
    fontWeight: isActive ? "bold" : "normal",
  });

  return (
    <nav style={{ padding: "1rem", borderBottom: "1px solid #ccc" }}>
      <NavLink to="/" style={linkStyle} end>
        Home
      </NavLink>
      <NavLink to="/services" style={linkStyle}>
        Services
      </NavLink>
      <NavLink to="/contact" style={linkStyle}>
        Contact
      </NavLink>
    </nav>
  );
}

export default Navbar;
