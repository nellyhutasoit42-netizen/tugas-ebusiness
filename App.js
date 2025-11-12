import React, { useState } from "react";

function App() {
  const [data, setData] = useState([
    { id: 1, nama: "Jhon", tugas: "Website UMKM" },
    { id: 2, nama: "Jansen", tugas: "SPK LPSK" },
  ]);
  const [form, setForm] = useState({ nama: "", tugas: "" });
  const [editId, setEditId] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!form.nama || !form.tugas) return;
    if (editId) {
      setData(
        data.map((d) =>
          d.id === editId ? { ...d, nama: form.nama, tugas: form.tugas } : d
        )
      );
      setEditId(null);
    } else {
      const newData = {
        id: Date.now(),
        nama: form.nama,
        tugas: form.tugas,
      };
      setData([...data, newData]);
    }
    setForm({ nama: "", tugas: "" });
  };

  const handleEdit = (id) => {
    const item = data.find((d) => d.id === id);
    setForm({ nama: item.nama, tugas: item.tugas });
    setEditId(id);
  };

  const handleDelete = (id) => {
    setData(data.filter((d) => d.id !== id));
  };

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h2>Joki Tugas</h2>

      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          name="nama"
          value={form.nama}
          onChange={handleChange}
          placeholder="Nama"
          style={{ marginRight: "10px", padding: "5px" }}
        />
        <input
          type="text"
          name="tugas"
          value={form.tugas}
          onChange={handleChange}
          placeholder="Tugas"
          style={{ marginRight: "10px", padding: "5px" }}
        />
        <button onClick={handleSubmit} style={{ padding: "6px 12px" }}>
          {editId ? "Update" : "Tambah"}
        </button>
      </div>

      <table border="1" cellPadding="10" cellSpacing="0">
        <thead>
          <tr style={{ background: "#ddd" }}>
            <th>ID</th>
            <th>Nama</th>
            <th>Tugas</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {data.map((d) => (
            <tr key={d.id}>
              <td>{d.id}</td>
              <td>{d.nama}</td>
              <td>{d.tugas}</td>
              <td>
                <button
                  onClick={() => handleEdit(d.id)}
                  style={{ marginRight: "10px" }}
                >
                  Edit
                </button>
                <button onClick={() => handleDelete(d.id)}>Hapus</button>
              </td>
            </tr>
          ))}
          {data.length === 0 && (
            <tr>
              <td colSpan="4">Belum ada data</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;
