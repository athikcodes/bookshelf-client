import React, { useEffect, useState, Suspense, useContext } from 'react';
import BookShelfCard from '../RouteShare/BookShelfCard';
import { AuthContext } from '../context/AuthContext';
import { Navigate, useNavigate } from 'react-router';



const Bookshelf = () => {
  const [books, setBooks] = useState([]);
  const { user ,getFreshToken} = useContext(AuthContext);
  const navigate = useNavigate()
  useEffect(() => {
    const fetchBooks = async () => {
      try {
        if (!user) return;

        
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
        setBooks([]);
      }
    };

    fetchBooks();
  }, [user]);


  return (
    <div>
      <Suspense fallback={"Loading books..."}>
        <BookShelfCard books={books} />
      </Suspense>
    </div>
  );
};

export default Bookshelf;
