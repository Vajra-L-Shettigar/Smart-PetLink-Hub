import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AdminRoute from './Modules/Admin/Router/AdminRoute';
import Login from './Modules/Admin/Pages/Login';
import Home from './Modules/Admin/Pages/Home';
import Addpet from './Modules/Admin/Pages/pet/Addpet';
import Mpet from './Modules/Admin/Pages/pet/Mpet';
import Updatepet from './Modules/Admin/Pages/pet/Updatepet';
import Veternary from './Modules/Admin/Pages/Veternary';
import Manageuser from './Modules/Admin/Component/Manageuser';
import User from './Modules/Admin/Pages/User';
import Blog from './Modules/Admin/Pages/blog/Mblogs';
import Addblog from './Modules/Admin/Pages/blog/Addblog';
import Ublog from './Modules/Admin/Pages/blog/Ublog';
import Adoption from './Modules/Admin/Pages/Adoption/Adoption';
import Feedback from './Modules/Admin/Pages/Feedback'
// import LostAfound from './Modules/Admin/Pages/LostAfound';
import Enq from './Modules/Admin/Pages/Enq';
import PetCategory from './Modules/Admin/Component/PetCategory';
import ViewCategory from './Modules/Admin/Component/ViewCategory';
import UptCategory from './Modules/Admin/Component/UptCategory';



function App() {
 
  return (
    <div >
        <BrowserRouter>
        <Routes>
          <Route exact path='/' element={<Home/>} />
          <Route exact path='/login' element={<Login/>} />
          <Route exact path='/addpet' element={<Addpet/>} />
          <Route exact path='/mpet' element={<Mpet/>} />
          <Route exact path='/Upet/:id' element={<Updatepet/>} />
          <Route exact path='/Veternary' element={<Veternary/>} />
          <Route exact path='/user' element={<User/>} />
          <Route exact path='/blog' element={<Blog/>} />
          <Route exact path='/addblog' element={<Addblog/>} />
          <Route exact path='/upblog/:id' element={<Ublog/>} />
          <Route exact path='/adoption' element={<Adoption/>} />
          <Route exact path='/feedback' element={<Feedback/>} />
          {/* <Route exact path='/LF' element={<LostAfound/>} /> */}
          <Route exact path='/enquiry' element={<Enq/>} />
          <Route exact path='/category' element={<PetCategory/>} />
          <Route exact path='/viewcategory' element={<ViewCategory/>} />
          <Route exact path='/UptCategory/:id' element={<UptCategory/>} />



         

        </Routes>
        </BrowserRouter>
     
    </div>
  );
}

export default App;
