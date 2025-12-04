import React from "react";
import { NavLink, Outlet } from "react-router-dom";

function Root() {
    return(
        <>
            <nav>
                <NavLink to="/contacts">Contacts</NavLink>
                <NavLink to="/appointments">Appointments</NavLink>
            </nav>
            <Outlet />
        </>
    )
}

export default Root;