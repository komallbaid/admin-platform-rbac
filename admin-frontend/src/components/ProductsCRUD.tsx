import React, { useState, useEffect } from "react";

const API_URL = "/api/product";

function ProductsCRUD() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ title: "", price: "", createdBy: "" });
  const [editingId, setEditingId] = useState(null);

  const loadProducts = () => {
    fetch(API_URL, { headers: { "x-user-role": "admin" } })
      .then(res => res.json())
      .then(data => setProducts(data));
  };

  useEffect(loadProducts, []);

  async function handleSubmit(e) {
    e.preventDefault();
    const method = editingId ? "PUT" : "POST";
    const url = editingId ? `${API_URL}/${editingId}` : API_URL;
    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json", "x-user-role": "admin" },
      body: JSON.stringify({ ...form, price: parseFloat(form.price) }),
    });
    setForm({ title: "", price: "", createdBy: "" });
    setEditingId(null);
    loadProducts();
  }

  async function handleDelete(id) {
    await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
      headers: { "x-user-role": "admin" }
    });
    loadProducts();
  }

  function handleEdit(id) {
    const product = products.find((p) => p.id === id);
    setForm({ title: product.title, price: String(product.price), createdBy: String(product.createdBy) });
    setEditingId(id);
  }

  return (
    <div>
      <form className="mb-8 bg-gray-50 p-6 rounded-lg" onSubmit={handleSubmit}>
        <div className="flex flex-col gap-4">
          <input className="border rounded px-2 py-1" placeholder="Title" value={form.title}
            onChange={e => setForm(f => ({ ...f, title: e.target.value }))} required />
          <input className="border rounded px-2 py-1" type="number" placeholder="Price" value={form.price}
            onChange={e => setForm(f => ({ ...f, price: e.target.value }))} required />
          <input className="border rounded px-2 py-1" placeholder="createdBy (User id)" value={form.createdBy}
            onChange={e => setForm(f => ({ ...f, createdBy: e.target.value }))} required />
          <button className="bg-cyan-600 text-white px-6 py-2 rounded shadow font-bold mx-auto" type="submit">
            {editingId ? "Update" : "Create"}
          </button>
        </div>
      </form>
      <table className="w-full border-separate border-spacing-y-2">
        <thead>
          <tr>
            <th className="bg-cyan-50 text-cyan-700 rounded-tl-lg px-4 py-2">id</th>
            <th className="bg-cyan-50 text-cyan-700 px-4 py-2">title</th>
            <th className="bg-cyan-50 text-cyan-700 px-4 py-2">price</th>
            <th className="bg-cyan-50 text-cyan-700 px-4 py-2">createdBy</th>
            <th className="bg-cyan-50 text-cyan-700 rounded-tr-lg px-4 py-2 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id} className="hover:bg-cyan-100 transition">
              <td className="bg-white font-semibold rounded-l-lg shadow px-4 py-2">{product.id}</td>
              <td className="bg-white">{product.title}</td>
              <td className="bg-white">{product.price}</td>
              <td className="bg-white">{product.createdBy}</td>
              <td className="bg-white rounded-r-lg text-right">
                <button className="bg-cyan-600 hover:bg-cyan-700 text-white px-4 py-2 font-semibold rounded shadow-md ring-1 ring-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition mr-2"
                  onClick={() => handleEdit(product.id)}>Edit</button>
                <button className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 font-semibold rounded shadow-md ring-1 ring-red-200 focus:outline-none focus:ring-2 focus:ring-red-400 transition"
                  onClick={() => handleDelete(product.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProductsCRUD;
