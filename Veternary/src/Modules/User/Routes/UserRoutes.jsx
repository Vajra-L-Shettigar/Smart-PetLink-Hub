import React from 'react'
import {  Routes, Route } from "react-router-dom";
import Home from '../Pages/Home';
export default function UserRoutes() {
  return (
    <div>
       <Routes>
        <Route path='/' element={<Home/>} />
       </Routes>
    </div>
  )
}
