import React, { useState, useEffect } from "react";
import Header from "../components/Header";
import Aboutus from "../components/Aboutus";
import Product from "../components/Product";
import Testimonials from "../components/Testimonials";
import Contactus from "../components/Contactus";
import Footer from "../components/Footer";

function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 2000); // 4 sec loader
  }, []);

  return (
    <div>
      {loading ? (
        // Loader with Spinning Circle & Logo
        <div className="flex items-center justify-center h-screen bg-white">
          <div className="relative flex items-center justify-center">
            {/* Outer Spinning Circle */}
            <div className="w-24 h-24 border-8 border-gray-300 border-t-blue-500 rounded-full animate-spin"></div>
            {/* Logo Inside */}
            <img src="/JB PRIDES-01.jpg" alt="Logo" className="absolute w-12 h-12" />
          </div>
        </div>
      ) : (
        // Actual content after loader
        <>
          <Header />
          <Aboutus />
          <Product />
          <Testimonials />
          <Contactus />
          <Footer />
        </>
      )}
    </div>
  );
}

export default Home;
