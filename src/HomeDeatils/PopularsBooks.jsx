import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const PopularsBooks = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);   // লোডিং স্টেট
  const [error, setError] = useState(null);       // এরর হ্যান্ডেলিং

  useEffect(() => {
    fetch('https://bookshelf-code-server.vercel.app/popular-books')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch');
        return res.json();
      })
      .then(data => {
        setBooks(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to fetch popular books', err);
        setError('Failed to load popular books');
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="text-center py-10">Loading popular books...</p>;
  if (error) return <p className="text-center py-10 text-red-600">{error}</p>;

  return (
    <div className='bg-gray-100'>
      <h2 className='text-center mt-12 pt-5 text-2xl'>Choose Your Next Favorite Book</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mt-6">
        {books.length > 0 ? (
          books.map((book, index) => (
            <motion.div
              key={book._id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{
                scale: 0.95,
                boxShadow: "0px 15px 25px rgba(0, 0, 0, 0.2)",
                backgroundColor: "#f9fafb",
              }}
              className="p-3 shadow-md rounded max-w-11/12 m-auto mt-5 mb-10 bg-white"
            >
              <img
                src={book.coverPhoto || book.cover_photo || ''}
                alt={book.title || 'Book Cover'}
                className="w-67 h-64 object-cover rounded"
              />
              <div className='text-center mt-3'>
                <h3 className="mt-7 font-semibold">{book.title || 'Untitled Book'}</h3>
                <p><strong>Category:</strong> {book.category || 'Unknown'}</p>
              </div>
            </motion.div>
          ))
        ) : (
          <p className='text-center col-span-full py-10'>No popular books found.</p>
        )}
      </div>
    </div>
  );
};

export default PopularsBooks;
