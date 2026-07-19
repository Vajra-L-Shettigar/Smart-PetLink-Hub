import React from 'react'
import {  Routes, Route } from "react-router-dom";
import Home from '../Pages/Home';
import Forms from '../Component/Forms';
import Tables from '../Component/Tables';
export default function AdminRoutes() {
  return (
    <div>
       <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/form" element={<Forms/>} />
        <Route path="/table" element={<Tables/>} />

       </Routes>
    </div>
  )
}
