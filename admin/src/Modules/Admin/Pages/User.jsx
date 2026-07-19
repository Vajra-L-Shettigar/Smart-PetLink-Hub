import React,{useState} from 'react'

import Sidebar from '../Component/Sidebar';
import Manageuser from '../Component/Manageuser';

export default function User() {
     const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  return (
    <div>
      <Manageuser/>
          <Sidebar
                        isCollapsed={isSidebarCollapsed} 
                        toggleSidebar={() => setIsSidebarCollapsed(!isSidebarCollapsed)} 
                        />
    </div>
  )
}
