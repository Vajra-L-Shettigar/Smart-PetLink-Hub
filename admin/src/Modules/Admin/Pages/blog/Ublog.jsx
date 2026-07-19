import React,{useState} from 'react'
import Forms from '../../Component/Forms'
import Sidebar from '../../Component/Sidebar';
import UpBlogs from '../../Component/blogs/Upblogs';


export default function Ublog() {
      const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  return (
    <div>
      <UpBlogs/>
             <Sidebar
                        isCollapsed={isSidebarCollapsed} 
                        toggleSidebar={() => setIsSidebarCollapsed(!isSidebarCollapsed)} 
                        />
    </div>
  )
}
