
import React, { useState, useEffect } from "react";
import ListGroup from "react-bootstrap/ListGroup";
import { useHistory } from "react-router-dom";
import { useAppContext } from "../libs/contextLib";
import { onError } from "../libs/errorLib";
import { BsPencilSquare } from "react-icons/bs";
import { API } from "aws-amplify";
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
      </div>
    );
  }

  function renderNotes() {
    return (
      <div className="notes">
        <h2 className="pb-3 mt-4 mb-3 border-bottom">
          Your Notes
        </h2>

        <ListGroup>
          {!isLoading && renderNotesList(notes)}
        </ListGroup>
      </div>
    );
  }

  return (
    <div className="Home">
      {isAuthenticated ? renderNotes() : renderLander()}
    </div>
  );
}
