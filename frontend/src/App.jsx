import { useEffect, useState } from "react";
import api from "./api";
import BookForm from "./components/BookForm";
import BookList from "./components/BookList";
import "./index.css";

export default function App() {
  const [books, setBooks] = useState([]);

  // state inline edit
  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({
    judul: "",
    penulis: "",
    stok: ""
  });

  // =====================
  // GET DATA
  // =====================
  const fetchBooks = async () => {
    const res = await api.get("/books");
    setBooks(res.data);
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  // =====================
  // CREATE
  // =====================
  const handleAdd = async (book) => {
    const res = await api.post("/books", book);
    setBooks([...books, res.data]);
  };

  // =====================
  // DELETE
  // =====================
  const handleDelete = async (id) => {
    await api.delete(`/books/${id}`);
    setBooks(books.filter((b) => b.id !== id));
  };

  // =====================
  // INLINE EDIT
  // =====================
  const handleEdit = (book) => {
    setEditId(book.id);
    setEditData({
      judul: book.judul,
      penulis: book.penulis,
      stok: book.stok
    });
  };

  const handleChange = (e) => {
    setEditData({
      ...editData,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = async (id) => {
    await api.put(`/books/${id}`, editData);

    setBooks(
      books.map((b) =>
        b.id === id ? { ...b, ...editData } : b
      )
    );

    setEditId(null);
  };

  const handleCancel = () => {
    setEditId(null);
  };

  // =====================
  // RENDER
  // =====================
  return (
    <div className="container">
      <h1>Sistem Peminjaman Buku</h1>

      <BookForm onAdd={handleAdd} />

      <BookList
        books={books}
        editId={editId}
        editData={editData}
        onEdit={handleEdit}
        onChange={handleChange}
        onSave={handleSave}
        onCancel={handleCancel}
        onDelete={handleDelete}
      />
    </div>
  );
}
