import React from "react";
import Footer from "../components/Footer";
import Header from "../components/Header";

function ContactPage() {
  return (
    <div className="bg-gray-50">
      {/* Header */}
      <Header></Header>
      
    

      {/* Contact Section */}
      <div className="container mx-auto px-4 py-20">
        {/* Page Title */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-extrabold text-gray-800">Contact Us</h1>
          <p className="mt-4 text-lg text-gray-600">
            We'd love to hear from you! Get in touch with us and we'll respond as soon as possible.
          </p>
        </div>

        {/* Contact Form */}
        <div className="max-w-3xl mx-auto bg-white p-10 rounded-lg shadow-xl mb-12">
  <form action="https://formspree.io/f/xvgzrvep" method="POST">
    <div className="mb-6">
      <label htmlFor="name" className="block text-xl font-semibold text-gray-700 mb-2">
        Full Name
      </label>
      <input
        type="text"
        id="name"
        name="name"
        placeholder="Enter your full name"
        className="w-full p-4 border border-gray-300 rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-300"
        required
      />
    </div>
    <div className="mb-6">
      <label htmlFor="email" className="block text-xl font-semibold text-gray-700 mb-2">
        Email Address
      </label>
      <input
        type="email"
        id="email"
        name="email"
        placeholder="Enter your email address"
        className="w-full p-4 border border-gray-300 rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-300"
        required
      />
    </div>
    <div className="mb-6">
      <label htmlFor="message" className="block text-xl font-semibold text-gray-700 mb-2">
        Message
      </label>
      <textarea
        id="message"
        name="message"
        rows="4"
        placeholder="Write your message"
        className="w-full p-4 border border-gray-300 rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-300"
        required
      />
    </div>
    <div className="flex justify-center">
      <button
        type="submit"
        className="bg-indigo-600 text-white text-lg font-semibold py-3 px-6 rounded-lg hover:bg-indigo-700 transition duration-300"
      >
        Submit
      </button>
    </div>
  </form>
</div>


        {/* Contact Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
          <div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">Contact Information</h3>
            <ul className="text-lg text-gray-700">
              <li><strong>Address:</strong>103/1599, Raigad Chawl, Azad Nagar, Kolshet Road, Behind Vithal Mandir Thane-West, Mumbai-400</li>
              <li><strong>Email:</strong> jbprides.pharma@gmail.com</li>
              <li><strong>Phone:</strong> +91 9165756168</li>
            </ul>
          </div>

          {/* Map */}
          <div className="relative w-full h-96 bg-gray-300 rounded-lg overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3679.7324663301038!2d75.81699437452389!3d22.73818317937414!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962fdea5b42a31d%3A0x59fc1458ee3e6d1d!2sUmang%20Park%20Garden!5e0!3m2!1sen!2sin!4v1738573767935!5m2!1sen!2sin"
              width="600"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              className="w-full h-full"
            ></iframe>
          </div>
        </div>

        {/* Social Media Links */}
        <div className="text-center">
          <h3 className="text-2xl font-semibold text-gray-800 mb-6">Follow Us</h3>
          <div className="flex justify-center space-x-6">
            <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-facebook-f text-gray-700 text-3xl hover:text-indigo-600 transition duration-300"></i>
            </a>
            <a href="https://www.twitter.com" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-twitter text-gray-700 text-3xl hover:text-indigo-600 transition duration-300"></i>
            </a>
            <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-linkedin-in text-gray-700 text-3xl hover:text-indigo-600 transition duration-300"></i>
            </a>
            <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-instagram text-gray-700 text-3xl hover:text-indigo-600 transition duration-300"></i>
            </a>
          </div>
        </div>
      </div>

      {/* Footer */}
     <Footer></Footer>
    </div>
  );
}

export default ContactPage;
