import React from 'react';

const featuredBooks = [
  {
    id: 1,
    title: "The Alchemist",
    author: "Paulo Coelho",
    cover: "https://images-na.ssl-images-amazon.com/images/I/51Z0nLAfLmL._SX329_BO1,204,203,200_.jpg",
  },
  {
    id: 2,
    title: "Atomic Habits",
    author: "James Clear",
    cover: "https://images-na.ssl-images-amazon.com/images/I/51-nXsSRfZL._SX329_BO1,204,203,200_.jpg",
  },
  {
    id: 3,
    title: "The Alchemist",
    author: "Paulo Coelho",
    cover: "https://images-na.ssl-images-amazon.com/images/I/51Z0nLAfLmL._SX329_BO1,204,203,200_.jpg",
  },
];

const FeaturedBooks = () => {
  return (
    <section className="max-w-11/12 w-full  mx-auto py-16 px-6 bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 rounded-lg text-white mt-12">
      <h2 className="text-4xl font-extrabold mb-8 text-center drop-shadow-lg">
        Featured Books
      </h2>
      <div className="flex justify-center overflow-x-auto space-x-8 scrollbar-hide py-4">
        {
            featuredBooks.map(({ id, title, author, cover }) => (
            <div key={id} className="min-w-[250px] bg-white rounded-lg shadow-lg text-gray-800 hover:scale-105 transform transition-transform duration-300 cursor-pointer">
            <img src={cover} alt={title} className="rounded-t-lg object-cover h-64 w-full" />
            <div className="p-4">
            <h3 className="font-bold text-xl">{title}</h3>
            <p className="text-sm text-gray-600 mt-1">by {author}</p>
            </div>
          </div>
        )) }

      </div>
    </section>
  );
};

export default FeaturedBooks;
