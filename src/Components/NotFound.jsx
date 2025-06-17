import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 text-gray-800 px-4 text-center">
      <div className="animate-bounce text-6xl font-bold text-green-500 mb-4">404</div>
      <h2 className="text-2xl md:text-3xl font-semibold mb-2">Oops! Page not found</h2>
      <p className="text-gray-600 mb-6">The page you're looking for doesn't exist or has been moved.</p>
      <Link to="/" className="inline-block px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-medium rounded-md transition duration-300">
        Back to Home
      </Link>
    </div>
  );
};

export default NotFound;
