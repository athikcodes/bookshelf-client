import React, { useState } from 'react';
import BookCard from './BookCard';

const BookShelfCard = ({ books }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [readingStatus, setReadingStatus] = useState('All');

  const filteredBooks = books.filter((book) => {
    const title = book.title || book.book_title || '';
    const author = book.author || book.book_author || '';
    const normalizedSearch = searchTerm.toLowerCase();

    const matchesSearch =
      title.toLowerCase().includes(normalizedSearch) ||
      author.toLowerCase().includes(normalizedSearch);

    const status = book.readingStatus || book.reading_status || 'All';

    const matchesStatus =
      readingStatus === 'All' ||
      (status.toLowerCase() === readingStatus.toLowerCase());

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="p-6  bg-gray-100">
      <div className="flex flex-col sm:flex-row gap-4 mb-6 justify-center ">
        <input
          type="text"
          placeholder="Search by title or author "
          className="input input-bordered w-full max-w-xs"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          className="select select-bordered w-full max-w-xs cursor-pointer"
          value={readingStatus}
          onChange={(e) => setReadingStatus(e.target.value)}>

          <option value="All">All</option>
          <option value="Read">Read</option>
          <option value="Reading">Reading</option>
          <option value="Want-to-Read">Want-to-Read</option>
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 ">
        {filteredBooks.length > 0 ? (
          filteredBooks.map((book) => <BookCard key={book._id} book={book} />)
        ) : (
          <p className="text-center col-span-3">No books found.</p>
        )}
      </div>
    </div>
  );
};

export default BookShelfCard;
