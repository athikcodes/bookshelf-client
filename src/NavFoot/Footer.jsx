import React from 'react';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-indigo-900 via-purple-900 to-pink-900 text-white py-12 px-6 mt-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center md:items-start gap-10 md:gap-0">
        
        
        <div className="flex flex-col items-center md:items-start space-y-4">
          <div className="flex items-center space-x-3">
            <img 
              src="https://cdn-icons-png.flaticon.com/512/29/29302.png" 
              alt="Site Logo" 
              className="w-12 h-12 rounded-full shadow-lg"
            />
            <h1 className="text-3xl font-extrabold tracking-wide drop-shadow-lg">
              BookNest
            </h1>
          </div>
          <p className="max-w-xs text-center md:text-left text-gray-300 leading-relaxed">
            Your ultimate book companion platform to organize, track and explore your favorite reads.
          </p>
        </div>

        {/* Contact Details */}
        <div className="text-center md:text-left space-y-3">
          <h2 className="text-xl font-semibold border-b-2 border-pink-500 inline-block pb-1 mb-3">
            Contact Us
          </h2>
          <p>Email: <a href="mailto:support@booknest.com" className="hover:underline">support@booknest.com</a></p>
          <p>Phone: <a href="tel:+880123456789" className="hover:underline">+880 123 456 789</a></p>
          <p>Address: 123 Book St, Dhaka, Bangladesh</p>
        </div>

        {/* Terms & Social Links */}
        <div className="text-center md:text-left space-y-6">
          <div>
            <h2 className="text-xl font-semibold border-b-2 border-pink-500 inline-block pb-1 mb-3">
              Legal
            </h2>
            <ul>
              <li><a href="/terms" className="hover:underline">Terms & Conditions</a></li>
              <li><a href="/privacy" className="hover:underline">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold border-b-2 border-pink-500 inline-block pb-1 mb-3">
              Follow Us
            </h2>
            <div className="flex justify-center md:justify-start space-x-6 text-2xl">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-pink-400 transition-colors">
                <FaFacebookF />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-pink-400 transition-colors">
                <FaTwitter />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-pink-400 transition-colors">
                <FaInstagram />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-pink-400 transition-colors">
                <FaLinkedinIn />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom copyright */}
      <div className="mt-10 border-t border-gray-700 pt-6 text-center text-gray-400 text-sm select-none">
        &copy; {new Date().getFullYear()} BookNest. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
