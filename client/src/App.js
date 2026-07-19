import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Home from './page/Home';
import About from './page/About';
import Header from './component/Header';
import Footer from './component/Footer';
import Login from './page/Login';
import Registration from './page/Registration';
import Service from './page/Service';
import Adopt from './page/Adopt';
import Contact from './page/Contact';
import Gallery from './page/Gallery';
import AdoptionSingle from './page/AdoptionSingle';
import Status from './page/Status';
import Blog from './page/Blog';
import Veterinary from './page/Veterinary';
import Vetsingle from './page/Vetsingle';
import LostFound from './page/Lost&Found';


function AppContent() {

  const location = useLocation();
  const noAppbarRoutes = ['/reg', '/login'];
  const noFooterRoutes = ['/reg', '/login'];
  
  return (
    <div>
       {!noAppbarRoutes.includes(location.pathname) && <Header />}
      <Routes>
     
     <Route path='/' element={<Home/>} />
     <Route path='/about' element={<About/>} />
     <Route path='/login' element={<Login/>} />
     <Route path='/reg' element={<Registration/>} />
     <Route path='/service' element={<Service/>} />
     <Route path='/adopt' element={<Adopt/>} />
     <Route path='/contact' element={<Contact/>} />
     <Route path='/gallery' element={<Gallery/>} />
     <Route path='/adoptionsingle/:id' element={<AdoptionSingle/>} />
     <Route path='/status' element={<Status/>} />
     <Route path='/blog' element={<Blog/>} />
     <Route path='/Veterinary' element={<Veterinary/>} />
     <Route path='/vetsingle/:id' element={<Vetsingle/>} />
     <Route path='/LF' element={<LostFound/>} />


      </Routes>
    {!noFooterRoutes.includes(location.pathname) && <Footer />}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

