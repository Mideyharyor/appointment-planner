import React from "react";

function ContactForm({handleChange, handleSubmit, contactData}) {

  

    return(
       <div>
        <form onSubmit={handleSubmit}>
            <input type="text" name="name" value={contactData.name}placeholder="Enter your name" onChange={handleChange} required/>
            <input type="text" name="phoneNumber" value={contactData.phoneNumber} placeholder="Enter your phone number" onChange={handleChange} required/>
            <input type="text" name="email" value={contactData.email} placeholder="Enter your email" onChange={handleChange} required/>
            <button type="submit">Submit</button>
        </form>
       </div> 
    )
}

export default ContactForm;