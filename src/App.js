import React, { useState, useEffect } from "react";
import Navbar from "react-bootstrap/Navbar";
import Nav from "react-bootstrap/Nav";
import { LinkContainer } from "react-router-bootstrap";
import { Auth } from "aws-amplify";
import { useHistory, useLocation } from "react-router-dom";
import {
  BsHouseDoor,
  BsPlus,
  BsGear,
  BsBoxArrowRight,
  BsPersonFill,
  BsList,
  BsX,
} from "react-icons/bs";
import Routes from "./Routes";
import { AppContext } from "./libs/contextLib";
import { onError } from "./libs/errorLib";
import ErrorBoundary from "./components/ErrorBoundary";
import "./App.css";

function App() {
  const history = useHistory();
  const location = useLocation();

  const [isAuthenticating, setIsAuthenticating] = useState(true);
  const [isAuthenticated, userHasAuthenticated] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    onLoad();
  }, []);

  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  async function onLoad() {
    try {
      await Auth.currentSession();
      userHasAuthenticated(true);
    } catch (e) {
      if (e !== "No current user") {
        onError(e);
      }
    }

    setIsAuthenticating(false);
  }

  async function handleLogout() {
    try {
      await Auth.signOut();
      userHasAuthenticated(false);
      history.push("/login");
    } catch (e) {
      onError(e);
    }
  }

  const routesContent = (
    <ErrorBoundary>
      <AppContext.Provider value={{ isAuthenticated, userHasAuthenticated }}>
        <Routes />
      </AppContext.Provider>
    </ErrorBoundary>
  );

  if (isAuthenticating) {
    return null;
  }

  if (isAuthenticated) {
    return (
      <div className="App app-shell">
        <div className="app-bg-orb app-bg-orb-1" aria-hidden="true" />
        <div className="app-bg-orb app-bg-orb-2" aria-hidden="true" />

        {sidebarOpen && (
          <div
            className="sidebar-backdrop d-md-none"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        <aside className={`app-sidebar ${sidebarOpen ? "is-open" : ""}`}>
          <div className="sidebar-header">
            <LinkContainer to="/">
              <a className="brand-link" href="/">
                <span className="brand-badge">S</span>
                <div className="brand-text-group">
                  <span className="brand-text">Scratch</span>
                  <span className="brand-subtext">Workspace</span>
                </div>
              </a>
            </LinkContainer>
            <button
              type="button"
              className="sidebar-close-btn d-md-none"
              onClick={() => setSidebarOpen(false)}
              aria-label="Close navigation"
            >
              <BsX size={22} />
            </button>
          </div>

          <Nav className="flex-column sidebar-nav" activeKey={location.pathname}>
            <LinkContainer exact to="/">
              <Nav.Link className="sidebar-link">
                <span className="sidebar-icon-wrap">
                  <BsHouseDoor className="sidebar-icon" size={17} />
                </span>
                <span>All Notes</span>
              </Nav.Link>
            </LinkContainer>

            <LinkContainer exact to="/notes/new">
              <Nav.Link className="sidebar-link">
                <span className="sidebar-icon-wrap">
                  <BsPlus className="sidebar-icon" size={20} />
                </span>
                <span>New Note</span>
              </Nav.Link>
            </LinkContainer>

            <LinkContainer exact to="/settings">
              <Nav.Link className="sidebar-link">
                <span className="sidebar-icon-wrap">
                  <BsGear className="sidebar-icon" size={17} />
                </span>
                <span>Settings</span>
              </Nav.Link>
            </LinkContainer>

            <div className="sidebar-divider" />

            <button
              type="button"
              onClick={handleLogout}
              className="sidebar-link sidebar-logout"
            >
              <span className="sidebar-icon-wrap">
                <BsBoxArrowRight className="sidebar-icon" size={17} />
              </span>
              <span>Logout</span>
            </button>
          </Nav>

          <div className="sidebar-wave" aria-hidden="true" />
        </aside>

        <div className="app-content-wrapper">
          <header className="dashboard-topbar">
            <div className="topbar-left">
              <button
                type="button"
                className="sidebar-toggle-btn d-md-none"
                onClick={() => setSidebarOpen(!sidebarOpen)}
                aria-label="Toggle navigation"
              >
                <BsList size={22} />
              </button>
              <LinkContainer to="/">
                <a className="brand-link d-md-none" href="/">
                  <span className="brand-badge">S</span>
                  <span className="brand-text">Scratch</span>
                </a>
              </LinkContainer>
            </div>

            <div className="topbar-right">
              <div className="user-avatar-badge" title="Account">
                <BsPersonFill size={18} />
              </div>
            </div>
          </header>

          <main className="app-main">
            <div className="app-main-inner">{routesContent}</div>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="App public-shell">
      <div className="public-blob public-blob-1" aria-hidden="true" />
      <div className="public-blob public-blob-2" aria-hidden="true" />
      <div className="public-blob public-blob-3" aria-hidden="true" />

      <Navbar collapseOnSelect expand="md" className="public-navbar">
        <div className="container">
          <LinkContainer to="/">
            <Navbar.Brand className="brand-link">
              <span className="brand-badge">S</span>
              <span className="brand-text">Scratch</span>
            </Navbar.Brand>
          </LinkContainer>

          <Navbar.Toggle />

          <Navbar.Collapse className="justify-content-end">
            <Nav activeKey={location.pathname} className="align-items-md-center">
              <LinkContainer exact to="/">
                <Nav.Link className="public-nav-link">Home</Nav.Link>
              </LinkContainer>

              <Nav.Link href="/#features" className="public-nav-link">
                Features
              </Nav.Link>

              <LinkContainer to="/login">
                <Nav.Link className="public-nav-link">Login</Nav.Link>
              </LinkContainer>

              <LinkContainer to="/signup">
                <Nav.Link className="public-nav-cta">Sign Up</Nav.Link>
              </LinkContainer>
            </Nav>
          </Navbar.Collapse>
        </div>
      </Navbar>

      <main className="public-main">{routesContent}</main>
    </div>
  );
}

export default App;
