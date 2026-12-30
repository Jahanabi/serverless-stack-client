import React, { useState, useEffect } from "react";
import { useHistory, Link } from "react-router-dom";
import { useAppContext } from "../libs/contextLib";
import { onError } from "../libs/errorLib";
import {
  BsPlus,
  BsFileText,
  BsCalendar,
  BsPencil,
  BsPencilSquare,
  BsTrash,
  BsFolder,
  BsBook,
  BsLightning,
  BsCheckCircle,
  BsStar,
  BsHeart,
  BsLock,
  BsHouseDoor,
  BsGear,
  BsBoxArrowRight,
  BsArrowRight,
} from "react-icons/bs";
import { API } from "aws-amplify";
import "./Home.css";

const CARD_THEMES = [
  { icon: BsFileText, badge: "badge-purple", card: "card-pastel-purple" },
  { icon: BsFolder, badge: "badge-indigo", card: "card-pastel-indigo" },
  { icon: BsLightning, badge: "badge-amber", card: "card-pastel-amber" },
  { icon: BsCheckCircle, badge: "badge-blue", card: "card-pastel-blue" },
  { icon: BsStar, badge: "badge-gold", card: "card-pastel-gold" },
  { icon: BsHeart, badge: "badge-pink", card: "card-pastel-pink" },
  { icon: BsBook, badge: "badge-teal", card: "card-pastel-teal" },
];

