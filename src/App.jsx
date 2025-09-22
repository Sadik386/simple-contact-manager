import React, { useState } from "react";
import "./App.css";
import Form from "./components/form";
import Contactlist from "./components/Contactlist";

function App() {
  const [contacts, setContacts] = useState([]);

  const addContact = (name, email) => {
    if (!name || !email) return;
    setContacts([...contacts, { name, email }]);
  };

  const handleDelete = (index) => {
    setContacts(contacts.filter((_, i) => i !== index));
  };

  return (
    <div className="App">

      {/* Pass function to Form */}
      <Form onAddContact={addContact} />

      {/* Pass contacts + delete function to Contactlist */}
      <Contactlist contacts={contacts} onDelete={handleDelete} />
    </div>
  );
}

export default App;
