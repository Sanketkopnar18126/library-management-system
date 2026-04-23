import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setBooks } from "../features/bookSlice";
import api from "../services/api";
import Navbar from "../components/Navbar";
import type { RootState } from "../app/store";

const AdminDashboard = () => {
  const dispatch = useDispatch();
  const fetchStats = async () => {
    const res = await api.get("/books");
    dispatch(setBooks(res.data));
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const { books } = useSelector((state: RootState) => state.books);

  const totalBooks = books.length;
  const borrowedBooks = books.filter(b => b.status === "borrowed").length;
  const availableBooks = totalBooks - borrowedBooks;

  return (
    <>
      <Navbar />
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold text-gray-800">Total Books</h2>
            <p className="text-4xl font-bold text-indigo-600 mt-2">{totalBooks}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold text-gray-800">Available Books</h2>
            <p className="text-4xl font-bold text-green-600 mt-2">{availableBooks}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold text-gray-800">Borrowed Books</h2>
            <p className="text-4xl font-bold text-red-600 mt-2">{borrowedBooks}</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-4">Recent Books</h2>
          {books.length === 0 ? (
            <p className="text-gray-500">No books found.</p>
          ) : (
            <ul className="space-y-4">
              {books.slice(0, 5).map((book) => (
                <li key={book.id} className="flex justify-between items-center p-3 border-b">
                  <div>
                    <h3 className="font-medium">{book.title}</h3>
                    <p className="text-sm text-gray-500">{book.author}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    book.status === "available"
                      ? "bg-green-100 text-green-800"
                      : "bg-red-100 text-red-800"
                  }`}>
                    {book.status}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;