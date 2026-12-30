import React from "react";
import { Link } from "react-router-dom";
import "./NotFound.css";

export default function NotFound() {
  return (
    <div className="NotFound">
      <div className="not-found-card">
        <span className="not-found-badge">404</span>
        <h3>Sorry, page not found!</h3>
        <p>The page you are looking for does not exist or has been moved.</p>
        <Link to="/" className="btn btn-primary not-found-btn">
          Back to Home
        </Link>
      </div>
    </div>
  );
}
