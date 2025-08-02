import React from "react";
import Icon from "../assets/Icon.png";
import { Link } from 'react-router-dom';
const listStyle = {
  fontFamily: "Space Grotesk",
  color: "black",
  fontSize: "20px",
  marginLeft: "10px",
};
function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg ">
      <div className="container-fluid">
        <a
          className="navbar-brand d-flex align-items-center fs-2 text-dark h1 "
          href="#"
        >
          <img
            src={Icon}
            alt="icon"
            width="35.25px"
            height="35.25px"
            className="d-inline-block align-text-top me-3"
          />
          Positivus
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item " style={listStyle}>
              <a className="nav-link " href="#">
                About us
              </a>
            </li>
            <li className="nav-item" style={listStyle}>
              <a className="nav-link" href="#">
                Services
              </a>
            </li>
            <li className="nav-item " style={listStyle}>
              <a className="nav-link" href="#">
                Use Cases
              </a>
            </li>
            <li className="nav-item" style={listStyle}>
              <a className="nav-link" href="#">
                Pricing
              </a>
            </li>
            <li className="nav-item" style={listStyle}>
              <a className="nav-link" href="#">
                Blog
              </a>
            </li>
            <li
              className="nav-item"
              style={{
                ...listStyle,
                border: "0.5px solid black",
                borderRadius: "6px",

              }}
            >
              <Link className="nav-link team-button" to="/dashboard">
  Dashboard
</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
