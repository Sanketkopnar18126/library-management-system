import { useEffect, useState } from "react";
import api from "../services/api";
import type { Book } from "../types";
import { toast } from "react-toastify";

interface Props {
  refresh: () => void;
  editBook: Book | null;
  setEditBook: (book: Book | null) => void;
}

const AddBook = ({ refresh, editBook, setEditBook }: Props) => {
  const [title, setTitle] = useState(editBook?.title || "");
  const [author, setAuthor] = useState(editBook?.author || "");
  const [year, setYear] = useState(
    editBook?.publishedYear?.toString() || ""
  );
  const [status, setStatus] = useState(editBook?.status || "available");


  useEffect(() => {
  if (editBook) {
    setTitle(editBook.title);
    setAuthor(editBook.author);
    setYear(editBook.publishedYear.toString());
    setStatus(editBook.status);
  }
}, [editBook]);
 const handleSubmit = async () => {
  // ✅ FRONTEND VALIDATION
  if (!title.trim()) {
    toast.error("Title is required");
    return;
  }

  if (!author.trim()) {
    toast.error("Author is required");
    return;
  }

  if (!year || isNaN(Number(year))) {
    toast.error("Valid year is required");
    return;
  }

  try {
    if (editBook) {
      await api.put(`/books/${editBook.id}`, {
        title,
        author,
        publishedYear: Number(year),
        status,
      });

      toast.success("Book updated successfully");
      setEditBook(null);
    } else {
      await api.post("/books", {
        title,
        author,
        publishedYear: Number(year),
        status,
      });

      toast.success("Book added successfully");
    }

    setTitle("");
    setAuthor("");
    setYear("");
    setStatus("available");

    refresh();
  } catch (error: any) {
    const message =
      error?.response?.data?.message || "Something went wrong";

    toast.error(message);
  }
};
  return (
    <div className="mb-4 flex gap-2">
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Title"
        className="border p-2"
      />
      <input
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
        placeholder="Author"
        className="border p-2"
      />
      <input
        value={year}
        onChange={(e) => setYear(e.target.value)}
        placeholder="Year"
        className="border p-2"
      />
      <button
        onClick={handleSubmit}
        className="bg-green-500 text-white px-3"
      >
        {editBook ? "Update" : "Add"}
      </button>
    </div>
  );
};

export default AddBook;