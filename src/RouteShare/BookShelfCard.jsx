import React, { useState } from 'react';
import BookCard from './BookCard'; // assuming it's in the same folder

const BookShelfCard = ({ books }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [readingStatus, setReadingStatus] = useState('All');

  const filteredBooks = books.filter((book) => {
    const title = book.title || '';
    const author = book.author || '';
    const normalizedSearch = searchTerm.toLowerCase();

    const matchesSearch =
      title.toLowerCase().includes(normalizedSearch) ||
      author.toLowerCase().includes(normalizedSearch);

    const matchesStatus =
      readingStatus === 'All' ||
      (book.readingStatus && book.readingStatus.toLowerCase() === readingStatus.toLowerCase());

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="p-6">
      {/* Search and Filter UI */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6 justify-center">
        <input
          type="text"
          placeholder="Search by title or author"
          className="input input-bordered w-full max-w-xs"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          className="select select-bordered w-full max-w-xs"
          value={readingStatus}
          onChange={(e) => setReadingStatus(e.target.value)}
        >
          <option value="All">All</option>
          <option value="Read">Read</option>
          <option value="Reading">Reading</option>
          <option value="Want-to-Read">Want-to-Read</option>
        </select>
      </div>

      {/* Display Books */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {filteredBooks.length > 0 ? (
          filteredBooks.map((book) => <BookCard key={book._id} boo={book} />)
        ) : (
          <p className="text-center col-span-3">No books found.</p>
        )}
      </div>
    </div>
  );
};

export default BookShelfCard;
