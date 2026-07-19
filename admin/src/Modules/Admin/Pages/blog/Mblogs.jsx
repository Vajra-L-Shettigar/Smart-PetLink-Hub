import React,{useState} from 'react'
import Forms from '../../Component/Forms'
import Sidebar from '../../Component/Sidebar';
import Mblogs from '../../Component/blogs/Mblogs';

export default function Blog() {
      const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  return (
    <div>
        <Mblogs/>
             <Sidebar
                        isCollapsed={isSidebarCollapsed} 
                        toggleSidebar={() => setIsSidebarCollapsed(!isSidebarCollapsed)} 
                        />
    </div>
  )
}
