import React from "react";
import ContactForm from "../components/ContactForm";
import TileList from "../components/TileList";
import { useState } from "react";

function ContactsPage({contacts, setContacts}){
    const [isExisting, setIsExisting] = useState(false)
    const [contactData, setContactData] = useState({
        name: "",
        phoneNumber: "",
        email: ""
    });

    const handleChange = e => {
        const {name, value} = e.target;
        setIsExisting(false)
        setContactData(prev => {
            return {...prev, [name]:value}
        })
    };

    const handleSubmit = e => {
        e.preventDefault()

        setContacts(prev => {
            let alreadyExist = prev.some(item => item.name === contactData.name)
            
            if (alreadyExist){
                setIsExisting(true)
                return prev
            }else{
                setIsExisting(false)
                return [...prev, contactData]

                setContactData({
                    name: "",
                    phoneNumber: "",
                    email: ""
                })
            }
        });

        
    }

    return(
        <div>
            <section>
                <h2>Add Contact</h2>
                {isExisting && <h3>Contact exists</h3>}
                <ContactForm handleChange={handleChange} handleSubmit={handleSubmit} contactData={contactData}/>
                
            </section>
            <hr />
            <section>
                <h2>Contacts</h2>
                <TileList contacts={contacts}/>
            </section>
        </div>
    );
};

export default ContactsPage