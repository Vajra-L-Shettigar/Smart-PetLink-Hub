import React, {useState} from 'react'
import ViewTable from '../../Component/ViewTable'
import Sidebar from '../../Component/Sidebar';
import Managepet from '../../Component/pet/Managepet';
export default function Mpet() {
      const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  return (
    <div>
      <Managepet/>
        <Sidebar
                  isCollapsed={isSidebarCollapsed} 
                  toggleSidebar={() => setIsSidebarCollapsed(!isSidebarCollapsed)} 
                  />
    </div>
  )
}
