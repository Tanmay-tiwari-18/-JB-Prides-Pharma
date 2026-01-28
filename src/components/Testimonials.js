import React from 'react';

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-16 bg-gray-100 text-gray-800">
      <div className="max-w-6xl mx-auto px-4 text-center">
        {/* Heading */}
        <h2 className="text-4xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-green-500 via-blue-600 to-indigo-700">
          What Our Customers Say
        </h2>

        {/* Testimonial Carousel/Grid */}
        <div className="flex flex-wrap justify-center gap-8">
          {/* Testimonial 1 */}
          <div className="bg-white p-8 shadow-lg rounded-lg max-w-sm w-full text-center transform hover:scale-105 transition duration-300">
            <p className="text-xl italic text-gray-600 mb-4">"The eye drops provided by JB Prides Pharma have truly been a lifesaver. My eyes feel refreshed, and I can see clearly without any irritation!"</p>
            <h3 className="font-semibold text-lg text-gray-800">Mohit yadav </h3>
            <p className="text-gray-500">Web Developer</p>
          </div>

          {/* Testimonial 2 */}
          <div className="bg-white p-8 shadow-lg rounded-lg max-w-sm w-full text-center transform hover:scale-105 transition duration-300">
            <p className="text-xl italic text-gray-600 mb-4">"I've been using JB Prides Pharma's eye drops for over a month now, and I can say with confidence that they've improved my eye health significantly. Highly recommended!"</p>
            <h3 className="font-semibold text-lg text-gray-800">Siddhart jain </h3>
            <p className="text-gray-500">Teacher</p>
          </div>

          {/* Testimonial 3 */}
          <div className="bg-white p-8 shadow-lg rounded-lg max-w-sm w-full text-center transform hover:scale-105 transition duration-300">
            <p className="text-xl italic text-gray-600 mb-4">"These eye drops are amazing! They soothe my eyes and provide instant relief. I can wear contact lenses for longer periods now without any discomfort."</p>
            <h3 className="font-semibold text-lg text-gray-800">AK Bhawsar</h3>
            <p className="text-gray-500">Graphic Designer</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
