import { useEffect, useState } from "react";
import { nanoid } from "nanoid";
import ContactList from "./components/ContactList/ContactList";
import ContactForm from "./components/ContactForm/ContactForm";

const STORAGE_KEY = "contacts";

function getFromStorage() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function App() {
  const [arrContacts, setArrContacts] = useState(getFromStorage);
  const [currentContact, setCurrentContact] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(arrContacts));
  }, [arrContacts]);

  function handleSaveContact(contactData) {
    if (contactData.id) {
      const updatedContact = { ...contactData };
      const nextContacts = arrContacts.map((item) =>
        item.id === updatedContact.id ? updatedContact : item,
      );
      setArrContacts(nextContacts);
      setCurrentContact(null);
    } else {
      const newContact = {
        ...contactData,
        id: nanoid(),
      };
      const nextContacts = [...arrContacts, newContact];
      setArrContacts(nextContacts);
      setCurrentContact(null);
    }
  }

  function handleDeleteContact(id) {
    setArrContacts((prevState) =>
      prevState.filter((contact) => contact.id !== id),
    );
    setCurrentContact((prevState) => (prevState?.id === id ? null : prevState));
  }

  function handleSelectContact(id) {
    const contactToEdit = arrContacts.find((contact) => contact.id === id);
    setCurrentContact(contactToEdit ? { ...contactToEdit } : null);
  }

  function handleNewContact() {
    setCurrentContact(null);
  }

  return (
    <>
      <h1 className="page-title">Contact List</h1>
      <div className="contact-wrapper">
        <ContactList
          contacts={arrContacts}
          onDelete={handleDeleteContact}
          onSelectContact={handleSelectContact}
          onNewContact={handleNewContact}
        />

        <ContactForm
          currentContact={currentContact}
          onSave={handleSaveContact}
          onDelete={handleDeleteContact}
        />
      </div>
    </>
  );
}

export default App;
