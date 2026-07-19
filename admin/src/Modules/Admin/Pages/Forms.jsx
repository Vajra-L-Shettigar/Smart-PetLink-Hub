import React,{useState} from 'react'
import Forms from '../Component/Forms'
import Sidebar from '../Component/Sidebar';
export default function AddForms() {
     const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  return (
    <div>
      <Forms/>
       <Sidebar
                  isCollapsed={isSidebarCollapsed} 
                  toggleSidebar={() => setIsSidebarCollapsed(!isSidebarCollapsed)} 
                  />
    </div>
  )
}
