import React from 'react';
import Header from '../components/Header'; // Import the Header component
import Footer from '../components/Footer'; // Import the Footer component

const About = () => {
  return (
    <div className="bg-gray-50 min-h-screen flex flex-col">
      {/* Include the Header here */}
      <Header />

      {/* About Us Section with Professional Background */}
      <section className="bg-gradient-to-r from-blue-200 via-blue-300 to-white text-black py-16 px-6">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold">About Us</h1>
          <p className="text-lg md:text-xl mt-4 opacity-80">
            Learn more about JBPRIDES PHARMA Pvt Ltd and how we bring the best eye care to the world.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 px-6">
        <div className="max-w-screen-lg mx-auto text-center">
          <h2 className="text-3xl font-semibold mb-6">Our Mission</h2>
          <p className="text-lg md:text-xl mb-6 opacity-80">
            Our mission at JBPRIDES PHARMA Pvt Ltd is to provide high-quality and reliable eye care products that
            help people maintain good vision and eye health. We strive to innovate and deliver the best possible
            solutions for your eye care needs.
          </p>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="bg-gray-100 py-16 px-6">
        <div className="max-w-screen-lg mx-auto text-center">
          <h2 className="text-3xl font-semibold mb-6">Our Values</h2>
          <p className="text-lg md:text-xl mb-6 opacity-80">
            We are driven by a set of core values that guide everything we do:
            <ul className="list-disc pl-5 text-left space-y-4 mt-4">
              <li>Integrity: We act with transparency and honesty in all our operations.</li>
              <li>Quality: We prioritize the highest standards in our products and services.</li>
              <li>Customer-Centric: We put the needs and well-being of our customers first.</li>
              <li>Innovation: We continuously work to bring new solutions to the eye care industry.</li>
            </ul>
          </p>
        </div>
      </section>

      {/* Meet Our Team Section */}
      <section className="py-16 px-6">
  <div className="max-w-screen-lg mx-auto text-center">
    <h2 className="text-3xl font-semibold mb-6">Meet Our Directors</h2>
    <p className="text-lg md:text-xl mb-6 opacity-80">
      Our directors are the pillars of JBPRIDES PHARMA PVT LTD, leading the way with their vision and commitment to excellence in eye care.
    </p>

    <div className="flex justify-center space-x-12">
      <div className="flex flex-col items-center">
       
        <h3 className="font-semibold">SK SINGH</h3>
        <p className="text-gray-600">Director</p>
      </div>
      <div className="flex flex-col items-center">
        
        <h3 className="font-semibold">BK SINGH</h3>
        <p className="text-gray-600">Director</p>
      </div>
    </div>
  </div>
</section>


      {/* Footer Section */}
      <Footer />
    </div>
  );
};

export default About;
