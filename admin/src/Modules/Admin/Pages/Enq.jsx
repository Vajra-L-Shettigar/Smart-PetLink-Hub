import React,{useState} from 'react'
import Forms from '../Component/Forms'
import Sidebar from '../Component/Sidebar';
import Enquiry from '../Component/enquiry';

export default function Enq() {
          const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
    
  return (
    <div>
        <Enquiry/>
                       <Sidebar
                                  isCollapsed={isSidebarCollapsed} 
                                  toggleSidebar={() => setIsSidebarCollapsed(!isSidebarCollapsed)} 
                                  />
      
    </div>
  )
}
