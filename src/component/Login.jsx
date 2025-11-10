
import React, { useState } from "react";
import { FaUser, FaLock, FaCar } from "react-icons/fa";
import { Link } from "react-router-dom";


function Login(){
   const [formData, setFormData] = useState({
    userName: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login Data:", formData);
    // 👉 Here you’ll call backend API for authentication (later integration)
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-700 via-indigo-800 to-purple-800 text-white px-4">
      <div className="bg-white text-gray-800 rounded-2xl shadow-2xl w-full max-w-md p-8 transform transition-all duration-500 hover:scale-[1.02]">
        
        {/* Logo Section */}
        <div className="flex justify-center items-center space-x-3 mb-6">
          <FaCar className="text-blue-600 text-4xl" />
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-wide">
            AutoLeaseX Login
          </h1>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Username Field */}
          <div className="relative">
            <FaUser className="absolute left-3 top-3 text-blue-600 text-lg" />
            <input
              type="text"
              name="userName"
              placeholder="Enter your username"
              value={formData.userName}
              onChange={handleChange}
              required
              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
            />
          </div>

          {/* Password Field */}
          <div className="relative">  {/*The element is positioned relative to its normal position in the document flow.*/}
            <FaLock className="absolute left-3 top-3 text-blue-600 text-lg" />
            <input
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              type={showPassword ? "text" : "password"}
              onChange={handleChange}
              required
              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
            />
            <button type="button" onClick={() => setShowPassword((s) => !s)} className="absolute right-2 top-1/2 -translate-y-1/2 text-sm px-2 py-1 bg-gray-100 rounded">{showPassword ? "Hide" : "Show"}</button>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-blue-700 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 transition-all duration-300 shadow-md hover:shadow-lg"
          >
            Login
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center my-6">
          <hr className="flex-grow border-gray-300" />
          <span className="px-3 text-gray-500">or</span>
          <hr className="flex-grow border-gray-300" />
        </div>

        {/* Register Redirect */}
        <p className="text-center text-gray-600 text-sm">
          Don’t have an account?{" "}
          <Link
            to="/register"
            className="text-blue-700 font-semibold hover:underline"
          >
            Register here
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;