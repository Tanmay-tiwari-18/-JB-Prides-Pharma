import React from 'react';
import { Link } from 'react-router-dom';

const Products = () => {
  return (
    <section id="products" className="py-16 bg-white text-gray-800">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-green-500 via-blue-600 to-indigo-700">
          Our Products
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12">
          <div className="bg-white border border-gray-200 shadow-lg rounded-lg overflow-hidden transform hover:scale-105 transition duration-300">
            <img src="1.jpg" alt="Product 1" className="w-full h-48 " />
            <div className="p-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Eye Drop A</h3>
              <p className="text-gray-600 mb-4">
                A premium eye drop solution for dry eyes, providing quick relief and long-lasting comfort.
              </p>
              <Link
                to="/productdetails" // Link to Product Details page with a dynamic ID
                className="inline-block bg-blue-600 text-white py-2 px-6 rounded-full text-sm font-semibold hover:bg-blue-700 transition duration-300"
              >
                Learn More
              </Link>
            </div>
          </div>

          {/* Repeat for Product 2 and Product 3 */}
        </div>
      </div>
    </section>
  );
};

export default Products;
