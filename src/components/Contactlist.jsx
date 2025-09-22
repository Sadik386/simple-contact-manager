import React from "react";
import "./contactlist.css";

const Contactlist = ({ contacts, onDelete }) => {
  return (
    <div className="Contactlist">
      {contacts.length === 0 ? (
        <p>No contacts yet</p>
      ) : (
        contacts.map((c, index) => (
          <div key={index} className="contact-card">
            <h3>{c.name}</h3>
            <p>{c.email}</p>
            <button onClick={() => onDelete(index)}>Delete</button>
          </div>
        ))
      )}
    </div>
  );
};

export default Contactlist;
