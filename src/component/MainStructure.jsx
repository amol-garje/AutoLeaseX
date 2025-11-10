
import Header from './Header';
import Footer from './Footer';
import { Outlet } from  'react-router-dom';
function MainStructure(){
    return(

        <>
            <Header/>
            <Outlet/>    {/* this is outet to load all the child componut like home  etc*/}
            <Footer/>
        </> 
    )
}

export default MainStructure;