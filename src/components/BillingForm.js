
import React, { useState } from "react";
import Form from "react-bootstrap/Form";
import LoaderButton from "./LoaderButton";
import { useFormFields } from "../libs/hooksLib";
import "./BillingForm.css";

export default function BillingForm({ isLoading = false }) {
  const [fields, handleFieldChange] = useFormFields({
    name: "",
    storage: ""
  });

  const [isProcessing, setIsProcessing] = useState(false);

  function validateForm() {
    return (
      fields.name.trim() !== "" &&
      fields.storage !== "" &&
      Number(fields.storage) > 0
    );
  }

  function handleSubmitClick(event) {
    event.preventDefault();
    setIsProcessing(true);

    // Payment is not connected yet.
    setIsProcessing(false);
  }

  return (
    <Form className="BillingForm" onSubmit={handleSubmitClick}>
      <Form.Group size="lg" controlId="storage">
        <Form.Label>Storage</Form.Label>
        <Form.Control
          min="1"
          type="number"
          value={fields.storage}
          onChange={handleFieldChange}
          placeholder="Number of notes to store"
        />
      </Form.Group>

      <hr />

      <Form.Group size="lg" controlId="name">
        <Form.Label>Cardholder's name</Form.Label>
        <Form.Control
          type="text"
          value={fields.name}
          onChange={handleFieldChange}
          placeholder="Name on the card"
        />
      </Form.Group>

      <Form.Group>
        <Form.Label>Credit Card Info</Form.Label>
        <div className="card-field text-muted">
          Stripe card input will be available after payment integration.
        </div>
      </Form.Group>

      <LoaderButton
        block
        size="lg"
        type="submit"
        isLoading={isLoading || isProcessing}
        disabled={!validateForm() || true}
      >
        Purchase
      </LoaderButton>
    </Form>
  );
}
