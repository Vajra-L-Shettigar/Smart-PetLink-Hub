import React,{useState} from 'react'
import Forms from '../../Component/Forms'
import Sidebar from '../../Component/Sidebar';
import Addpet1 from '../../Component/pet/Addpet';
export default function Addpet() {
     const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  return (
    <div>
     <Addpet1/>
       <Sidebar
                  isCollapsed={isSidebarCollapsed} 
                  toggleSidebar={() => setIsSidebarCollapsed(!isSidebarCollapsed)} 
                  />
    </div>
  )
}
