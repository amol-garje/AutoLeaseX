import React from "react";
import { Link } from "react-router-dom";
import { FaCarSide, FaKey, FaWallet } from "react-icons/fa";
import { motion } from "framer-motion";

class Home extends React.Component {

   render() {   // when we use the Class Componunt That time Each Class We Need to Render the method 
      return (
         <div className="bg-gray-50 text-gray-800">
            {/* Hero Section */}
            <section className="bg-gradient-to-r from-blue-700 to-indigo-800 text-white py-24 text-center px-6">
               <motion.h1
                  className="text-5xl font-bold mb-4"
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1 }}
               >
                  Welcome to <span className="text-yellow-300">AutoLeaseX</span>
               </motion.h1>
               <motion.p
                  className="text-lg mb-8 max-w-2xl mx-auto"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5, duration: 1 }}
               >
                  The easiest way to rent your dream car at affordable prices.
                  Flexible plans, trusted service, and seamless experience.
               </motion.p>
               <Link
                  to="/cars"
                  className="bg-yellow-400 text-gray-900 px-6 py-3 rounded-full text-lg font-semibold hover:bg-yellow-500 transition"
               >
                  🚗 Book Your Ride Now
               </Link>
            </section>

            {/* Features Section */}
            <section className="py-20 bg-white text-center">
               <h2 className="text-4xl font-bold mb-12 text-blue-800">Why Choose Us?</h2>
               <div className="grid md:grid-cols-3 gap-10 px-6 md:px-20">
                  <div className="bg-gray-100 p-8 rounded-2xl shadow hover:shadow-lg transition">
                     <FaCarSide className="text-blue-600 text-5xl mx-auto mb-4" />
                     <h3 className="text-xl font-semibold mb-2">Wide Range of Cars</h3>
                     <p>Choose from economy, luxury, or SUVs — all maintained in top condition.</p>
                  </div>
                  <div className="bg-gray-100 p-8 rounded-2xl shadow hover:shadow-lg transition">
                     <FaKey className="text-blue-600 text-5xl mx-auto mb-4" />
                     <h3 className="text-xl font-semibold mb-2">Instant Booking</h3>
                     <p>Book your favorite car in seconds with our easy and secure system.</p>
                  </div>
                  
                  <div className="bg-gray-100 p-8 rounded-2xl shadow hover:shadow-lg transition">
                     <FaWallet className="text-blue-600 text-5xl mx-auto mb-4" />
                     <h3 className="text-xl font-semibold mb-2">Affordable Pricing</h3>
                     <p>Transparent pricing with no hidden fees — enjoy the best deals every time!</p>
                  </div>
               </div>
            </section>

            {/* Animated Car Showcase */}
            <section className="bg-gradient-to-r from-indigo-800 to-blue-700 text-white py-20 text-center">
               <motion.h2
                  className="text-4xl font-bold mb-10"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}   
                  transition={{ duration: 1 }}
               >
                  Our Premium Fleet
               </motion.h2>
               <motion.img
                  src="https://wallpaperaccess.com/full/155161.jpg"
                  alt="Luxury Car"
                  className="mx-auto w-80 md:w-96"
                  animate={{ x: [0, 30, 0] }}    // this annimation is used for the addding annimation 
                  transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }} //this is bsically used for the handling the Annimation this is basically used for the handling the Annimaton  
               />



            {/*  
            
            initial → where animation starts

            animate → where animation ends

            transition → how to move from start to end


            Property	                        Meaning	                                           Example
            duration	                        How long the animation takes (in seconds)	           transition={{ duration: 1.5 }} → animation runs for 1.5s
            delay	                           Wait before starting the animation	                 transition={{ delay: 0.5 }} → waits 0.5s before starting
            type	                           Type of animation motion	                          transition={{ type: "spring" }} or "tween" , "inertia"
            ease	                           Controls acceleration and deceleration curve	        transition={{ ease: "easeInOut" }}
            stiffness	                     Used with type: "spring", defines how bouncy it is	  transition={{ type: "spring", stiffness: 100 }}
            damping	                        Reduces bounce of spring animation	                 transition={{ type: "spring", damping: 10 }}
            repeat	                        Number of times animation should repeat	           transition={{ repeat: 2 }}
            repeatType	                     How it repeats: "loop", "reverse", etc.	           transition={{ repeat: Infinity, repeatType: "reverse" }}
            
            
            */}
               
            </section>

            {/* Testimonials Section */}
            <section className="py-20 bg-gray-50 text-center">
               <h2 className="text-4xl font-bold text-blue-800 mb-12">What Our Customers Say</h2>
               <div className="grid md:grid-cols-3 gap-8 px-6 md:px-20">
                  <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-lg transition">
                     <p className="italic mb-4">
                        “The car was spotless and the process was smooth. Highly recommended!”
                     </p>
                     <h3 className="font-semibold text-blue-700">– Amol G.</h3>
                  </div>
                  <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-lg transition">
                     <p className="italic mb-4">
                        “I booked an SUV for a family trip — best service I’ve ever used.”
                     </p>
                     <h3 className="font-semibold text-blue-700">– Atul G.</h3>
                  </div>
                  <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-lg transition">
                     <p className="italic mb-4">
                        “Affordable and hassle-free! AutoLeaseX made my journey amazing.”
                     </p>
                     <h3 className="font-semibold text-blue-700">– Rani G.</h3>
                  </div>
               </div>
            </section>

            {/* Call to Action */}
            <section className="bg-blue-800 text-white py-16  text-center">
               <h2 className="text-3xl font-bold mb-6">
                  Ready to Start Your Journey with AutoLeaseX?
               </h2> 
               <Link
                  to="/register"
                  className="bg-yellow-400 text-gray-900 px-6 py-3 rounded-full text-lg font-semibold hover:bg-yellow-500 transition"
               >
                  Sign Up Now
               </Link>
            </section>
         </div>
      );
   }
}

export default Home;