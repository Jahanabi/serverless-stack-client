
import React, { useState } from "react";
import Form from "react-bootstrap/Form";
import {
  BsEnvelope,
  BsLock,
  BsPersonPlus,
} from "react-icons/bs";
import LoaderButton from "../components/LoaderButton";
import { useAppContext } from "../libs/contextLib";
import { useFormFields } from "../libs/hooksLib";
import { onError } from "../libs/errorLib";
import { Auth } from "aws-amplify";
import "./Signup.css";

export default function Signup() {
  const [fields, handleFieldChange] = useFormFields({
    email: "",
    password: "",
    confirmPassword: "",
    confirmationCode: "",
  });

  const [newUser, setNewUser] = useState(null);
  const { userHasAuthenticated } = useAppContext();
  const [isLoading, setIsLoading] = useState(false);

  function validateForm() {
    return (
      fields.email.length > 0 &&
      fields.password.length > 0 &&
      fields.password === fields.confirmPassword
    );
  }

  function validateConfirmationForm() {
    return fields.confirmationCode.length > 0;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setIsLoading(true);

    try {
      const newUser = await Auth.signUp({
        username: fields.email,
        password: fields.password,
      });

      setIsLoading(false);
      setNewUser(newUser);
    } catch (e) {
      onError(e);
      setIsLoading(false);
    }
  }

  async function handleConfirmationSubmit(event) {
    event.preventDefault();
    setIsLoading(true);

    try {
      await Auth.confirmSignUp(
        fields.email,
        fields.confirmationCode
      );

      await Auth.signIn(fields.email, fields.password);

      userHasAuthenticated(true);
      window.location.assign("/");
    } catch (e) {
      onError(e);
      setIsLoading(false);
    }
  }

  function handleGoogleSignup() {
    Auth.federatedSignIn({
      provider: "Google",
    });
  }

  function renderConfirmationForm() {
    return (
      <div className="auth-card">
        <div className="auth-card-accent" aria-hidden="true" />

        <div className="auth-header">
          <div className="auth-icon-halo">
            <BsEnvelope size={22} />
          </div>

          <h2>Verify your email</h2>
          <p>Enter the confirmation code sent to your inbox</p>
        </div>

        <Form onSubmit={handleConfirmationSubmit}>
          <Form.Group controlId="confirmationCode" size="lg">
            <Form.Label>Confirmation Code</Form.Label>

            <Form.Control
              autoFocus
              type="tel"
              placeholder="Enter 6-digit code"
              onChange={handleFieldChange}
              value={fields.confirmationCode}
            />

            <Form.Text muted>
              Please check your email for the code.
            </Form.Text>
          </Form.Group>

          <LoaderButton
            block
            size="lg"
            type="submit"
            variant="primary"
            isLoading={isLoading}
            disabled={!validateConfirmationForm()}
            className="auth-submit-btn"
          >
            Verify
          </LoaderButton>
        </Form>
      </div>
    );
  }

  function renderForm() {
    return (
      <div className="auth-card">
        <div className="auth-card-accent" aria-hidden="true" />

        <div className="auth-header">
          <div className="auth-icon-halo">
            <BsPersonPlus size={22} />
          </div>

          <h2>Create your account</h2>
          <p>Start organizing your notes with Scratch</p>
        </div>

        <Form onSubmit={handleSubmit}>
          <Form.Group controlId="email" size="lg">
            <Form.Label>Email</Form.Label>

            <div className="input-icon-group">
              <span className="input-icon-prefix">
                <BsEnvelope size={16} />
              </span>

              <Form.Control
                autoFocus
                type="email"
                placeholder="you@example.com"
                value={fields.email}
                onChange={handleFieldChange}
              />
            </div>
          </Form.Group>

          <Form.Group controlId="password" size="lg">
            <Form.Label>Password</Form.Label>

            <div className="input-icon-group">
              <span className="input-icon-prefix">
                <BsLock size={16} />
              </span>

              <Form.Control
                type="password"
                placeholder="Create a password"
                value={fields.password}
                onChange={handleFieldChange}
              />
            </div>
          </Form.Group>

          <Form.Group controlId="confirmPassword" size="lg">
            <Form.Label>Confirm Password</Form.Label>

            <div className="input-icon-group">
              <span className="input-icon-prefix">
                <BsLock size={16} />
              </span>

              <Form.Control
                type="password"
                placeholder="Confirm your password"
                onChange={handleFieldChange}
                value={fields.confirmPassword}
              />
            </div>
          </Form.Group>

          <LoaderButton
            block
            size="lg"
            type="submit"
            variant="primary"
            isLoading={isLoading}
            disabled={!validateForm()}
            className="auth-submit-btn"
          >
            Signup
          </LoaderButton>
        </Form>

        <div className="signup-divider">
          <span>OR</span>
        </div>

        <button
          type="button"
          className="signup-google-btn"
          onClick={handleGoogleSignup}
        >
          <img
            src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
            alt="Google"
          />
          Sign up with Google
        </button>
      </div>
    );
  }

  return (
    <div className="Signup">
      {newUser === null
        ? renderForm()
        : renderConfirmationForm()}
    </div>
  );
}
