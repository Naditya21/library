import { useEffect, useState } from "react";
import api from "./api";
import BookForm from "./components/BookForm";
import BookList from "./components/BookList";
import AuthForm from "./components/AuthForm";
import "./index.css";

export default function App() {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);

  const [books, setBooks] = useState([]);

  // state inline edit
  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({
    judul: "",
    penulis: "",
    stok: "",
  });

  // =====================
  // AUTH CHECK
  // =====================
  const loadUser = async () => {
    setChecking(true);

    try {
      const res = await api.get("/me"); // token otomatis dari api interceptor
      setUser(res.data);
    } catch (err) {
      localStorage.removeItem("token");
      setUser(null);
    }

    setChecking(false);
  };

  // =====================
  // GET BOOKS
  // =====================
  const fetchBooks = async () => {
    const res = await api.get("/books");
    setBooks(res.data);
  };

  useEffect(() => {
    loadUser();
  }, []);

  // kalau user udah login, baru fetch books
  useEffect(() => {
    if (user) fetchBooks();
  }, [user]);

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
    setBooks([]);
  };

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
      stok: book.stok,
    });
  };

  const handleChange = (e) => {
    setEditData({
      ...editData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = async (id) => {
    await api.put(`/books/${id}`, editData);

    setBooks(books.map((b) => (b.id === id ? { ...b, ...editData } : b)));

    setEditId(null);
  };

  const handleCancel = () => {
    setEditId(null);
  };

  // =====================
  // RENDER
  // =====================
  if (checking) return <div className="container">Loading...</div>;

  // ✅ kalau belum login
  if (!user) {
    return <AuthForm onSuccess={loadUser} />;
  }

  // ✅ kalau sudah login
  return (
  <div className="container">
    {/* HEADER */}
    <div className="card" style={{ padding: 18, marginBottom: 18 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
        <div>
          <div className="badge">Authenticated</div>
          <h1 className="title" style={{ marginTop: 10 }}>Sistem Peminjaman Buku</h1>
          <p className="subtitle">
            Kelola data buku: tambah, edit, hapus, dan stok.
          </p>
        </div>

        <div style={{ textAlign: "right" }}>
          <div style={{ color: "var(--muted)", fontSize: 13 }}>Login sebagai</div>
          <div style={{ fontWeight: 800, marginTop: 3 }}>{user.name}</div>
          <div style={{ color: "var(--muted)", fontSize: 13 }}>{user.email}</div>

          <button
            className="btn btn-danger"
            style={{ marginTop: 10, width: "100%" }}
            onClick={logout}
          >
            Logout
          </button>
        </div>
      </div>
    </div>

    {/* CONTENT GRID */}
    <div style={{
      display: "grid",
      gridTemplateColumns: "360px 1fr",
      gap: 18,
      alignItems: "start"
    }}>
      {/* LEFT: FORM */}
      <div className="card" style={{ padding: 18 }}>
        <div className="badge">Tambah Buku</div>
        <h2 style={{ margin: "12px 0 0", fontSize: 18 }}>Input Buku</h2>
        <p className="subtitle" style={{ marginTop: 8 }}>
          Isi data buku baru untuk dimasukkan ke sistem.
        </p>

        <div style={{ marginTop: 14 }}>
          <BookForm onAdd={handleAdd} />
        </div>
      </div>

      {/* RIGHT: LIST */}
      <div className="card" style={{ padding: 18 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
          <div>
            <div className="badge">Data Buku</div>
            <h2 style={{ margin: "12px 0 0", fontSize: 18 }}>Daftar Buku</h2>
            <p className="subtitle" style={{ marginTop: 8 }}>
              Total buku: <b>{books.length}</b>
            </p>
          </div>

          <button className="btn btn-ghost" onClick={fetchBooks}>
            Refresh
          </button>
        </div>

        <hr className="hr" />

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
    </div>

    {/* RESPONSIVE FIX */}
    <style>{`
      @media (max-width: 900px){
        .container > div[style*="grid-template-columns"]{
          grid-template-columns: 1fr !important;
        }
      }
    `}</style>
  </div>
);
}
