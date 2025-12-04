import React from 'react'
import ContactPicker from './ContactPicker';

function AppointmentForm({contacts, appData, handleSubmit, handleChange}){
        const getTodayString = () => {
            const today = new Date();
            return today.toISOString().split("T")[0]; // YYYY-MM-DD
        };

    return(
        <div>
            <form onSubmit={handleSubmit}>
            <input type="text" name="name" value={appData.name}placeholder="Enter your name" onChange={handleChange} required/>
            <ContactPicker contacts={contacts} handleChange={handleChange} value={appData.contact} name="contact"/>
            <input type="date" name="date" min={getTodayString()}value={appData.date} placeholder="Enter desired date" onChange={handleChange} required/>
            <input type="time" name="time" value={appData.time} placeholder="Enter desired time" onChange={handleChange} required/>
            <button type="submit">Submit</button>
        </form>
        </div>
    )
}

export default AppointmentForm;