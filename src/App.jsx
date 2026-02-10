import React from 'react'
import Home from './page/Home'
import Navbar from './component/Navbar';
import Footer from './component/Footer';
import { Route, Routes } from 'react-router-dom';
import Register from './page/Register';
import Login from './page/Login';

const App = () => {
  return (
    <div  className=' relative min-h-screen bg-[#111724]'>
       <Navbar />
      <Routes>
        <Route path = "/" element={<Home/>}/>
        <Route path = "/register" element={<Register/>}/>
        <Route path = "/login" element={<Login/>}/>
      </Routes>
      <Footer/>
     
    </div>
  )
}

export default App