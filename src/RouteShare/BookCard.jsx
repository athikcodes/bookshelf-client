import React from 'react';
import { Link } from 'react-router-dom';

const BookCard = ({ book }) => {
  const {
    _id,
    title = book.book_title,
    author = book.book_author,
    category = book.book_category,
    coverPhoto = book.cover_photo,
    upvotes = book.upvotes || 0,
  } = book;

  return (
    <div className="card flex justify-center text-center w-73 pt-3 m-auto shadow-lg mt-12 bg-white">
      <div>
        <figure>
          <img className="w-67 h-61 rounded" src={coverPhoto} alt={title} />
        </figure>

        <div className="text-center mt-6">
          <h2 className='font-semibold'>
            {title}
          </h2>
          <p className='mt-1.5'>
            {author}
          </p>
          <p className='mt-0.5'>
            <strong> </strong>
            {category}
          </p>
        </div>
      </div>
      <Link to={`/bookDetails/${_id}`} className="btn mt-5 bg-blue-50 w-67 mb-1.5 ml-3">
        View Page
      </Link>
    </div>
  );
};

export default BookCard;
