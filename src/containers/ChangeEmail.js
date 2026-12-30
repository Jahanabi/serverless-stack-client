
import React, { useState } from "react";
import { Auth } from "aws-amplify";
import { Link, useHistory } from "react-router-dom";
import Form from "react-bootstrap/Form";
import {
  BsArrowLeft,
  BsEnvelope,
  BsCheckCircle
} from "react-icons/bs";
import LoaderButton from "../components/LoaderButton";
import { useFormFields } from "../libs/hooksLib";
import { onError } from "../libs/errorLib";
import "./ChangeEmail.css";

export default function ChangeEmail() {
  const history = useHistory();
  const [codeSent, setCodeSent] = useState(false);
  const [isSendingCode, setIsSendingCode] = useState(false);
  const [isConfirming, setIsConfirming] = useState(false);

  const [fields, handleFieldChange] = useFormFields({
    email: "",
    code: ""
  });

  function validateEmailForm() {
    return fields.email.trim().length > 0;
  }

  function validateConfirmForm() {
    return fields.code.trim().length > 0;
  }

  async function handleUpdateClick(event) {
    event.preventDefault();
    setIsSendingCode(true);

    try {
      const user = await Auth.currentAuthenticatedUser();

      await Auth.updateUserAttributes(user, {
        email: fields.email.trim()
      });

      setCodeSent(true);
    } catch (error) {
      onError(error);
      setIsSendingCode(false);
    }
  }

  async function handleConfirmClick(event) {
    event.preventDefault();
    setIsConfirming(true);

    try {
      await Auth.verifyCurrentUserAttributeSubmit(
        "email",
        fields.code.trim()
      );

      history.push("/settings");
    } catch (error) {
      onError(error);
      setIsConfirming(false);
    }
  }

  return (
    <div className="ChangeEmail">
      <div className="change-email-card">
        <Link to="/settings" className="back-link">
          <BsArrowLeft size={16} />
          <span>Back to Settings</span>
        </Link>

        <div className="change-email-header">
          <div className="change-email-icon">
            {codeSent ? (
              <BsCheckCircle size={22} />
            ) : (
              <BsEnvelope size={22} />
            )}
          </div>

          <h2>{codeSent ? "Verify Your Email" : "Change Email"}</h2>

          <p>
            {codeSent
              ? "Enter the verification code sent to your new email address."
              : "Update the email address associated with your account."}
          </p>
        </div>

        {!codeSent ? (
          <Form onSubmit={handleUpdateClick}>
            <Form.Group controlId="email">
              <Form.Label>New Email Address</Form.Label>
              <Form.Control
                autoFocus
                type="email"
                name="email"
                placeholder="Enter your new email"
                value={fields.email}
                onChange={handleFieldChange}
                required
              />
            </Form.Group>

            <LoaderButton
              block
              type="submit"
              size="lg"
              isLoading={isSendingCode}
              disabled={!validateEmailForm()}
              className="auth-submit-btn"
            >
              Update Email
            </LoaderButton>
          </Form>
        ) : (
          <Form onSubmit={handleConfirmClick}>
            <Form.Group controlId="code">
              <Form.Label>Confirmation Code</Form.Label>
              <Form.Control
                autoFocus
                type="text"
                name="code"
                placeholder="Enter verification code"
                value={fields.code}
                onChange={handleFieldChange}
                required
              />
              <Form.Text className="text-muted">
                Check your inbox at {fields.email} for the verification code.
              </Form.Text>
            </Form.Group>

            <LoaderButton
              block
              type="submit"
              size="lg"
              isLoading={isConfirming}
              disabled={!validateConfirmForm()}
              className="auth-submit-btn"
            >
              Confirm Email
            </LoaderButton>
          </Form>
        )}
      </div>
    </div>
  );
}
