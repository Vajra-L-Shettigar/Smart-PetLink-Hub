import React,{useState} from 'react'

import Sidebar from '../Component/Sidebar';
import Veterinaryc from '../Component/Veternary';
export default function Veternary() {
     const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  return (
    <div>
      <Veterinaryc/>
       <Sidebar
                  isCollapsed={isSidebarCollapsed} 
                  toggleSidebar={() => setIsSidebarCollapsed(!isSidebarCollapsed)} 
                  />
    </div>
  )
}
