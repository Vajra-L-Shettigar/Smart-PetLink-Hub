import React, {useState} from 'react'
import ViewTable from '../Component/ViewTable'
import Sidebar from '../Component/Sidebar';
export default function Tables() {
      const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  return (
    <div>
      <ViewTable/>
        <Sidebar
                  isCollapsed={isSidebarCollapsed} 
                  toggleSidebar={() => setIsSidebarCollapsed(!isSidebarCollapsed)} 
                  />
    </div>
  )
}
