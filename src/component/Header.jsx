import { Link ,NavLink } from "react-router-dom";
import React, { useState } from "react";
import { FaBars, FaTimes, FaCar } from "react-icons/fa";

function Header(){
    // return(
    //     <div>
    //         <Link to='/'>HOME</Link> <br></br>
    //         <Link to='/aboutUs'>AboutUs</Link><br></br>
    //         <Link to='/ourServices'>ourServices</Link><br></br>
    //         <Link to='/contactUs'>contactUs</Link><br></br>
    //         <Link to='/login'>Login</Link><br></br>
    //         <Link to='/register'>Register</Link>
    //     </div>
    // )

//      return (
//     <nav className="bg-blue-700 text-white shadow-md">
//       <div className="container mx-auto flex justify-between items-center px-6 py-4">
//         <h1 className="text-2xl font-bold">AutoLeaseX</h1>
//         <ul className="flex space-x-6 text-lg">
//           <li><Link to="/" className="hover:text-yellow-300">Home</Link></li>
//           <li><Link to="/aboutUs" className="hover:text-yellow-300">About Us</Link></li>
//           <li><Link to="/ourServices" className="hover:text-yellow-300">Our Services</Link></li>
//           <li><Link to='/contactUs'>contactUs</Link></li>
//           <li><Link to="/login" className="hover:text-yellow-300">Login</Link></li>
//           <li><Link to="/register" className="hover:text-yellow-300">Register</Link></li>
//         </ul>
//       </div>
//     </nav>
//   );


 const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <nav className="bg-gradient-to-r from-blue-700 to-indigo-800 text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <FaCar className="text-yellow-300 text-3xl" />
          <h1 className="text-2xl font-extrabold tracking-wide">AutoLeaseX</h1>
        </div>

        {/* Desktop Menu */}
        {!localStorage.getItem("role")?       // here I am Checking wether the user is LogedIn or Not y Using the LocalStorage ANd SessionStorage
        <ul className="hidden sm:flex space-x-8 text-lg font-medium">
          <li>
            <NavLink  // NavLink is used for the Active Link Styling
              to="/"  
              className={({ isActive }) =>{  // here {isActive} is a object destructuring .....
                return `hover:text-yellow-300 transition-colors duration-300 ${
                  isActive ? "text-yellow-300 border-b-2 border-yellow-300 pb-1" : ""
                }`}
              }
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/aboutUs"
              className={({ isActive }) =>
                `hover:text-yellow-300 transition-colors duration-300 ${
                  isActive ? "text-yellow-300 border-b-2 border-yellow-300 pb-1" : ""
                }`
              }
            >
              About Us
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/ourServices"
              className={({ isActive }) =>
                `hover:text-yellow-300 transition-colors duration-300 ${
                  isActive ? "text-yellow-300 border-b-2 border-yellow-300 pb-1" : ""
                }`
              }
            >
              Our Services
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/contactUs"
              className={({ isActive }) =>
                `hover:text-yellow-300 transition-colors duration-300 ${
                  isActive ? "text-yellow-300 border-b-2 border-yellow-300 pb-1" : ""
                }`
              }
            >
              Contact Us
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/login"
              className={({ isActive }) =>
                `hover:text-yellow-300 transition-colors duration-300 ${
                  isActive ? "text-yellow-300 border-b-2 border-yellow-300 pb-1" : ""
                }`
              }
            >
              Login
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/register"
              className={({ isActive }) =>
                `hover:text-yellow-300 transition-colors duration-300 ${
                  isActive ? "text-yellow-300 border-b-2 border-yellow-300 pb-1" : ""
                }`
              }
            >
              Register
            </NavLink>
          </li> 
        </ul>
        : localStorage.getItem("role").endsWith("admin")?<p>This is a Admin DashBord</p>:<p>this is a Customer DashBord</p>
        }

        {/* Mobile Menu Icon */}
        <div className="md:hidden text-2xl cursor-pointer" onClick={toggleMenu}>
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>
      </div>

      {/* Mobile Menu */}

       {/* here lg,sm,xl,md:any_property meaning is that when screen go midde and less than that then this properti is Appy */ }

      {menuOpen && (
        <ul className="md:hidden bg-blue-800 text-center space-y-4 py-6 text-lg font-semibold">
          <li><Link to="/" onClick={toggleMenu}>Home</Link></li>
          <li><Link to="/aboutUs" onClick={toggleMenu}>About Us</Link></li>
          <li><Link to="/ourServices" onClick={toggleMenu}>Our Services</Link></li>
          <li><Link to="/contactUs" onClick={toggleMenu}>Contact Us</Link></li>
          <li><Link to="/login" onClick={toggleMenu}>Login</Link></li>
          <li><Link to="/register" onClick={toggleMenu}>Register</Link></li>
        </ul>
      )}

      {/* {false?<p>Amol Garje</p>:<p>Madhav Thorat</p>} */}

    </nav>


  );


}

export default Header;