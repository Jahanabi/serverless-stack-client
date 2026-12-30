
import React, { useState } from "react";
import { Auth } from "aws-amplify";
import { Link } from "react-router-dom";
import Form from "react-bootstrap/Form";
import { BsEnvelope, BsLock } from "react-icons/bs";
import LoaderButton from "../components/LoaderButton";
import { useAppContext } from "../libs/contextLib";
import { useFormFields } from "../libs/hooksLib";
import { onError } from "../libs/errorLib";
import "./Login.css";

export default function Login() {
  const { userHasAuthenticated } = useAppContext();
  const [isLoading, setIsLoading] = useState(false);

  const [fields, handleFieldChange] = useFormFields({
    email: "",
    password: ""
  });

  function validateForm() {
    return (
      fields.email.length > 0 &&
      fields.password.length > 0
    );
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setIsLoading(true);

    try {
      await Auth.signIn(fields.email, fields.password);
      userHasAuthenticated(true);
    } catch (e) {
      onError(e);
      setIsLoading(false);
    }
  }

  function handleGoogleLogin() {
    Auth.federatedSignIn({ provider: "Google" });
  }

  return (
    <div className="Login">
      <div className="auth-card">
        <div className="auth-card-accent" aria-hidden="true" />

        <div className="auth-header">
          <div className="auth-icon-halo">
            <BsLock size={22} />
          </div>

          <h2>Welcome back</h2>
          <p>Sign in to access your Scratch workspace</p>
        </div>

        <Form onSubmit={handleSubmit}>
          <Form.Group size="lg" controlId="email">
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

          <Form.Group size="lg" controlId="password">
            <Form.Label>Password</Form.Label>

            <div className="input-icon-group">
              <span className="input-icon-prefix">
                <BsLock size={16} />
              </span>

              <Form.Control
                type="password"
                placeholder="Enter your password"
                value={fields.password}
                onChange={handleFieldChange}
              />
            </div>
          </Form.Group>

          <div className="forgot-password-link">
            <Link to="/login/reset">
              Forgot password?
            </Link>
          </div>

          <LoaderButton
            block
            size="lg"
            type="submit"
            isLoading={isLoading}
            disabled={!validateForm()}
            className="auth-submit-btn"
          >
            Login
          </LoaderButton>
        </Form>

        <div className="auth-divider">
          <span>OR</span>
        </div>

        <button
          type="button"
          className="google-login-btn"
          onClick={handleGoogleLogin}
        >
          <img
            src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
            alt="Google"
          />
          Continue with Google
        </button>
      </div>
    </div>
  );
}
