import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import Form from "react-bootstrap/Form";
import { BsArrowLeft, BsPencil, BsCloudUpload } from "react-icons/bs";
import LoaderButton from "../components/LoaderButton";
import { onError } from "../libs/errorLib";
import config from "../config";
import { API } from "aws-amplify";
import { s3Upload } from "../libs/awsLib";
import "./NewNote.css";

export default function NewNote() {
  const file = useRef(null);
  const [content, setContent] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  function validateForm() {
    return content.length > 0;
  }

  function handleFileChange(event) {
    file.current = event.target.files[0];
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (file.current && file.current.size > config.MAX_ATTACHMENT_SIZE) {
      alert(
        `Please pick a file smaller than ${
          config.MAX_ATTACHMENT_SIZE / 1000000
        } MB.`
      );
      return;
    }

    setIsLoading(true);

    try {
      const attachment = file.current
        ? await s3Upload(file.current)
        : null;

      await createNote({ content, attachment });

      window.location.assign("/");
    } catch (e) {
      onError(e);
      setIsLoading(false);
    }
  }

  function createNote(note) {
    return API.post("notes", "/notes", {
      body: note,
    });
  }

  return (
    <div className="NewNote">
      <Link to="/" className="back-link">
        <BsArrowLeft size={16} />
        <span>Back to Notes</span>
      </Link>

      <div className="note-editor-card">
        <div className="note-editor-header">
          <span className="editor-title-icon">
            <BsPencil size={18} />
          </span>
          <h2>Create New Note</h2>
        </div>

        <Form onSubmit={handleSubmit}>
          <Form.Group controlId="content">
            <Form.Label>Note Content</Form.Label>
            <Form.Control
              value={content}
              as="textarea"
              placeholder="Write your note here..."
              onChange={(e) => setContent(e.target.value)}
            />
          </Form.Group>

          <Form.Group controlId="file" className="attachment-group">
            <Form.Label>Attachment</Form.Label>
            <div className="upload-dropzone">
              <div className="upload-dropzone-prompt">
                <BsCloudUpload size={22} className="upload-icon" />
                <span>Select a file to attach (Max {config.MAX_ATTACHMENT_SIZE / 1000000}MB)</span>
              </div>
              <Form.Control onChange={handleFileChange} type="file" />
            </div>
          </Form.Group>

          <div className="note-editor-actions">
            <LoaderButton
              type="submit"
              size="lg"
              variant="primary"
              isLoading={isLoading}
              disabled={!validateForm()}
              className="editor-submit-btn"
            >
              Save Note
            </LoaderButton>
          </div>
        </Form>
      </div>
    </div>
  );
}
