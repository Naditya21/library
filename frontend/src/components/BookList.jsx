export default function BookList({
  books,
  editId,
  editData,
  onEdit,
  onChange,
  onSave,
  onCancel,
  onDelete,
}) {
  return (
    <div className="listWrap">
      {/* Header kecil */}
      <div className="listHeader">
        <div>
          <div className="badge listBadge">Daftar Buku</div>
          <div className="listMeta">
            Total: <b>{books.length}</b> buku
          </div>
        </div>
      </div>

      <div className="tableWrap">
        <table className="table">
          <thead>
            <tr>
              <th style={{ width: 60 }}>No</th>
              <th>Judul</th>
              <th>Penulis</th>
              <th style={{ width: 120 }}>Stok</th>
              <th style={{ width: 240, textAlign: "right" }}>Aksi</th>
            </tr>
          </thead>

          <tbody>
            {books.map((b, idx) => {
              const isEdit = editId === b.id;

              return (
                <tr key={b.id} className="row">
                  {/* No */}
                  <td className="cell muted">{idx + 1}</td>

                  {/* Judul */}
                  <td className="cell">
                    {isEdit ? (
                      <input
                        className="input input-sm"
                        name="judul"
                        value={editData.judul}
                        onChange={onChange}
                      />
                    ) : (
                      <div className="titleCell">
                        <div className="titleText">{b.judul}</div>
                        <div className="subText">ID: {b.id}</div>
                      </div>
                    )}
                  </td>

                  {/* Penulis */}
                  <td className="cell">
                    {isEdit ? (
                      <input
                        className="input input-sm"
                        name="penulis"
                        value={editData.penulis}
                        onChange={onChange}
                      />
                    ) : (
                      <span>{b.penulis}</span>
                    )}
                  </td>

                  {/* Stok */}
                  <td className="cell">
                    {isEdit ? (
                      <input
                        className="input input-sm"
                        name="stok"
                        type="number"
                        value={editData.stok}
                        onChange={onChange}
                        style={{ maxWidth: 110 }}
                      />
                    ) : (
                      <span className={`pill ${Number(b.stok) <= 3 ? "pill-danger" : "pill-ok"}`}>
                        {Number(b.stok) <= 3 ? "Stok menipis" : "Available"} • {b.stok}
                      </span>
                    )}
                  </td>

                  {/* Aksi */}
                  <td className="cell" style={{ textAlign: "right" }}>
                    <div className="actions">
                      {isEdit ? (
                        <>
                          <button
                            className="btn btn-primary btn-sm"
                            type="button"
                            onClick={() => onSave(b.id)}
                          >
                            Save
                          </button>
                          <button
                            className="btn btn-ghost btn-sm"
                            type="button"
                            onClick={onCancel}
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            className="btn btn-primary btn-sm"
                            type="button"
                            onClick={() => onEdit(b)}
                          >
                            Edit
                          </button>
                          <button
                            className="btn btn-danger btn-sm"
                            type="button"
                            onClick={() => onDelete(b.id)}
                          >
                            Hapus
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {books.length === 0 && (
          <div className="emptyState">
            <div className="emptyIcon">📚</div>
            <div className="emptyTitle">Belum ada data buku</div>
            <div className="emptySub">
              Tambahkan buku pertama menggunakan form di sebelah kiri.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
