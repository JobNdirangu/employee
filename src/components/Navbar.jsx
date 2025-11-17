import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>Employee Manager</h2>

      <ul style={styles.links}>
        <li><Link style={styles.link} to="/">Home</Link></li>
        <li><Link style={styles.link} to="/employees">View Employees</Link></li>
        <li><Link style={styles.link} to="/add-employee">Add Employee</Link></li>
      </ul>
    </nav>
  );
};

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "15px 40px",
    background: "#0d6efd",
    alignItems: "center"
  },
  logo: {
    color: "#fff",
    margin: 0
  },
  links: {
    display: "flex",
    gap: "20px",
    listStyle: "none",
    margin: 0,
    padding: 0
  },
  link: {
    color: "#fff",
    textDecoration: "none",
    fontWeight: "500"
  }
};

export default Navbar;
