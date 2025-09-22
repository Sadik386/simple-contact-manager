import React, { useState } from "react";
import "./form.css";

const Form = ({ onAddContact }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddContact(name, email); // send to parent
    setName("");
    setEmail("");
  };

  return (
    <div className="form">
      <h2>Add Contact</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <br />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <br />
        <button type="submit">ADD</button>
      </form>
    </div>
  );
};

export default Form;
