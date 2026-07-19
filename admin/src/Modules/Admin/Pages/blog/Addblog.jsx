import React,{useState} from 'react'
import Forms from '../../Component/Forms'
import Sidebar from '../../Component/Sidebar';
import AddBlogs from '../../Component/blogs/Addblogs';

export default function Addblog() {
      const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  return (
    <div>
        <AddBlogs/>
             <Sidebar
                        isCollapsed={isSidebarCollapsed} 
                        toggleSidebar={() => setIsSidebarCollapsed(!isSidebarCollapsed)} 
                        />
    </div>
  )
}
