import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import Swal from 'sweetalert2';
import { AuthContext } from '../context/AuthContext';


function BookDetailsPage() {
  const { id: bookId } = useParams();
  const { user, getFreshToken } = useContext(AuthContext);

  const [book, setBook] = useState(null);
  const [reviewText, setReviewText] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!bookId) return;
    setLoading(true);

    axios
      .get(`https://bookshelf-code-server.vercel.app/books/${bookId}`)
      .then((res) => {
        setBook(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load book');
        setLoading(false);
        
      });
  }, [bookId]);

  // Upvote handler
  const handleUpvote = async () => {
    if (!user) {
      Swal.fire('Oops!', 'Please login to upvote', 'warning');
      return;
    }
    if (user.email === book?.user_email) {
      Swal.fire('Oops!', "You can't upvote your own book", 'error');
      return;
    }

    // Optimistic UI update
    setBook(prev => ({ ...prev, upvotes: (prev.upvotes || 0) + 1 }));

    try {
      const token = await getFreshToken();

      const res = await axios.post(
        `https://bookshelf-code-server.vercel.app/books/${bookId}/upvote`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setBook(prev => ({ ...prev, upvotes: res.data.upvotes }));
      Swal.fire('Success!', 'You upvoted the book.', 'success');
    } catch (error) {
      // Rollback if failed
      setBook(prev => ({ ...prev, upvotes: (prev.upvotes || 1) - 1 }));
      Swal.fire('Error!', 'Failed to upvote. Try again later.', 'error');
    }
  };

  // Post or update review
  const handlePostReview = async () => {
    if (!user) {
      Swal.fire('Oops!', 'Please login to review', 'warning');
      return;
    }
    if (!reviewText.trim()) {
      Swal.fire('Oops!', 'Review cannot be empty', 'warning');
      return;
    }

    const newReview = {
      user_id: user.uid,
      user_name: user.displayName || user.email,
      content: reviewText,
    };

    // Optimistic update
    setBook(prevBook => {
      const updatedReviews = prevBook.reviews
        ? prevBook.reviews.filter(r => r.user_id !== user.uid)
        : [];
      return { ...prevBook, reviews: [...updatedReviews, newReview] };
    });

    try {
      const token = await getFreshToken();

      const res = await axios.post(
        `https://bookshelf-code-server.vercel.app/books/${bookId}/review`,
        newReview,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setBook(prevBook => ({
        ...prevBook,
        reviews: res.data.reviews || res.data || prevBook.reviews,
      }));

      setReviewText('');
      Swal.fire('Success!', 'Review posted successfully', 'success');
    } catch (err) {
      console.error(err);
      Swal.fire('Error!', 'Failed to post review', 'error');
      // rollback optimistic update
      setBook(prevBook => ({
        ...prevBook,
        reviews: prevBook.reviews?.filter(r => r.user_id !== user.uid),
      }));
    }
  };

  // Delete review
  const handleDeleteReview = async () => {
    if (!user) {
      Swal.fire('Oops!', 'Please login to delete review', 'warning');
      return;
    }

    const oldReviews = book.reviews;
    setBook(prevBook => ({
      ...prevBook,
      reviews: prevBook.reviews?.filter(r => r.user_id !== user.uid),
    }));

    try {
      const token = await getFreshToken();

      const res = await axios.delete(
        `https://bookshelf-code-server.vercel.app/books/${bookId}/review`,
        {
          headers: { Authorization: `Bearer ${token}` },
          data: { user_id: user.uid },
        }
      );

      setBook(prevBook => ({
        ...prevBook,
        reviews: res.data.reviews || res.data || prevBook.reviews,
      }));

      Swal.fire('Success!', 'Review deleted successfully', 'success');
    } catch (err) {
      console.error(err);
      Swal.fire('Error!', 'Failed to delete review', 'error');
      // rollback optimistic update
      setBook(prevBook => ({ ...prevBook, reviews: oldReviews }));
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;
  if (!book) return <p>No book found</p>;

  const userReview = user ? book.reviews?.find(r => r.user_id === user.uid) : null;

  return (
    <div className='shadow mt-12 max-w-3xl p-7 m-auto'>
      <h1 className='mb-4 font-semibold text-xl'>{book.title || book.book_title}</h1>
      <div>
        <img
          className='w-80 shadow'
          src={book.coverPhoto || book.cover_photo}
          alt={book.title}
          width='200'
        />
      </div>
      <div className='mt-5 mb-8'>
        <p className='mt-2 text-xl'>Author: {book.author || book.book_author}</p>
        <p className='mt-2 text-xl'>Pages: {book.total_page || 235}</p>
        <p className='mt-2 text-xl'>Category: {book.category || book.book_category}</p>
        <p className='mt-2 text-xl'>Overview: {'Not available'}</p>
        <p className='mt-2 text-xl'>
          Reading Status: {book.readingStatus || book.reading_status}
        </p>
        <p className='mt-2 text-xl'>
          Added by: {book.user_name || 'Unknown'} ({book.user_email || 'Unknown'})
        </p>
      </div>

      <hr />

      <button onClick={handleUpvote} className="btn btn-primary mt-3">
        👍 Upvote ({book.upvotes || 0})
      </button>

      <h3 className='mt-8 mb-2 text-2xl '>All Reviews Here</h3>
      {book.reviews?.length ? (
        <ul>
          {book.reviews.map((r, idx) => (
            <li key={idx} className="mb-3 shadow h-20">
              <p className='mb-1'>{r.user_name}:</p> {r.content}
              {user && r.user_id === user.uid && (
                <>
                  <button
                    onClick={() => setReviewText(r.content)}
                    style={{ marginLeft: 10 }}
                    className="btn btn-sm btn-outline mr-1"
                  >
                    Edit
                  </button>
                  <button
                    onClick={handleDeleteReview}
                    style={{ marginLeft: 5 }}
                    className="btn btn-sm btn-error "
                  >
                    Delete
                  </button>
                </>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p>No reviews yet</p>
      )}

      {user ? (
        <>
          <textarea
            rows='3'
            value={reviewText}
            onChange={(e) => setReviewText(e.target.value)}
            placeholder='Write your review'
            style={{ width: '100%' }}
            className="textarea textarea-bordered"
          />
          <button onClick={handlePostReview} style={{ marginTop: 10 }} className="btn btn-success">
            {userReview ? 'Update Review' : 'Post Review'}
          </button>
        </>
      ) : (
        <p>Please login to review</p>
      )}
    </div>
  );
}

export default BookDetailsPage;
