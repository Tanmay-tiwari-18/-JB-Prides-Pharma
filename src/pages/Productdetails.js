import React from 'react';
import Header from '../components/Header'; // Adjust the path as necessary
import Footer from '../components/Footer'; // Adjust the path as necessary

const ProductDetails = () => {
  return (
    <div className="bg-gray-100 min-h-screen flex flex-col">
      {/* Header */}
      <Header></Header>

      {/* Main Content */}
      <div className="flex-grow py-10">
        <div className="max-w-6xl mx-auto bg-white shadow-lg rounded-lg overflow-hidden flex flex-col md:flex-row">
          
          {/* Product Image */}
          <div className="md:w-1/2">
            <img
              className="object-cover w-full h-full"
              src="https://via.placeholder.com/400"
              alt="Product"
            />
          </div>

          {/* Product Info */}
          <div className="md:w-1/2 p-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Product Name
            </h2>
            <p className="text-gray-700 text-lg mb-6">
              This product helps in maintaining eye health by providing essential nutrients. It is specially formulated for all-day comfort and relief.
            </p>
            
            <div className="space-y-2">
              <p className="text-gray-600"><strong>Key Ingredients:</strong> XYZ, ABC, DEF</p>
              <p className="text-gray-600"><strong>Usage:</strong> Apply 2-3 drops in each eye twice daily</p>
              <p className="text-gray-600"><strong>Packaging:</strong> 10ml bottle</p>
            </div>

            <h3 className="text-xl font-semibold text-gray-900 mt-8">Benefits</h3>
            <ul className="list-disc pl-5 space-y-2 text-gray-700">
              <li>Provides lasting relief from dryness and irritation</li>
              <li>Improves eye hydration and reduces redness</li>
              <li>Convenient and easy-to-use packaging</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default ProductDetails;
