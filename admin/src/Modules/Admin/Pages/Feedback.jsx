import React,{useState} from 'react'
import Forms from '../Component/Forms'
import Sidebar from '../Component/Sidebar';
import Feedbacks from '../Component/Feedback';
export default function Feedback() {
      const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  return (
    <div>
       <Feedbacks/>
                <Sidebar
                            isCollapsed={isSidebarCollapsed} 
                            toggleSidebar={() => setIsSidebarCollapsed(!isSidebarCollapsed)} 
                            />
      
    </div>
  )
}
