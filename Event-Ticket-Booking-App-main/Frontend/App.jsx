import React from 'react'
import "./index.css"
import CreateBooking from './pages/CreateBooking'
import EditBooking from './pages/EditBooking'
import Home from './pages/Home'
import BookingList from './pages/BookingList'
import Login from './pages/Login'
import Register from './pages/Register'
import UserProfile from './pages/UserProfile'
import EventDetails from './pages/EventDetails'
import MenuBar from './components/MenuBar'
import Header from './components/Header'
import { Routes, Route } from 'react-router-dom'
function App() {
  return (
    <div>
      <Header />
      <MenuBar />
    
        <Routes>
          <Route path='/'element={<Home/>}></Route>
          <Route path='/login'element={<Login/>}></Route>
          <Route path='/register'element={<Register/>}></Route>
          <Route path='/profile'element={<UserProfile/>}></Route>
          <Route path='/event/:id' element={<EventDetails/>}></Route>
          <Route path='/booking-list' element={<BookingList/>}></Route>
          <Route path='/create-booking' element={<CreateBooking/>}></Route>
          <Route path='/edit-booking/:id' element={<EditBooking/>}></Route>
        </Routes>

      
    </div>
  )
}

export default App
