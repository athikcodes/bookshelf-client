import React, { useEffect, useState, useContext } from 'react';
import BookShelfCard from '../RouteShare/BookShelfCard';
import { AuthContext } from '../context/AuthContext';

const Bookshelf = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { user, getFreshToken } = useContext(AuthContext);

  useEffect(() => {
    const fetchBooks = async () => {
      if (!user) {
        setBooks([]);
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const token = await getFreshToken();

        const res = await fetch('https://bookshelf-code-server.vercel.app/books', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
        });

        if (!res.ok) throw new Error('Failed to fetch books');

        const data = await res.json();
        setBooks(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error('Error fetching books:', err);
        setError(err.message || 'Something went wrong');
        setBooks([]);
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, [user, getFreshToken]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-white">
        <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-green-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center mt-10 text-red-600">
        <p>Error: {error}</p>
      </div>
    );
  }

  if (books.length === 0) {
    return (
      <div className="text-center mt-10">
        <p>No books found.</p>
      </div>
    );
  }

  return (
    <div>
      <BookShelfCard books={books} />
    </div>
  );
};

export default Bookshelf;
