import {Route , Routes} from 'react-router-dom';
import AboutUs from '../component/AboutUs.jsx';
import ContactUs from '../component/ContactUs.jsx';
import OurServices from '../component/OurServices.jsx';
import Register from '../component/Register.jsx';
import Login from '../component/Login.jsx';
import Home from '../component/Home.jsx';
import MainStructure from '../component/MainStructure.jsx';

// import Header from '../component/Header';
// import Footer from './Footer';
// import { Outlet } from  'react-router-dom';
// import MainStructure from '../component/MainStructure.jsx';
function Routesd(){
     return(
         <Routes>
            <Route path='/' element={<MainStructure/>}>
            <Route index element={<Home/>}/>
            <Route path='login' element={<Login/>}/>
            <Route path='register' element={<Register/>}/>
            <Route path='ourServices' element={<OurServices/>}/>
            <Route path='contactUs' element={<ContactUs/>}/>
            <Route path='aboutUs' element={<AboutUs/>}/>
            </Route>
       </Routes>
     )
}

export default Routesd;