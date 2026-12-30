
import React, { useState } from "react";
import { Auth } from "aws-amplify";
import { Link, useHistory } from "react-router-dom";
import Form from "react-bootstrap/Form";
import { BsArrowLeft, BsLock } from "react-icons/bs";
import LoaderButton from "../components/LoaderButton";
import { useFormFields } from "../libs/hooksLib";
import { onError } from "../libs/errorLib";
import "./ChangePassword.css";

export default function ChangePassword() {
  const history = useHistory();
  const [isChanging, setIsChanging] = useState(false);

  const [fields, handleFieldChange] = useFormFields({
    oldPassword: "",
    password: "",
    confirmPassword: ""
  });

  function validateForm() {
    return (
      fields.oldPassword.length > 0 &&
      fields.password.length >= 8 &&
      fields.password === fields.confirmPassword
    );
  }

  async function handleChangeClick(event) {
    event.preventDefault();
    setIsChanging(true);

    try {
      const currentUser = await Auth.currentAuthenticatedUser();

      await Auth.changePassword(
        currentUser,
        fields.oldPassword,
        fields.password
      );

      history.push("/settings");
    } catch (error) {
      onError(error);
      setIsChanging(false);
    }
  }

  return (
    <div className="ChangePassword">
      <div className="change-password-card">
        <Link to="/settings" className="back-link">
          <BsArrowLeft size={16} />
          <span>Back to Settings</span>
        </Link>

        <div className="change-password-header">
          <div className="change-password-icon">
            <BsLock size={22} />
          </div>
          <h2>Change Password</h2>
          <p>Update your account password securely.</p>
        </div>

        <Form onSubmit={handleChangeClick}>
          <Form.Group controlId="oldPassword">
            <Form.Label>Current Password</Form.Label>
            <Form.Control
              type="password"
              name="oldPassword"
              placeholder="Enter current password"
              value={fields.oldPassword}
              onChange={handleFieldChange}
              required
            />
          </Form.Group>

          <Form.Group controlId="password">
            <Form.Label>New Password</Form.Label>
            <Form.Control
              type="password"
              name="password"
              placeholder="Enter new password"
              value={fields.password}
              onChange={handleFieldChange}
              required
              minLength={8}
            />
          </Form.Group>

          <Form.Group controlId="confirmPassword">
            <Form.Label>Confirm New Password</Form.Label>
            <Form.Control
              type="password"
              name="confirmPassword"
              placeholder="Confirm new password"
              value={fields.confirmPassword}
              onChange={handleFieldChange}
              required
              minLength={8}
            />
            {fields.confirmPassword.length > 0 &&
              fields.password !== fields.confirmPassword && (
                <Form.Text className="text-danger">
                  Passwords do not match.
                </Form.Text>
              )}
          </Form.Group>

          <LoaderButton
            block
            type="submit"
            size="lg"
            isLoading={isChanging}
            disabled={!validateForm()}
            className="auth-submit-btn"
          >
            Change Password
          </LoaderButton>
        </Form>
      </div>
    </div>
  );
}
