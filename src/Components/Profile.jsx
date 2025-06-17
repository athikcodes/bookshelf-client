import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js';
import { auth } from '../firebase/firebase.init';


ChartJS.register(ArcElement, Tooltip, Legend);

const Profile = () => {
  const { user , getFreshToken} = useContext(AuthContext);
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  
  

  useEffect(() => {
    const fetchBooks = async () => {
      if (user?.email) {
        try {
          const token = await getFreshToken(); 
          const res = await fetch(`https://bookshelf-code-server.vercel.app/my-books?email=${user.email}`, {
            headers: {
              Authorization: `Bearer ${token}`,  // <-- Token add here
            },
          });
          if (!res.ok) throw new Error('Failed to fetch books');
          const data = await res.json();
          setBooks(data);
          setLoading(false);
        } catch (error) {
          console.error('Error fetching books:', error);
          setBooks([]);
          setLoading(false);
        }
      } else {
        setLoading(false);
      }
    };

    fetchBooks();
  }, [user]);

  if (!user) {
    return <p className="text-center mt-10">Please log in to view your profile.</p>;
  }

  // Calculate books by category
  const booksByCategory = books.reduce((acc, book) => {
    // Note: apnar backend e book category key ki "category" na "book_category" check kore nilam:
    const category = book.book_category || book.category || 'Unknown';
    acc[category] = (acc[category] || 0) + 1;
    return acc;
  }, {});

  const chartData = {
    labels: Object.keys(booksByCategory),
    datasets: [
      {
        label: 'Books by Category',
        data: Object.values(booksByCategory),
        backgroundColor: [
          '#FF6384',
          '#36A2EB',
          '#FFCE56',
          '#8AFF33',
          '#33FFE5',
          '#FF33A8',
          '#A833FF',
          '#FFA833',
        ],
        hoverOffset: 10,
      },
    ],
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 border rounded shadow">
      <div className="flex items-center space-x-4 mb-6">
        <img
          src={user.photoURL || 'https://i.ibb.co/Ndq5jZDx/1200px-To-Kill-a-Mockingbird-first-edition-cover.jpg'}
          alt={user.name || 'User'}
          className="w-20 h-20 rounded-full object-cover"
        />
        <div>
          <p className="font-semibold text-lg">{user.name || 'John Doe'}</p>
          <p className="text-gray-600">{user.email || 'johndoe@example.com'}</p>
        </div>
      </div>

      <p className="mb-4 font-semibold">
        Total Books: {loading ? 'Loading...' : books.length}
      </p>

      {loading ? (
        <p>Loading books data...</p>
      ) : books.length === 0 ? (
        <p>No books found in your bookshelf.</p>
      ) : (
        <div style={{ maxWidth: '400px', margin: '0 auto' }}>
          <Pie data={chartData} />
        </div>
      )}
    </div>
  );
};

export default Profile;
