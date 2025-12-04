import React, { useState } from "react";
import AppointmentForm from "../components/AppointmentForm";
import TileList from "../components/TileList";


function AppointmentsPage({contacts, appointments, setAppointments}){
    const [appData, setAppData] = useState({
        name: "",
        contact: "",
        date: "",
        time: ""
    })

    const handleSubmit = e => {
        e.preventDefault()

        setAppointments(prev => [...prev, appData])

        setAppData({name: "",
            contact: "",
            date: "",
            time: ""
        })
    };

    const handleChange = e => {
        const {name, value} = e.target;

        setAppData(prev => ({...prev, [name]: value}))
    }

    return(
        <div>
            <section>
                <h2>Add Appointment</h2>
                <AppointmentForm contacts={contacts} appData={appData} handleChange={handleChange} handleSubmit={handleSubmit}/>
            </section>
            <hr />
            <section>
                <h2>Appointments</h2>
                <TileList contacts={appointments}/>
            </section>
        </div>
    )
};

export default AppointmentsPage