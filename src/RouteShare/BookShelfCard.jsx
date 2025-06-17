import React, { use } from 'react';
import BookCard from './BookCard';

const BookShelfCard = ({books}) => {
    
  
    return (
         <div className='max-w-11/12 m-auto mt-14'>
       <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-10'>
         {
            books.map(boo =><BookCard key={boo._id} boo={boo}></BookCard>)
         }
       </div>
    </div>
    );
};

export default BookShelfCard;