import React from "react";

function ContactPicker({contacts, handleChange, value, name}){

    return(
        <select name={name} value={value} onChange={handleChange}>
            <option value="">No Contact Selected</option>
            {contacts.map((contact, index) => {
                return <option key={index} value={contact.name}>{contact.name}</option>
            })}
        </select>
    )
}

export default ContactPicker;