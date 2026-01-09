import { useState } from 'react'
import {BrowserRouter, Routes, Route} from "react-router-dom";
import Login from './pages/Login'
import Register from './pages/Register';
import Home from './pages/Home';
import './App.css'

function App() {

  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
