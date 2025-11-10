import React from "react";
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaPhoneAlt, FaCar } from "react-icons/fa";
import { Link } from "react-router-dom";

function Footer() {
    return (
        <footer className="bg-gradient-to-r from-indigo-900 to-blue-900 text-white pt-10 pb-6">
            <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">

                {/* Brand Section */}
                <div>
                    <div className="flex items-center space-x-2 mb-3">
                        <FaCar className="text-yellow-300 text-3xl" />
                        <h2 className="text-2xl font-extrabold tracking-wide">AutoLeaseX</h2>
                    </div>
                    <p className="text-gray-300 leading-relaxed">
                        AutoLeaseX is your trusted car rental and leasing platform offering affordable rates,
                        reliable cars, and seamless booking experiences.
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-xl font-semibold text-yellow-300 mb-3 border-b-2 border-yellow-300 inline-block pb-1">
                        Quick Links
                    </h3>
                    <ul className="space-y-2 text-gray-300">
                        <li><Link to="/" className="hover:text-yellow-300">Home</Link></li>
                        <li><Link to="/aboutUs" className="hover:text-yellow-300">About Us</Link></li>
                        <li><Link to="/ourServices" className="hover:text-yellow-300">Our Services</Link></li>
                        <li><Link to="/contactUs" className="hover:text-yellow-300">Contact Us</Link></li>
                        <li><Link to="/login" className="hover:text-yellow-300">Login</Link></li>
                        <li><Link to="/register" className="hover:text-yellow-300">Register</Link></li>
                    </ul>
                </div>

                {/* Contact & Social Links */}
                <div>
                    <h3 className="text-xl font-semibold text-yellow-300 mb-3 border-b-2 border-yellow-300 inline-block pb-1">
                        Contact Info
                    </h3>
                    <ul className="space-y-3 text-gray-300">
                        <li className="flex items-center space-x-3">
                            <FaEnvelope className="text-yellow-300" />
                            <span>autoleasex@gmail.com</span>
                        </li>
                        <li className="flex items-center space-x-3">
                            <FaPhoneAlt className="text-yellow-300" />
                            <span>+91 8623809917</span>
                        </li>
                    </ul>

                    <div className="flex space-x-5 mt-5">
                        <a href="https://github.com/amol-garje" target="_blank"  rel="noopener noreferrer" className="hover:text-yellow-300 text-2xl transition-transform transform hover:scale-110">
                            <FaGithub />
                        </a>
                        <a href="https://www.linkedin.com/in/amol-garje-21b92a231/" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-300 text-2xl transition-transform transform hover:scale-110">
                            <FaLinkedin />
                        </a>
                        <a href="https://twitter.com/yourtwitter" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-300 text-2xl transition-transform transform hover:scale-110">
                            <FaTwitter />
                        </a>
                    </div>
                </div>
            </div>

            {/* Divider */}
            <div className="border-t border-gray-600 mt-10"></div>

            {/* Footer Bottom */}
            <div className="text-center mt-4 text-gray-400 text-sm">
                © {new Date().getFullYear()} <span className="text-yellow-300 font-semibold">AutoLeaseX</span>.
                All rights reserved. | Designed by <span className="font-semibold text-white">Amol</span>
            </div>
        </footer>
    )
}

export default Footer;