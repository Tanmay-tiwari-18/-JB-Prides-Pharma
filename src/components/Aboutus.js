import React from 'react';

const AboutUs = () => {
  return (
    <section id="about" className="py-16 bg-white text-gray-800">
      <div className="max-w-6xl mx-auto px-4 text-center">
        {/* Heading */}
        <h2 className="text-4xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-blue-500 to-indigo-600">
          About Us
        </h2>

        {/* Description */}
        <p className="text-lg md:text-xl mb-8 leading-relaxed text-gray-600">
          At JBPrides Pharma Pvt Ltd, we are dedicated to providing the best in eye care solutions. 
          With years of experience in the pharmaceutical industry, we offer a wide range of high-quality 
          eye drops designed to provide relief, comfort, and protection for your eyes. Our mission is to ensure 
          healthier eyes for people everywhere, through the innovation of effective and trusted products.
        </p>

        {/* Company Values */}
        <div className="flex flex-col md:flex-row justify-center items-center space-y-6 md:space-y-0 md:space-x-12">
          <div className="flex flex-col items-center text-center">
            <div className="bg-green-600 text-white p-6 rounded-full shadow-2xl mb-4 transform hover:scale-110 transition duration-300">
              <i className="fas fa-heart text-3xl"></i>
            </div>
            <h3 className="text-xl font-semibold mb-2">Customer Care</h3>
            <p className="text-gray-500">Our customers are our priority, and we are committed to providing excellent service.</p>
          </div>

          <div className="flex flex-col items-center text-center">
            <div className="bg-blue-600 text-white p-6 rounded-full shadow-2xl mb-4 transform hover:scale-110 transition duration-300">
              <i className="fas fa-bolt text-3xl"></i>
            </div>
            <h3 className="text-xl font-semibold mb-2">Quality Assurance</h3>
            <p className="text-gray-500">We ensure that all our products undergo strict quality checks for the best results.</p>
          </div>

          <div className="flex flex-col items-center text-center">
            <div className="bg-teal-600 text-white p-6 rounded-full shadow-2xl mb-4 transform hover:scale-110 transition duration-300">
              <i className="fas fa-leaf text-3xl"></i>
            </div>
            <h3 className="text-xl font-semibold mb-2">Sustainability</h3>
            <p className="text-gray-500">We care for the environment and are dedicated to sustainable practices in our manufacturing process.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
