import React from "react";
import { Link, Outlet, useLocation } from "react-router-dom";

const RootLayout = () => {
  const location = useLocation();

  return (
    <div className="layout">
      <div className="sidebar">
        <h2 className="brand">
          <span className="blue">GrowthTrack</span>
        </h2>
        <nav>
          <Link to="/" className={location.pathname === "/" ? "active" : ""}>
            Home
          </Link>
          <Link
            to="/portfolio"
            className={location.pathname === "/portfolio" ? "active" : ""}
          >
            Portfolios
          </Link>
        </nav>
      </div>

      <div className="main-content">
        <Outlet />
      </div>
    </div>
  );
};

export default RootLayout;
