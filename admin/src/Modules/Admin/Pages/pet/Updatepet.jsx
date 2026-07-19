import React, {useState} from 'react'
import ViewTable from '../../Component/ViewTable'
import Sidebar from '../../Component/Sidebar';
import Managepet from '../../Component/pet/Managepet';
import UpPet from '../../Component/pet/UpPet';
export default function Updatepet() {
      const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  return (
    <div>
      <UpPet/>
        <Sidebar
                  isCollapsed={isSidebarCollapsed} 
                  toggleSidebar={() => setIsSidebarCollapsed(!isSidebarCollapsed)} 
                  />
    </div>
  )
}