export default function Home() {
  const history = useHistory();

  const [notes, setNotes] = useState([]);
  const { isAuthenticated } = useAppContext();

  useEffect(() => {
    async function onLoad() {
      if (!isAuthenticated) {
        return;
      }

      try {
        const notes = await loadNotes();
        setNotes(notes);
      } catch (e) {
        onError(e);
      }
    }

    onLoad();
  }, [isAuthenticated]);

  function loadNotes() {
    return API.get("notes", "/notes");
  }

  async function handleDeleteNote(event, noteId) {
    event.stopPropagation();

    const confirmed = window.confirm(
      "Are you sure you want to delete this note?"
    );

    if (!confirmed) {
      return;
    }

    try {
      await API.del("notes", `/notes/${noteId}`);
      const updatedNotes = await loadNotes();
      setNotes(updatedNotes);
    } catch (e) {
      onError(e);
    }
  }

  function renderNotesList(notes) {
    return (
      <div className="dashboard-container">
        <div className="dashboard-hero">
          <div className="hero-decor hero-decor-1" aria-hidden="true" />
          <div className="hero-decor hero-decor-2" aria-hidden="true" />

          <div className="hero-content">
            <h1 className="dashboard-title">Welcome back! 👋</h1>
            <p className="dashboard-subtitle">
              Here are your notes &middot; {notes.length}{" "}
              {notes.length === 1 ? "note" : "notes"} in your workspace
            </p>
          </div>

          <button
            type="button"
            onClick={() => history.push("/notes/new")}
            className="btn hero-create-btn"
          >
            <BsPlus size={21} />
            <span>Create Note</span>
          </button>
        </div>

        {notes.length === 0 ? (
          <div
            className="empty-notes-card"
            onClick={() => history.push("/notes/new")}
          >
            <div className="empty-notes-icon">
              <BsFileText size={30} />
            </div>
            <h3>No notes yet</h3>
            <p>Click here to create your first note and get started.</p>
          </div>
        ) : (
          <div className="notes-grid">
            {notes.map(({ noteId, content, createdAt }, index) => {
              const lines = content.trim().split("\n");
              const title = lines[0];
              const preview = lines.slice(1).join(" ").trim();
              const theme = CARD_THEMES[index % CARD_THEMES.length];
              const BadgeIcon = theme.icon;

              return (
                <div
                  key={noteId}
                  className={`note-card ${theme.card}`}
                  onClick={() => history.push(`/notes/${noteId}`)}
                >
                  <div className="note-card-body">
                    <div className="note-card-top">
                      <span className={`note-card-icon ${theme.badge}`}>
                        <BadgeIcon size={16} />
                      </span>
                      <h3 className="note-card-title">{title}</h3>
                    </div>
                    {preview && <p className="note-card-preview">{preview}</p>}
                  </div>

                  <div className="note-card-footer">
                    <span className="note-card-date">
                      <BsCalendar size={12} />
                      <span>
                        {new Date(createdAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                    </span>

                    <div className="note-card-actions">
                      <button
                        type="button"
                        className="card-action-btn edit-action"
                        title="Edit note"
                        aria-label="Edit note"
                        onClick={(e) => {
                          e.stopPropagation();
                          history.push(`/notes/${noteId}`);
                        }}
                      >
                        <BsPencil size={14} />
                      </button>
                      <button
                        type="button"
                        className="card-action-btn delete-action"
                        title="Delete note"
                        aria-label="Delete note"
                        onClick={(e) => handleDeleteNote(e, noteId)}
                      >
                        <BsTrash size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  function renderLander() {
    return (
      <div className="landing-page">
        {/* Hero Section */}
        <section className="landing-hero">
          <div className="landing-hero-orb orb-a" aria-hidden="true" />
          <div className="landing-hero-orb orb-b" aria-hidden="true" />
          <div className="landing-hero-ring" aria-hidden="true" />

          <div className="container landing-hero-inner">
            <h1 className="landing-hero-title">
              Your Ideas Deserve a Beautiful Space.
            </h1>
            <p className="landing-hero-subtitle">
              Capture your thoughts, organize your notes and keep everything in
              one secure place.
            </p>
            <div className="landing-hero-actions">
              <Link to="/signup" className="btn landing-btn-primary">
                <span>Get Started</span>
                <BsArrowRight size={17} />
              </Link>
              <a href="#features" className="btn landing-btn-secondary">
                Explore Features
              </a>
            </div>
          </div>
        </section>

        {/* Product Preview Section */}
        <section className="landing-preview-section">
          <div className="container">
            <div className="preview-window">
              <div className="preview-window-bar">
                <div className="preview-dots">
                  <span className="dot-red" />
                  <span className="dot-yellow" />
                  <span className="dot-green" />
                </div>
                <div className="preview-url">scratch.app</div>
                <div className="preview-spacer" />
              </div>

              <div className="preview-app-body">
                <div className="preview-sidebar">
                  <div className="preview-brand">
                    <span className="preview-brand-badge">S</span>
                    <span>Scratch</span>
                  </div>
                  <div className="preview-nav-item is-active">
                    <BsHouseDoor size={14} />
                    <span>All Notes</span>
                  </div>
                  <div className="preview-nav-item">
                    <BsPlus size={16} />
                    <span>New Note</span>
                  </div>
                  <div className="preview-nav-item">
                    <BsGear size={14} />
                    <span>Settings</span>
                  </div>
                  <div className="preview-nav-item preview-nav-logout">
                    <BsBoxArrowRight size={14} />
                    <span>Logout</span>
                  </div>
                </div>

                <div className="preview-main">
                  <div className="preview-banner">
                    <div>
                      <div className="preview-banner-title">Welcome back! 👋</div>
                      <div className="preview-banner-sub">Here are your notes</div>
                    </div>
                    <span className="preview-create-pill">+ Create Note</span>
                  </div>

                  <div className="preview-cards-grid">
                    <div className="preview-note-card preview-pastel-1">
                      <div className="preview-card-head">
                        <span className="preview-card-icon badge-purple">
                          <BsFileText size={12} />
                        </span>
                        <span className="preview-card-title">Study Plan</span>
                      </div>
                      <p className="preview-card-text">
                        Prepare for upcoming exams and review key chapters.
                      </p>
                      <div className="preview-card-foot">Dec 29, 2026</div>
                    </div>

                    <div className="preview-note-card preview-pastel-2">
                      <div className="preview-card-head">
                        <span className="preview-card-icon badge-indigo">
                          <BsFolder size={12} />
                        </span>
                        <span className="preview-card-title">Project Ideas</span>
                      </div>
                      <p className="preview-card-text">
                        Build a serverless notes workspace with cloud sync.
                      </p>
                      <div className="preview-card-foot">Dec 28, 2026</div>
                    </div>

                    <div className="preview-note-card preview-pastel-3">
                      <div className="preview-card-head">
                        <span className="preview-card-icon badge-amber">
                          <BsLightning size={12} />
                        </span>
                        <span className="preview-card-title">Learning Goals</span>
                      </div>
                      <p className="preview-card-text">
                        Master React, AWS serverless, and system design.
                      </p>
                      <div className="preview-card-foot">Dec 27, 2026</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="landing-features">
          <div className="container">
            <div className="section-heading">
              <span className="section-eyebrow">Features</span>
              <h2>Built for clarity and speed</h2>
              <p>
                Everything you need to capture ideas, attach files, and keep
                your notes organized effortlessly.
              </p>
            </div>

            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon-box feature-icon-purple">
                  <BsPencilSquare size={24} />
                </div>
                <h3>Create Notes</h3>
                <p>
                  Capture thoughts in a distraction-free editor and attach
                  documents or images to any note in seconds.
                </p>
              </div>

              <div className="feature-card">
                <div className="feature-icon-box feature-icon-indigo">
                  <BsFolder size={24} />
                </div>
                <h3>Organize Ideas</h3>
                <p>
                  View your entire workspace in a clean, scannable card grid
                  with instant access to edit or manage every note.
                </p>
              </div>

              <div className="feature-card">
                <div className="feature-icon-box feature-icon-violet">
                  <BsLock size={24} />
                </div>
                <h3>Secure Storage</h3>
                <p>
                  Your notes and attachments are protected with AWS Cognito
                  authentication and encrypted serverless cloud storage.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action Section */}
        <section className="landing-cta-section">
          <div className="container">
            <div className="landing-cta-card">
              <div className="cta-glow cta-glow-1" aria-hidden="true" />
              <div className="cta-glow cta-glow-2" aria-hidden="true" />

              <h2>Ready to start writing?</h2>
              <p>
                Create your free Scratch account and keep your notes organized
                from anywhere.
              </p>
              <div className="landing-cta-actions">
                <Link to="/signup" className="btn landing-btn-primary">
                  <span>Get Started</span>
                  <BsArrowRight size={17} />
                </Link>
                <Link to="/login" className="btn landing-btn-secondary">
                  Login
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="landing-footer">
          <div className="container footer-inner">
            <div className="footer-brand">
              <span className="brand-badge">S</span>
              <span className="brand-text">Scratch</span>
            </div>

            <div className="footer-links">
              <Link to="/">Home</Link>
              <a href="#features">Features</a>
              <Link to="/login">Login</Link>
              <Link to="/signup">Sign Up</Link>
            </div>

            <div className="footer-copy">
              &copy; {new Date().getFullYear()} Scratch Notes. All rights reserved.
            </div>
          </div>
        </footer>
      </div>
    );
  }

  return (
    <div className="Home">
      {isAuthenticated ? renderNotesList(notes) : renderLander()}
    </div>
  );
}
