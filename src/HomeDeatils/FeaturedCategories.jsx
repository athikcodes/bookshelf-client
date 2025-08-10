import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const FeaturedCategories = () => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
  fetch('https://bookshelf-code-server.vercel.app/book-categories')
    .then(res => res.json())
    .then(data => {
      console.log(data); // দেখার জন্য
      setCategories(data);
    })
    .catch(err => console.error('Failed to load categories', err));
}, []);


  return (
    <div>
      <h2 className="text-3xl font-bold mb-6 text-center mt-11">📓 Featured Categories 📓</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-11/12 m-auto">

        {
        categories.map((cat, index) => (
          <motion.div
            key={cat._id}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{
              scale: 1.08,
              boxShadow: "0px 15px 25px rgba(0, 0, 0, 0.2)",
              rotate: 1,
              backgroundColor: "#f9fafb",
            }}

            className="bg-white p-6 rounded-xl border border-gray-200 text-center cursor-pointer">
            <h3 className="text-xl font-semibold text-indigo-400">{cat._id}</h3>
            
            <p className="text-gray-600">{cat.count} books</p>
          </motion.div>

        ))}
      </div>
    </div>
  );
};

export default FeaturedCategories;
