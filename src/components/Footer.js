import React from "react";

function Footer() {
  return (
    <div className="bg-gray-900 py-16">
      <div className="container mx-auto px-4 text-white">
        {/* Top Section: Logo and Social Icons */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-12">
          <div className="text-3xl font-semibold">
            <span className="text-white">JBPRIDES PHARMA PVT LTD.</span>
          </div>

          <div className="flex space-x-6 mt-6 md:mt-0">
            <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-facebook-f text-white text-2xl hover:text-teal-400 transition duration-300"></i>
            </a>
            <a href="https://www.twitter.com" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-twitter text-white text-2xl hover:text-teal-400 transition duration-300"></i>
            </a>
            <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-linkedin-in text-white text-2xl hover:text-teal-400 transition duration-300"></i>
            </a>
            <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-instagram text-white text-2xl hover:text-teal-400 transition duration-300"></i>
            </a>
          </div>
        </div>

        {/* Links Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <h4 className="text-xl font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="/privacy-policy" className="hover:text-teal-200">Privacy Policy</a></li>
              <li><a href="/terms-of-service" className="hover:text-teal-200">Terms of Service</a></li>
              <li><a href="/contact" className="hover:text-teal-200">Contact Us</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xl font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              <li><a href="/about-us" className="hover:text-teal-200">About Us</a></li>
              <li><a href="/careers" className="hover:text-teal-200">Careers</a></li>
              <li><a href="/blog" className="hover:text-teal-200">Blog</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xl font-semibold mb-4">Contact</h4>
            <ul className="space-y-2">
              <li><a href="mailto:Jbprides.pharma@gmail.com" className="hover:text-teal-200">Email Us</a></li>
              <li><a href="tel:9165756168" className="hover:text-teal-200">Call Us</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Section: Copyright */}
        <div className="border-t border-gray-600 pt-8 text-center">
          <p className="text-sm text-gray-400">
            &copy; 2024 JBPRIDES PHARMA. All Rights Reserved.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Footer;
