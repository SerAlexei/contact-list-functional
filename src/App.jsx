import { useEffect, useState } from "react";
import ContactList from "./components/ContactList/ContactList";
import ContactForm from "./components/ContactForm/ContactForm";

import api from "./api/contact-service";


function App() {
  const [arrContacts, setArrContacts] = useState([]);
  const [currentContact, setCurrentContact] = useState(null);

  useEffect(() => {
    api.get("/").then(({ data }) => {
      if (!data) {
        setArrContacts([]);
      } else {
        setArrContacts(data);
      }
    });
  }, []);

  function handleSaveContact(contactData) {

    if (contactData.id) {
      const updatedContact = { ...contactData };
      const nextContacts = arrContacts.map((item) =>
        item.id === updatedContact.id ? updatedContact : item,
      );
      setArrContacts(nextContacts);
      setCurrentContact(null);

      api.put(`/${contactData.id}`, contactData).then(({ data }) => {
        console.log(data);
        setArrContacts((prevState) =>
          prevState.map((contact) =>
            contact.id != contactData.id ? contact : contactData,
          ),
        );
      });
    } else {
      api.post("/", contactData).then((response) => {
        const nextContacts = [...arrContacts, response.data];
        setArrContacts(nextContacts);
        setCurrentContact(null);
      });
    }
  }

  function handleDeleteContact(id) {

    api.delete(
      `/${id}`
    );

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
