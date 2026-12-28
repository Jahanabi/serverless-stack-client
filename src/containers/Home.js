
import React, { useState, useEffect } from "react";
import ListGroup from "react-bootstrap/ListGroup";
import { useHistory } from "react-router-dom";
import { useAppContext } from "../libs/contextLib";
import { onError } from "../libs/errorLib";
import { BsPencilSquare } from "react-icons/bs";
import { API } from "aws-amplify";
import { Link } from "react-router-dom";
import "./Home.css";

export default function Home() {
  const history = useHistory();

  const [notes, setNotes] = useState([]);
  const { isAuthenticated } = useAppContext();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function onLoad() {
      if (!isAuthenticated) {
        setIsLoading(false);
        return;
      }

      try {
        const notes = await loadNotes();
        setNotes(notes);
      } catch (e) {
        onError(e);
      }

      setIsLoading(false);
    }

    onLoad();
  }, [isAuthenticated]);

  function loadNotes() {
    return API.get("notes", "/notes");
  }

  function renderNotesList(notes) {
    return (
      <>
        <ListGroup.Item
          action
          onClick={() => history.push("/notes/new")}
          className="py-3 text-nowrap text-truncate"
        >
          <BsPencilSquare size={17} />
          <span className="ml-2 font-weight-bold">
            Create a new note
          </span>
        </ListGroup.Item>

        {notes.map(({ noteId, content, createdAt }) => (
          <ListGroup.Item
            key={noteId}
            action
            onClick={() => history.push(`/notes/${noteId}`)}
          >
            <span className="font-weight-bold">
              {content.trim().split("\n")[0]}
            </span>
            <br />
            <span className="text-muted">
              Created: {new Date(createdAt).toLocaleString()}
            </span>
          </ListGroup.Item>
        ))}
      </>
    );
  }

function renderLander() {
  return (
    <div className="lander">
      <h1>Scratch</h1>
      <p className="text-muted">A simple note taking app</p>
      <div className="pt-3">
        <Link to="/login" className="btn btn-info btn-lg mr-3">
          Login
        </Link>
        <Link to="/signup" className="btn btn-success btn-lg">
          Signup
        </Link>
      </div>
    </div>
  );
}

  return (
    <div className="Home">
      {isAuthenticated ? renderNotesList(notes) : renderLander()}
    </div>
  );
}

