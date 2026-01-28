import React from 'react';
import { Link } from 'react-router-dom'; // Import Link from react-router-dom
import image from '../Images/JB PRIDES-01.jpg';

const Header = () => {
  return (
    <header className="relative bg-gradient-to-r from-green-400 via-blue-500 to-indigo-600 text-white py-10 px-4 sm:py-16 sm:px-6">
      {/* Header Content */}
      <div className="text-center relative z-10">
        {/* Logo with Link to Home */}
        <div className="flex justify-center items-center mb-4">
          <Link to="/" className="block">
            <img
              className="h-[15vh] w-auto max-w-[70%] sm:h-[20vh] object-contain mx-auto" // Added mx-auto for centering on all screens
              src={image}
              alt="JB PRIDES Pharma"
            />
          </Link>
        </div>

        {/* Company Name */}
        <div className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-4 transition-all duration-300 ease-in-out transform hover:scale-105">
          <Link to="/" className="hover:text-yellow-300 transition-all duration-300 ease-in-out">
            JBPRIDES PHARMA PVT LTD
          </Link>
        </div>

        {/* Tagline or Description */}
        <p className="text-sm sm:text-lg md:text-xl mb-6 font-medium opacity-90 animate__animated animate__fadeIn animate__delay-1s">
          Trustworthy Eye Care with the Best Drops
        </p>

        {/* Explore Products Button */}
        <div className="mb-6">
          <Link
            to="/allproduct"
            className="bg-transparent border-2 border-white hover:bg-white text-white hover:text-blue-600 font-semibold py-2 px-6 sm:py-3 sm:px-8 rounded-full shadow-lg transform hover:scale-110 transition-all duration-300 ease-in-out text-sm sm:text-base"
          >
            Explore Our Products
          </Link>
        </div>

        {/* Navigation Links */}
        <nav>
          <ul className="flex flex-wrap justify-center gap-4 sm:gap-8 text-sm sm:text-lg md:text-xl font-medium">
            <li>
              <Link
                to="/"
                className="hover:text-yellow-300 hover:underline transition-all duration-300 ease-in-out px-2 sm:px-4 py-1 sm:py-2"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/allproduct"
                className="hover:text-yellow-300 hover:underline transition-all duration-300 ease-in-out px-2 sm:px-4 py-1 sm:py-2"
              >
                Products
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                className="hover:text-yellow-300 hover:underline transition-all duration-300 ease-in-out px-2 sm:px-4 py-1 sm:py-2"
              >
                About Us
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className="hover:text-yellow-300 hover:underline transition-all duration-300 ease-in-out px-2 sm:px-4 py-1 sm:py-2"
              >
                Contact
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      {/* Background Animation */}
      <div className="absolute inset-0 bg-opacity-40 bg-black z-0"></div>
    </header>
  );
};

export default Header;
