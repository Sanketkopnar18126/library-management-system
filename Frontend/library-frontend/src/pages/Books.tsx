import { useEffect, useState } from "react";
import api from "../services/api";
import { useDispatch, useSelector } from "react-redux";
import { setBooks } from "../features/bookSlice";
import Navbar from "../components/Navbar";
import AddBook from "../components/AddBook";
import type { RootState } from "../app/store";
import type { Book } from "../types";
import { toast } from "react-toastify";

const Books = () => {
  const dispatch = useDispatch();
  const { books } = useSelector((state: RootState) => state.books);
  const { user } = useSelector((state: RootState) => state.auth);

  const [editBook, setEditBook] = useState<Book|null>(null);

  const isAdmin = user?.role === "admin";

  const fetchBooks = async () => {
    const res = await api.get("/books");
    dispatch(setBooks(res.data));
  };

  useEffect(() => {
    fetchBooks();
  }, []);

const handleDelete = async (id: string) => {
  try {
    await api.delete(`/books/${id}`);
    toast.success("Book deleted");
    fetchBooks();
  } catch (error: any) {
    toast.error(error?.response?.data?.message || "Delete failed");
  }
};

const handleStatus = async (id: string, status: string) => {
  try {
    await api.patch(`/books/${id}/status`, { status });
    toast.success("Status updated");
    fetchBooks();
  } catch (error: any) {
    toast.error(error?.response?.data?.message || "Status update failed");
  }
};

  return (
    <>
      <Navbar />

      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">Books</h1>

        {isAdmin && (
          <AddBook
            refresh={fetchBooks}
            editBook={editBook}
            setEditBook={setEditBook}
          />
        )}

        {books.map((book) => (
          <div key={book.id} className="border p-4 mb-3 rounded shadow">
            <h2 className="font-bold">{book.title}</h2>
            <p>{book.author}</p>
            <p>Status: {book.status}</p>

            {!isAdmin && (
              <button
                onClick={() =>
                  handleStatus(
                    book.id,
                    book.status === "available"
                      ? "borrowed"
                      : "available"
                  )
                }
                className="bg-blue-500 text-white px-3 py-1 mt-2"
              >
                {book.status === "available" ? "Borrow" : "Return"}
              </button>
            )}

{isAdmin && (
  <div className="flex gap-2 mt-2">
    <button
      onClick={() => setEditBook(book)}
      className="bg-yellow-500 px-3 py-1"
    >
      Edit
    </button>

    <button
      onClick={() => handleDelete(book.id)}
      className="bg-red-500 text-white px-3 py-1"
    >
      Delete
    </button>

    {/* ✅ ADD THIS BELOW DELETE */}
    <button
      onClick={() =>
        handleStatus(
          book.id,
          book.status === "available" ? "borrowed" : "available"
        )
      }
      className="bg-blue-500 text-white px-3 py-1"
    >
      {book.status === "available" ? "Mark Borrowed" : "Mark Available"}
    </button>
  </div>
)}
          </div>
        ))}
      </div>
    </>
  );
};

export default Books;