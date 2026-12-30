import React, { useRef, useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { API, Storage } from "aws-amplify";
import { BsArrowLeft, BsPencil, BsCloudUpload, BsTrash, BsPaperclip } from "react-icons/bs";
import { onError } from "../libs/errorLib";
import Form from "react-bootstrap/Form";
import LoaderButton from "../components/LoaderButton";
import config from "../config";
import { s3Upload } from "../libs/awsLib";
import "./Notes.css";

export default function Notes() {
  const file = useRef(null);
  const { id } = useParams();
  const [note, setNote] = useState(null);
  const [content, setContent] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    function loadNote() {
      return API.get("notes", `/notes/${id}`);
    }

    async function onLoad() {
      try {
        const note = await loadNote();
        const { content, attachment } = note;

        if (attachment) {
          note.attachmentURL = await Storage.vault.get(attachment);
        }

        setContent(content);
        setNote(note);
      } catch (e) {
        onError(e);
      }
    }

    onLoad();
  }, [id]);

  function validateForm() {
    return content.length > 0;
  }

  function formatFilename(str) {
    return str.replace(/^\w+-/, "");
  }

  function handleFileChange(event) {
    file.current = event.target.files[0];
  }

  function saveNote(note) {
    return API.put("notes", `/notes/${id}`, {
      body: note
    });
  }

  async function handleSubmit(event) {
    let attachment;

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
      if (file.current) {
        attachment = await s3Upload(file.current);
      }

      await saveNote({
        content,
        attachment: attachment || note.attachment
      });

      window.location.assign("/");
    } catch (e) {
      onError(e);
      setIsLoading(false);
    }
  }

  function deleteNote() {
    return API.del("notes", `/notes/${id}`);
  }

  async function handleDelete(event) {
    event.preventDefault();

    const confirmed = window.confirm(
      "Are you sure you want to delete this note?"
    );

    if (!confirmed) {
      return;
    }

    setIsDeleting(true);

    try {
      await deleteNote();
      window.location.assign("/");
    } catch (e) {
      onError(e);
      setIsDeleting(false);
    }
  }

  return (
    <div className="Notes">
      <Link to="/" className="back-link">
        <BsArrowLeft size={16} />
        <span>Back to Notes</span>
      </Link>

      {note && (
        <div className="note-editor-card">
          <div className="note-editor-header">
            <span className="editor-title-icon">
              <BsPencil size={18} />
            </span>
            <h2>Edit Note</h2>
          </div>

          <Form onSubmit={handleSubmit}>
            <Form.Group controlId="content">
              <Form.Label>Note Content</Form.Label>
              <Form.Control
                as="textarea"
                value={content}
                placeholder="Write your note here..."
                onChange={(e) => setContent(e.target.value)}
              />
            </Form.Group>

            <Form.Group controlId="file" className="attachment-group">
              <Form.Label>Attachment</Form.Label>

              {note.attachment && (
                <div className="existing-attachment">
                  <a
                    target="_blank"
                    rel="noopener noreferrer"
                    href={note.attachmentURL}
                    className="attachment-pill"
                  >
                    <BsPaperclip size={15} />
                    <span>{formatFilename(note.attachment)}</span>
                  </a>
                </div>
              )}

              <div className="upload-dropzone">
                <div className="upload-dropzone-prompt">
                  <BsCloudUpload size={22} className="upload-icon" />
                  <span>Replace or upload attachment (Max {config.MAX_ATTACHMENT_SIZE / 1000000}MB)</span>
                </div>
                <Form.Control onChange={handleFileChange} type="file" />
              </div>
            </Form.Group>

            <div className="note-editor-actions">
              <LoaderButton
                size="lg"
                type="submit"
                isLoading={isLoading}
                disabled={!validateForm()}
                className="editor-save-btn"
              >
                Save Note
              </LoaderButton>

              <LoaderButton
                size="lg"
                variant="danger"
                onClick={handleDelete}
                isLoading={isDeleting}
                className="editor-delete-btn"
              >
                <BsTrash size={16} className="mr-2" />
                Delete
              </LoaderButton>
            </div>
          </Form>
        </div>
      )}
    </div>
  );
}
