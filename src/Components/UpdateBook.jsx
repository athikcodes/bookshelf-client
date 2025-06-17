import React, { useContext } from 'react';
import { useLoaderData } from 'react-router-dom';
import Swal from 'sweetalert2';
import { AuthContext } from '../context/AuthContext';

const UpdateBook = () => {
  const { user } = useContext(AuthContext);
  const { _id, photo, title, author, page, category, overview, statusis } = useLoaderData();

  const handleUpdateBookshelf = (e) => {
    e.preventDefault();
    const form = e.target;
    const UpdateBookshelf = {
      book_title: form.title.value,
      cover_photo: form.photo.value,
      book_author: form.author.value,
      page: parseInt(form.page.value),
      book_category: form.category.value,
      reading_status: form.statusis.value,
      overview: form.overview.value,
    };

    fetch(`https://bookshelf-code-server.vercel.app/books/${_id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(UpdateBookshelf)
    })
    .then(res => res.json())
    .then(data => {
      if (data.modifiedCount > 0) {
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Book updated successfully",
          showConfirmButton: false,
          timer: 1500
        });
      }
    });
  };

  return (
    <div className="max-w-3xl mx-auto mt-10 p-6 bg-white shadow rounded">

      <h2 className="text-2xl font-semibold mb-6 text-center">Update Book</h2>

      <form onSubmit={handleUpdateBookshelf} className="space-y-4">
        <input name="title" defaultValue={title} type="text" placeholder="Book Title" required className="input input-bordered w-full" />

        <input name="photo" defaultValue={photo} type="text" placeholder="Cover Photo URL" required className="input input-bordered w-full" />

        <input name="author" defaultValue={author} type="text" placeholder="Book Author" required className="input input-bordered w-full" />

        <input name="page" defaultValue={page} type="number" placeholder="Total Pages" required className="input input-bordered w-full" />

        <select name="category" defaultValue={category} className="select select-bordered w-full">
          <option>Fiction</option>
          <option>Non-Fiction</option>
          <option>Fantasy</option>
        </select>

        <select name="statusis" defaultValue={statusis} className="select select-bordered w-full">
          <option>Want-to-Read</option>
          <option>Reading</option>
          <option>Read</option>
        </select>

        <textarea name="overview" defaultValue={overview} placeholder="Book Overview" className="textarea textarea-bordered w-full" rows="4" required></textarea>

        <input type="text" value={user?.displayName || ''} readOnly className="input input-bordered w-full bg-gray-100" />

        <input type="email" value={user?.email || ''} readOnly className="input input-bordered w-full bg-gray-100" />

        <button type="submit" className="btn btn-primary w-full">Update Book</button>


      </form>
    </div>
  );
};

export default UpdateBook;
