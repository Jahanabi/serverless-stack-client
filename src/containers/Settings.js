import React from "react";
import { Link } from "react-router-dom";
import { BsArrowLeft, BsGear } from "react-icons/bs";
import BillingForm from "../components/BillingForm";
import "./Settings.css";

export default function Settings() {
  return (
    <div className="Settings">
      <Link to="/" className="back-link">
        <BsArrowLeft size={16} />
        <span>Back to Notes</span>
      </Link>

      <div className="settings-card">
        <div className="settings-header">
          <div className="settings-title-row">
            <span className="settings-title-icon">
              <BsGear size={19} />
            </span>
            <h2>Billing &amp; Storage</h2>
          </div>
          <p>Manage your Scratch workspace storage plan</p>
        </div>
        <BillingForm />
      </div>
    </div>
  );
}
