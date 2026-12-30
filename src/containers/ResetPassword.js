import React, { useState } from "react";
import { Auth } from "aws-amplify";
import { Link } from "react-router-dom";
import { BsArrowLeft, BsCheckCircle, BsEnvelope, BsLock } from "react-icons/bs";
import Form from "react-bootstrap/Form";
import LoaderButton from "../components/LoaderButton";
import { useFormFields } from "../libs/hooksLib";
import { onError } from "../libs/errorLib";
import "./ResetPassword.css";

export default function ResetPassword() {
  const [fields, handleFieldChange] = useFormFields({
    email: "",
    code: "",
    password: "",
    confirmPassword: ""
  });

  const [codeSent, setCodeSent] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [isConfirming, setIsConfirming] = useState(false);
  const [isSendingCode, setIsSendingCode] = useState(false);

  function validateCodeForm() {
    return fields.email.trim().length > 0;
  }

  function validateResetForm() {
    return (
      fields.code.trim().length > 0 &&
      fields.password.length >= 8 &&
      fields.password === fields.confirmPassword
    );
  }

  async function handleSendCodeClick(event) {
    event.preventDefault();
    setIsSendingCode(true);

    try {
      await Auth.forgotPassword(fields.email.trim());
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
      await Auth.forgotPasswordSubmit(
        fields.email.trim(),
        fields.code.trim(),
        fields.password
      );
      setConfirmed(true);
    } catch (error) {
      onError(error);
      setIsConfirming(false);
    }
  }

  return (
    <div className="ResetPassword">
      <div className="reset-card">
        {!confirmed ? (
          <>
            <Link to="/login" className="reset-back-link">
              <BsArrowLeft /> Back to login
            </Link>

            <div className="reset-header">
              <div className="reset-icon">
                {codeSent ? <BsLock /> : <BsEnvelope />}
              </div>
              <h2>{codeSent ? "Create new password" : "Forgot password?"}</h2>
              <p>
                {codeSent
                  ? "Enter the verification code sent to your email and choose a new password."
                  : "Enter your registered email address. We'll send you a verification code."}
              </p>
            </div>

            {!codeSent ? (
              <Form onSubmit={handleSendCodeClick}>
                <Form.Group controlId="email">
                  <Form.Label>Email address</Form.Label>
                  <Form.Control
                    autoFocus
                    type="email"
                    placeholder="you@example.com"
                    value={fields.email}
                    onChange={handleFieldChange}
                    required
                  />
                </Form.Group>

                <LoaderButton
                  block
                  size="lg"
                  type="submit"
                  isLoading={isSendingCode}
                  disabled={!validateCodeForm()}
                  className="auth-submit-btn"
                >
                  Send verification code
                </LoaderButton>
              </Form>
            ) : (
              <Form onSubmit={handleConfirmClick}>
                <Form.Group controlId="code">
                  <Form.Label>Verification code</Form.Label>
                  <Form.Control
                    autoFocus
                    type="text"
                    placeholder="Enter verification code"
                    value={fields.code}
                    onChange={handleFieldChange}
                    required
                  />
                  <Form.Text className="text-muted">
                    Check your inbox for the code sent to {fields.email}.
                  </Form.Text>
                </Form.Group>

                <Form.Group controlId="password">
                  <Form.Label>New password</Form.Label>
                  <Form.Control
                    type="password"
                    placeholder="Enter new password"
                    value={fields.password}
                    onChange={handleFieldChange}
                    required
                    minLength={8}
                  />
                </Form.Group>

                <Form.Group controlId="confirmPassword">
                  <Form.Label>Confirm new password</Form.Label>
                  <Form.Control
                    type="password"
                    placeholder="Re-enter new password"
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
                  size="lg"
                  type="submit"
                  isLoading={isConfirming}
                  disabled={!validateResetForm()}
                  className="auth-submit-btn"
                >
                  Reset password
                </LoaderButton>
              </Form>
            )}
          </>
        ) : (
          <div className="reset-success">
            <BsCheckCircle className="reset-success-icon" />
            <h2>Password reset successful!</h2>
            <p>You can now sign in using your new password.</p>
            <Link to="/login" className="reset-login-link">
              Continue to login
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
