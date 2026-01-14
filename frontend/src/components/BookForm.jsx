import { useState } from "react";
import api from "../api";

export default function BookForm({ refresh }) {
  const [judul, setJudul] = useState("");
  const [penulis, setPenulis] = useState("");
  const [stok, setStok] = useState("");

  const submit = async (e) => {
    e.preventDefault();

    if (!judul || !penulis || !stok) {
      return alert("Semua field wajib diisi!");
    }

    await api.post("/books", { judul, penulis, stok: Number(stok) });

    setJudul("");
    setPenulis("");
    setStok("");
    refresh();
  };

  return (
    <div className="card bookCard">
      <div className="bookHeader">
        <div className="badge" style={{ justifyContent: "center" }}>
          Tambah Data Buku
        </div>

        <h2 className="bookTitle">Input Buku</h2>
        <p className="bookSubtitle">
          Isi data buku baru untuk dimasukkan ke sistem.
        </p>
      </div>

      <form className="bookForm" onSubmit={submit}>
        <div className="field">
          <label className="label" htmlFor="judul">
            Judul Buku
          </label>
          <input
            id="judul"
            name="judul"
            className="input"
            placeholder="Contoh: Atomic Habits"
            value={judul}
            onChange={(e) => setJudul(e.target.value)}
            autoComplete="off"
          />
        </div>

        <div className="field">
          <label className="label" htmlFor="penulis">
            Penulis
          </label>
          <input
            id="penulis"
            name="penulis"
            className="input"
            placeholder="Contoh: James Clear"
            value={penulis}
            onChange={(e) => setPenulis(e.target.value)}
            autoComplete="off"
          />
        </div>

        <div className="field">
          <label className="label" htmlFor="stok">
            Stok
          </label>
          <input
            id="stok"
            name="stok"
            className="input"
            placeholder="0"
            type="number"
            min="0"
            value={stok}
            onChange={(e) => setStok(e.target.value)}
          />
        </div>

        <button className="btn btn-primary bookBtn" type="submit">
          Simpan Buku
        </button>
      </form>
    </div>
  );
}
