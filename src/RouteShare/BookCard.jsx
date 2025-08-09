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
    <div className="card flex justify-center text-center w-72 pt-3 m-auto shadow-lg mt-12">
      <div>
        <figure>
          <img className="w-50 h-60" src={coverPhoto} alt={title} />
        </figure>

        <div className="text-center mt-3">
          <h2>
            <strong>Card Title</strong> : {title}
          </h2>
          <p>
            <strong>author: </strong>
            {author}
          </p>
          <p>
            <strong>category: </strong>
            {category}
          </p>
          <p>
            <strong>upvotes: </strong>
            {upvotes}
          </p>
        </div>
      </div>
      <Link to={`/bookDetails/${_id}`} className="btn btn-primary my-2">
        View Page
      </Link>
    </div>
  );
};

export default BookCard;
