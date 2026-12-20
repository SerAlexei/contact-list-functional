import { useEffect, useState } from "react";

import "./ContactForm.css";

const INITIAL_STATE = {
  id: "",
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
};

function getInitialForm(currentContact) {
  if (!currentContact) {
    return { ...INITIAL_STATE };
  }

  return {
    id: currentContact.id || "",
    firstName: currentContact.firstName || "",
    lastName: currentContact.lastName || "",
    email: currentContact.email || "",
    phone: currentContact.phone || "",
  };
}

export const ContactForm = ({ currentContact, onSave, onDelete }) => {
  const [form, setForm] = useState(() => getInitialForm(currentContact));
  const currentId = currentContact?.id ?? "";
  const [prevId, setPrevId] = useState(currentId);
  if (currentId !== prevId) {
    setPrevId(currentId);
    setForm(getInitialForm(currentContact));
  }

  const isEditing = Boolean(form.id);

  const onInputChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const onDeleteContact = () => {
    onDelete(form.id);
  };

  const onFormSubmit = (event) => {
    event.preventDefault();
    const isEditing = Boolean(form.id);

    onSave({
      id: form.id,
      firstName: form.firstName,
      lastName: form.lastName,
      email: form.email,
      phone: form.phone,
    });

    if (!isEditing) {
      setForm({ ...INITIAL_STATE });
    }
  };

  const clearField = (event) => {
    const name = event.currentTarget.dataset.name;
    setForm((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  return (
    <form className="contact-form" onSubmit={onFormSubmit}>
      <div className="form-row">
        <input
          type="text"
          name="firstName"
          placeholder="First Name"
          value={form.firstName}
          onChange={onInputChange}
        />
        <button
          type="button"
          className="clear-btn"
          data-name="firstName"
          onClick={clearField}
        >
          X
        </button>
      </div>

      <div className="form-row">
        <input
          type="text"
          name="lastName"
          placeholder="Last Name"
          value={form.lastName}
          onChange={onInputChange}
        />
        <button
          type="button"
          className="clear-btn"
          data-name="lastName"
          onClick={clearField}
        >
          X
        </button>
      </div>

      <div className="form-row">
        <input
          type="text"
          name="email"
          placeholder="E-mail"
          value={form.email}
          onChange={onInputChange}
        />
        <button
          type="button"
          className="clear-btn"
          data-name="email"
          onClick={clearField}
        >
          X
        </button>
      </div>

      <div className="form-row">
        <input
          type="text"
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={onInputChange}
        />
        <button
          type="button"
          className="clear-btn"
          data-name="phone"
          onClick={clearField}
        >
          X
        </button>
      </div>

      <button className="btn">Save</button>
      {isEditing && (
        <button type="button" className="btn" onClick={onDeleteContact}>
          Delete
        </button>
      )}
    </form>
  );
};

export default ContactForm;
