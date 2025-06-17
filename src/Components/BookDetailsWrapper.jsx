
import React, { useContext } from 'react';
import { useParams } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import BookDetailsPage from './BookDetailsPage';


const BookDetailsWrapper = () => {
  const { user, token } = useContext(AuthContext);
  const { id } = useParams();

  return <BookDetailsPage user={user} token={token} bookId={id} />;
};

export default BookDetailsWrapper;
