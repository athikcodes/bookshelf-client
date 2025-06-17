import React from 'react';
import { Link } from 'react-router-dom'; 



const BookCard = ({boo}) => {
    const {_id,title,upvotes,category,coverPhoto,author,readingStatus}=boo
    return (
        <div className="card flex justify-center text-center   w-72 pt-3 m-auto shadow-lg">
  <div className="">

    <figure>
    <img className='w-50 h-60 '
      src={coverPhoto}
      alt="Shoes" />
  </figure>
    <div className='text-center mt-3'>
    <h2 className=""><strong>Card Title</strong> : {title}</h2>
    <p><strong>author: </strong>{author}</p>
    <p><strong>category: </strong>{category}</p>
    <p><strong>upvotes: </strong>{upvotes}</p>
    
    </div>
  </div>
 <Link to={`/bookDetails/${_id}`} className="btn btn-primary my-2">View Page</Link>
</div>
    );
};

export default BookCard;