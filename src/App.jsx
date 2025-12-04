import { useState } from 'react'
import './App.css'
import { createBrowserRouter, createRoutesFromElements, Navigate, Route, RouterProvider } from 'react-router-dom'
import Root from './components/Root'
import ContactsPage from './containers/ContactsPage'
import AppointmentsPage from './containers/AppointmentsPage'


function App(){
  const [contacts, setContacts] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const router = createBrowserRouter(createRoutesFromElements(
    <Route path='/' element={ <Root />}>
      <Route index element={<Navigate to="/contacts" />} replace/>
      <Route path='contacts' element={<ContactsPage contacts={contacts} setContacts={setContacts}/>}/>
      <Route path='appointments' element={<AppointmentsPage  contacts={contacts} appointments={appointments} setAppointments={setAppointments}/>} />
    </Route>
  ))


  return(
    <RouterProvider router = {router} />
  )
}
export default App
