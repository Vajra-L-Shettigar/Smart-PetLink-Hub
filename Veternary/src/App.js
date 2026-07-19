// Install required dependencies: npm install @mui/material @emotion/react @emotion/styled

import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AdminRoutes from "./Modules/Admin/Routes/AdminRoutes";
import Login from "./Modules/Admin/Pages/Login";
import Home from "./Modules/Admin/Pages/Home";
import Register from "./Modules/Admin/Pages/Register";
import Schedule from "./Modules/Admin/Pages/Shedules/Shedule";
import Mschedule from "./Modules/Admin/Pages/Shedules/Mschedule";
import Edit from "./Modules/Admin/Pages/Shedules/Edit";
import Profile from "./Modules/Admin/Pages/Profile";
import Appointment from "./Modules/Admin/Pages/Appointment";
import Feedback from "./Modules/Admin/Pages/Feedback"
import PatientHistory from "./Modules/Admin/Pages/PatientHistory";


function App() {
  return (
  <>
<BrowserRouter>
<Routes>
  <Route path='/' element={<Home/>} />
  <Route path='/login' element={<Login/>} />
  <Route path='/reg' element={<Register/>} />
  <Route path='/addShedule' element={<Schedule/>} />
  <Route path='/Shedule' element={<Mschedule/>} />
  <Route path='/Update/:id' element={<Edit/>} />
  <Route path='/profile' element={<Profile/>} />
  <Route path='/Appointments' element={<Appointment/>} />
  <Route path='/feedback' element={<Feedback/>} />
  <Route path='/PatientHistory' element={<PatientHistory/>} />



  </Routes>
  </BrowserRouter>
  </>
  );
}

export default App;
