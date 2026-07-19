import React from 'react'

import { Routes, Route } from 'react-router-dom'
import Home from '../Pages/Home'

import Tables from '../Pages/Tables'
import Forms from '../Component/Forms'
import AddForms from '../Pages/Forms'



export default function AdminRoute() {
 
  return (
    <div>

<Routes>
    <Route path='/' element={<Home/>} />
    <Route path='/view' element={<Tables/>} />
    <Route path='/form' element={<AddForms/>} />

   

</Routes>
    
      
    </div>
  )
}
