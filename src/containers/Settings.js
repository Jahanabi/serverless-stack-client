
import React from "react";
import { Link } from "react-router-dom";
import { BsArrowLeft, BsGear, BsLock, BsEnvelope } from "react-icons/bs";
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
            <h2>Account Settings</h2>
          </div>
          <p>Manage your account and workspace</p>
        </div>

        <div className="account-settings-links">
          <Link to="/settings/password" className="account-setting-link">
            <BsLock size={19} />
            <span>Change Password</span>
          </Link>

          <Link to="/settings/email" className="account-setting-link">
            <BsEnvelope size={19} />
            <span>Change Email</span>
          </Link>
        </div>

        <div className="settings-billing-section">
          <h3>Billing &amp; Storage</h3>
          <BillingForm />
        </div>
      </div>
    </div>
  );
}
