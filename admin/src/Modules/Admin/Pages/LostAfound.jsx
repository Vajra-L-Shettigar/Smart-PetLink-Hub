import React,{useState} from 'react'

import Sidebar from '../Component/Sidebar';
import Manageuser from '../Component/Manageuser';
import LostFound from '../Component/LostFound';

export default function LostAfound() {
     const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  return (
    <div>
      <LostFound/>
          <Sidebar
                        isCollapsed={isSidebarCollapsed} 
                        toggleSidebar={() => setIsSidebarCollapsed(!isSidebarCollapsed)} 
                        />
    </div>
  )
}
