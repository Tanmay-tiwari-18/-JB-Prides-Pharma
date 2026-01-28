import React from 'react';
import { useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';
import Header from '../components/Header';

const AllProducts = () => {
  const navigate = useNavigate();

  // Scroll to top function
  const handleNavigate = () => {
    navigate('/contact');
    window.scrollTo(0, 0);  // ✅ Navigate hone ke baad scroll top ho jayega
  };

  return (
    <div className="bg-gray-100 min-h-screen flex flex-col">
      <Header />
      
      <section className="bg-gradient-to-r from-green-600 via-blue-700 to-indigo-800 text-white py-20 px-8 text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Products</h1>
        <p className="text-lg md:text-xl opacity-90">
          Explore our exclusive range of high-quality eye care products designed to provide the best care for your eyes.
        </p>
      </section>
      
      <section className="py-20 px-8">
        <div className="max-w-screen-xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden transform transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl">
              <img className="w-full h-64 transition-all duration-300 ease-in-out hover:scale-110" src={product.image} alt={product.name} />
              <div className="p-6">
                <h3 className="text-2xl font-semibold text-gray-800 mb-4">{product.name}</h3>
                <p className="text-lg text-gray-600 mb-6 opacity-80">{product.description}</p>
                <button 
                  onClick={handleNavigate} // ✅ Scroll top function use ho raha hai
                  className="bg-blue-700 hover:bg-blue-800 text-white font-semibold py-3 px-8 rounded-lg shadow-md transition-all duration-300 hover:scale-105"
                >
                  Contact for Product
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

const products = [
  { image: "1.jpg", name: "MONO TEARS GEL EYE DROP", description: "Eye Drop is an eye lubricant or artificial tears used to relieve dry eyes..." },
  { image: "2.jpg", name: "GATIJOY EYE DROP", description: "Eye Drop is an antibiotic, used in the treatment of bacterial infections..." },
  { image: "3.jpg", name: "KABIMOX DX", description: "Eye Drop is a prescription medicine having a combination of medicines..." },
  { image: "4.jpg", name: "KABIMOX", description: "Eye Drop is an antibiotic, used in the treatment of bacterial infections..." },
  { image: "5.jpg", name: "OLOPRIDES", description: "Eye Drop is a medicine used to treat allergic conjunctivitis..." },
  { image: "6.jpg", name: "OCCUPRIDES DX", description: "Sterile Eye/Ear Drops is a combination of two medicines..." },
  { image: "7.jpg", name: "NEAT WAX EAR DROP", description: "Ear Drop is a medicine used to treat pain in the ear..." },
  { image: "8.jpg", name: "JBREST LP TAB", description: "New Tablet is used in the treatment of common cold symptoms..." }
];

export default AllProducts;
