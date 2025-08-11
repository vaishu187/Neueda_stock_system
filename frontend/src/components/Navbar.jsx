import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark bg-dark px-3"
      style={{ paddingTop: "1rem", paddingBottom: "1rem" }}
    >
      <Link className="navbar-brand fw-bold" to="/">
        TradeTrek
      </Link>
      <div className="collapse navbar-collapse">
        <ul className="navbar-nav ms-auto align-items-center">
          <li className="nav-item">
            <Link className="nav-link d-flex align-items-center" to="/">
              <i className="bi bi-house me-1"></i> Home
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link d-flex align-items-center" to="/trades">
              <i className="bi bi-bar-chart-line me-1"></i> Trades
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link d-flex align-items-center" to="/profile">
              <i className="bi bi-person-circle me-1"></i> Profile
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
