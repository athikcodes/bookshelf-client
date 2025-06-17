import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import Swal from 'sweetalert2';
import { Link } from 'react-router-dom';
import { auth } from '../firebase/firebase.init';
 // jekhane apnar firebase setup ache

const MyBook = () => {
  const { user , getFreshToken} = useContext(AuthContext);
  const [myBooks, setMyBooks] = useState([]);

  // Function to get the current user's Firebase ID token
  
  useEffect(() => {
    const fetchBooks = async () => {
      if (user?.email) {
        try {
          const token = await getFreshToken(); 

          const res = await fetch(`https://bookshelf-code-server.vercel.app/my-books?email=${user.email}`, {
            headers: {
              'Authorization': `Bearer ${token}`,   
            },
          });

          if (!res.ok) throw new Error('Failed to fetch');
          const data = await res.json();
          setMyBooks(Array.isArray(data) ? data : []);
        } catch (error) {
          setMyBooks([]);
          console.error("Error fetching books:", error.message);
        }
      }
    };

    fetchBooks();
  }, []);

  const handleDelete = async (bookId) => {
    Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!',
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const token = await getFreshToken(); 
          const res = await fetch(`https://bookshelf-code-server.vercel.app/my-books/${bookId}`, {
            method: 'DELETE',
            headers: {
              'Authorization': `Bearer ${token}`,  // <-- ekhane token boshano holo
            },
          });

          const data = await res.json();

          if (data.deletedCount === 1 || data.message === 'Book deleted successfully') {
            Swal.fire('Deleted!', 'Your book has been deleted.', 'success');
            setMyBooks(prev => prev.filter(book => book._id !== bookId));
          } else {
            Swal.fire('Failed!', 'Could not delete the book.', 'error');
          }
        } catch (err) {
          Swal.fire('Error!', 'An error occurred.', 'error');
          console.error(err);
        }
      }
    });
  };

  if (!user?.email) {
    return <p className="text-center mt-10">Please log in to view your books.</p>;
  }

  if (myBooks.length === 0) {
    return <p className="text-center mt-10">No books found.</p>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 text-center">
      {myBooks.map(book => (
        <div key={book._id} className="p-4 shadow-md mt-11 w-70 max-w-11/12 m-auto">
          <div className="flex justify-center">
            <img src={book.cover_photo} alt={book.book_title} />
          </div>
          <h3 className="font-bold">Title: {book.book_title}</h3>
          <p>Author: {book.book_author}</p>
          <p>Category: {book.book_category}</p>
          <p>Status: {book.reading_status}</p>
          <div className="mt-2 space-x-2">
            <Link to={`/updateBook/${book._id}`} className="btn btn-sm btn-info">Update</Link>
            <button onClick={() => handleDelete(book._id)} className="btn btn-sm btn-error">Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default MyBook;
