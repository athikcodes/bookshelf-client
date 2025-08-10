import { useContext, useState } from "react";
import Swal from "sweetalert2";
import { AuthContext } from "../context/AuthContext";

const AddBook = () => {
  const { user, getFreshToken } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    book_title: "",
    cover_photo: "",
    total_page: "",
    book_author: "",
    book_category: "Fiction",
    reading_status: "Want-to-Read",
    book_overview: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user) {
      Swal.fire("Error", "You must be logged in to add a book.", "error");
      return;
    }

    try {
      const token = await getFreshToken();

      const newBook = {
        ...formData,
        total_page: parseInt(formData.total_page),
        upvotes: 0,  // এখানে s যোগ করেছি
        user_name: user?.displayName,
        user_email: user?.email,
        shared: false,
      };

      console.log("Posting new book:", newBook);

      const res = await fetch("https://bookshelf-code-server.vercel.app/my-books", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(newBook),
      });

      console.log("Response status:", res.status);

      const data = await res.json();

      console.log("Response data:", data);

      if (data.insertedId) {
        Swal.fire("Success!", "You added a book.", "success");
        setFormData({
          book_title: "",
          cover_photo: "",
          total_page: "",
          book_author: "",
          book_category: "Fiction",
          reading_status: "Want-to-Read",
          book_overview: "",
        });
      } else {
        throw new Error("Failed to add book");
      }
    } catch (error) {
      console.error(error);
      Swal.fire("Error", error.message || "Failed to add book.", "error");
    }
  };

  return (
    <div className="max-w-3xl mx-auto mt-10 p-6 bg-white shadow rounded">
      <h2 className="text-2xl font-semibold mb-6 text-center">Add a New Book</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="book_title"
          onChange={handleChange}
          value={formData.book_title}
          type="text"
          placeholder="Book Title"
          required
          className="input input-bordered w-full"
        />

        <input
          name="cover_photo"
          onChange={handleChange}
          value={formData.cover_photo}
          type="text"
          placeholder="Cover Photo URL"
          required
          className="input input-bordered w-full"
        />

        <input
          name="book_author"
          onChange={handleChange}
          value={formData.book_author}
          type="text"
          placeholder="Book Author"
          required
          className="input input-bordered w-full"
        />

        <input
          name="total_page"
          onChange={handleChange}
          value={formData.total_page}
          type="number"
          placeholder="Total Pages"
          required
          className="input input-bordered w-full"
        />

        <select
          name="book_category"
          onChange={handleChange}
          value={formData.book_category}
          className="select select-bordered w-full"
        >
          <option>Fiction</option>
          <option>Non-Fiction</option>
          <option>Fantasy</option>
        </select>

        <select
          name="reading_status"
          onChange={handleChange}
          value={formData.reading_status}
          className="select select-bordered w-full"
        >
          <option>Want-to-Read</option>
          <option>Reading</option>
          <option>Read</option>
        </select>

        <textarea
          name="book_overview"
          onChange={handleChange}
          value={formData.book_overview}
          placeholder="Book Overview"
          className="textarea textarea-bordered w-full"
          rows="4"
          required
        ></textarea>

        <input
          type="text"
          value={user?.displayName || ""}
          readOnly
          className="input input-bordered w-full bg-gray-100"
        />
        <input
          type="email"
          value={user?.email || ""}
          readOnly
          className="input input-bordered w-full bg-gray-100"
        />

        <button type="submit" className="btn btn-primary w-full">
          Add Book
        </button>
      </form>
    </div>
  );
};

export default AddBook;
