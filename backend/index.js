const express = require("express");
const cors = require("cors");
const pool = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

// =====================
// TEST SERVER
// =====================
app.get("/", (req, res) => {
  res.send("Backend jalan 🚀");
});

// =====================
// BOOK CRUD
// =====================

// CREATE
app.post("/books", async (req, res) => {
  const { judul, penulis, stok } = req.body;
  const result = await pool.query(
    "INSERT INTO books (judul, penulis, stok) VALUES ($1,$2,$3) RETURNING *",
    [judul, penulis, stok]
  );
  res.json(result.rows[0]);
});

// READ
app.get("/books", async (req, res) => {
  const result = await pool.query("SELECT * FROM books ORDER BY id ASC");
  res.json(result.rows);
});

// UPDATE
app.put("/books/:id", async (req, res) => {
  const { id } = req.params;
  const { judul, penulis, stok } = req.body;
  await pool.query(
    "UPDATE books SET judul=$1, penulis=$2, stok=$3 WHERE id=$4",
    [judul, penulis, stok, id]
  );
  res.json({ message: "Buku diupdate" });
});

// DELETE
app.delete("/books/:id", async (req, res) => {
  const { id } = req.params;
  await pool.query("DELETE FROM books WHERE id=$1", [id]);
  res.json({ message: "Buku dihapus" });
});

// =====================
// RUN SERVER
// =====================
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
