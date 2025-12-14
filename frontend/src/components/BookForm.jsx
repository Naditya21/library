import { useState } from "react";
import api from "../api";

export default function BookForm({ refresh }) {
  const [judul, setJudul] = useState("");
  const [penulis, setPenulis] = useState("");
  const [stok, setStok] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    await api.post("/books", { judul, penulis, stok });
    setJudul("");
    setPenulis("");
    setStok("");
    refresh();
  };

  return (
    <>
      <h2>Tambah Buku</h2>
      <form onSubmit={submit}>
        <input
          placeholder="Judul Buku"
          value={judul}
          onChange={(e) => setJudul(e.target.value)}
        />
        <input
          placeholder="Penulis"
          value={penulis}
          onChange={(e) => setPenulis(e.target.value)}
        />
        <input
          placeholder="Stok"
          value={stok}
          onChange={(e) => setStok(e.target.value)}
        />
        <button type="submit">Simpan</button>
      </form>
    </>
  );
}
