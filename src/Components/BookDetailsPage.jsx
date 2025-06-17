import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';

function BookDetailsPage({ user, token }) {
  const { id: bookId } = useParams();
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


  //upvote
  const handleUpvote = async () => {
  if (!user) return alert('Please login to upvote');
  if (user.email === book?.user_info?.email) return alert("Can't upvote your own book");

  // Optimistic UI update
  setBook(prev => ({ ...prev, upvotes: (prev.upvotes || 0) + 1 }));

  try {
    const res = await axios.post(
      `https://bookshelf-code-server.vercel.app/books/${bookId}/upvote`,
      {},
      
    );
    // Use server response to set actual upvotes count
    setBook(prev => ({ ...prev, upvotes: res.data.upvotes }));
  } catch (error) {
    // Rollback optimistic update on failure
    setBook(prev => ({ ...prev, upvotes: (prev.upvotes || 1) - 1 }));
    // Optionally show no alert for better UX
  }

};





  // Post or update review
  const handlePostReview = async () => {
    if (!user) return alert('Please login to review');
    if (!reviewText.trim()) return alert('Review cannot be empty');

    try {
      const res = await axios.post(
        `https://bookshelf-code-server.vercel.app/books/${bookId}/review`,
        {
          user_id: user.uid,
          user_name: user.displayName || user.email,
          content: reviewText,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // res.data expected to be updated reviews array
      setBook(prevBook => ({
        ...prevBook,
        reviews: res.data.reviews || res.data || prevBook.reviews,
      }));
      setReviewText('');
    } catch (err) {
      console.error(err);
      alert('Failed to post review');
    }
  };

  // Delete review
  const handleDeleteReview = async () => {
    if (!user) return alert('Please login to delete review');

    try {
      const res = await axios.delete(
        `https://bookshelf-code-server.vercel.app/books/${bookId}/review`,
        {
          headers: { Authorization: `Bearer ${token}` },
          data: { user_id: user.uid },
        }
      );

      // res.data expected to be updated reviews array or book object with reviews
      setBook(prevBook => ({
        ...prevBook,
        reviews: res.data.reviews || res.data || prevBook.reviews,
      }));
    } catch (err) {
      console.error(err);
      alert('Failed to delete review');
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;
  if (!book) return <p>No book found</p>;

  const userReview = user ? book.reviews?.find(r => r.user_id === user.uid) : null;

  return (
    <div style={{ padding: 20, maxWidth: 600, margin: 'auto' }}>
      <h1>{book.title || 'N/A'}</h1>
      <img src={book.coverPhoto} alt={book.title} width="200" />
      <p><strong>Author:</strong> {book.author || 'Not available'}</p>
      <p><strong>Pages:</strong> {'N/A'}</p>
      <p><strong>Category:</strong> {book.category || 'Not available'}</p>
      <p><strong>Overview:</strong> {'Not available'}</p>
      <p><strong>Reading Status:</strong> {book.readingStatus || 'N/A'}</p>
      <p><strong>Added by:</strong> {book.user_info?.name || 'Unknown'} ({book.user_info?.email || 'Unknown'})</p>

      <hr />
      
    <button onClick={handleUpvote}>
  👍 Upvote ({book.upvotes || 0})
</button>

<h3>Reviews</h3>
      {book.reviews?.length ? (
        <ul>
          {book.reviews.map((r, idx) => (
            <li key={idx}>
              <strong>{r.user_name}:</strong> {r.content}
              {user && r.user_id === user.uid && (
                <>
                  <button onClick={() => setReviewText(r.content)} style={{ marginLeft: 10 }}>Edit</button>
                  <button onClick={handleDeleteReview} style={{ marginLeft: 5 }}>Delete</button>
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
            rows="3"
            value={reviewText}
            onChange={(e) => setReviewText(e.target.value)}
            placeholder="Write your review"
            style={{ width: '100%' }}
          />
          <button onClick={handlePostReview} style={{ marginTop: 10 }}>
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
