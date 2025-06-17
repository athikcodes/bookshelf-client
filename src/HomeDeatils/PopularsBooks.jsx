import React, { useEffect, useState } from 'react';

const PopularsBooks = () => {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    fetch('https://bookshelf-code-server.vercel.app/popular-books')
      .then(res => res.json())
      .then(data => setBooks(data))
      .catch(err => console.error('Failed to fetch popular books', err));
  }, []);

  return (
    <div>
      <h2 className='text-center mt-10 text-4xl'>📚Popular Books📚</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
        {books.map(book => (

          <div key={book._id} className="p-3 shadow-md rounded max-w-11/12 m-auto mt-5">
            <img src={book.coverPhoto} alt={book.title} className="w-60 h-65 object-cover rounded " />
            <div className='text-center mt-3'>
            <h3 className="mt-2 font-semibold">{book.title}</h3>
            <p><strong>Upvotes:</strong> {book.upvotes}</p>
            <p><strong>Category:</strong> {book.category}</p>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
};

export default PopularsBooks;
