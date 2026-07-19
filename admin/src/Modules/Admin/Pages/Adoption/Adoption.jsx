import React,{useState} from 'react'
import Forms from '../../Component/Forms'
import Sidebar from '../../Component/Sidebar';
import AdoptionR from '../../Component/Adopt/AdoptionR';


export default function Adoption() {
       const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  return (
    <div>
     <AdoptionR/>
                   <Sidebar
                              isCollapsed={isSidebarCollapsed} 
                              toggleSidebar={() => setIsSidebarCollapsed(!isSidebarCollapsed)} 
                              />
    </div>
  )
}
