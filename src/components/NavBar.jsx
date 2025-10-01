import React from "react";
import { Link } from "react-router-dom";

function NavBar() {
  return (
    <nav style={{ display: "flex", gap: "20px", marginBottom: "20px" }}>
      <Link to="/">Home</Link>
      <Link to="/team">Team</Link>
      <Link to="/contact">Contact</Link>
    </nav>
  );
}

export default NavBar;