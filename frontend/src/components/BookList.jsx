export default function BookList({
  books,
  editId,
  editData,
  onEdit,
  onChange,
  onSave,
  onCancel,
  onDelete
}) {
  return (
    <table border="1" cellPadding="8" style={{ marginTop: "20px", width: "100%" }}>
      <thead>
        <tr>
          <th>No</th>
          <th>Judul</th>
          <th>Penulis</th>
          <th>Stok</th>
          <th>Aksi</th>
        </tr>
      </thead>

      <tbody>
        {books.map((book, index) => (
          <tr key={book.id}>
            <td>{index + 1}</td>

            {/* JUDUL */}
            <td>
              {editId === book.id ? (
                <input
                  type="text"
                  name="judul"
                  value={editData.judul}
                  onChange={onChange}
                />
              ) : (
                book.judul
              )}
            </td>

            {/* PENULIS */}
            <td>
              {editId === book.id ? (
                <input
                  type="text"
                  name="penulis"
                  value={editData.penulis}
                  onChange={onChange}
                />
              ) : (
                book.penulis
              )}
            </td>

            {/* STOK */}
            <td>
              {editId === book.id ? (
                <input
                  type="number"
                  name="stok"
                  value={editData.stok}
                  onChange={onChange}
                />
              ) : (
                book.stok
              )}
            </td>

            {/* AKSI */}
            <td>
              {editId === book.id ? (
                <>
                  <button onClick={() => onSave(book.id)}>Simpan</button>
                  <button onClick={onCancel} style={{ marginLeft: "5px" }}>
                    Batal
                  </button>
                </>
              ) : (
                <>
                  <button onClick={() => onEdit(book)}>Edit</button>
                  <button
                    onClick={() => onDelete(book.id)}
                    style={{ marginLeft: "5px" }}
                  >
                    Hapus
                  </button>
                </>
              )}
            </td>
          </tr>
        ))}

        {books.length === 0 && (
          <tr>
            <td colSpan="5" style={{ textAlign: "center" }}>
              Data buku kosong
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
}
