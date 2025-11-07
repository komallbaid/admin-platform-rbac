import React, { useState, useEffect } from "react";

const API_URL = "/api/user";

function UsersCRUD() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", role: "" });
  const [editingId, setEditingId] = useState(null);

  // Fetch users on mount and on change
  const loadUsers = () => {
    fetch(API_URL, { headers: { "x-user-role": "admin" } })
      .then(res => res.json())
      .then(data => setUsers(data));
  };

  useEffect(loadUsers, []);

  // Add/Edit user
  async function handleSubmit(e) {
    e.preventDefault();
    const method = editingId ? "PUT" : "POST";
    const url = editingId ? `${API_URL}/${editingId}` : API_URL;
    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json", "x-user-role": "admin" },
      body: JSON.stringify(form),
    });
    setForm({ name: "", email: "", role: "" });
    setEditingId(null);
    loadUsers();
  }

  async function handleDelete(id) {
    await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
      headers: { "x-user-role": "admin" }
    });
    loadUsers();
  }

  function handleEdit(id) {
    const user = users.find((u) => u.id === id);
    setForm({ name: user.name, email: user.email, role: user.role });
    setEditingId(id);
  }

  return (
    <div>
      <form className="mb-8 bg-gray-50 p-6 rounded-lg" onSubmit={handleSubmit}>
        <div className="flex flex-col gap-4">
          <input className="border rounded px-2 py-1" placeholder="Name" value={form.name}
            onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required />
          <input className="border rounded px-2 py-1" placeholder="Email" value={form.email}
            onChange={e => setForm(f => ({ ...f, email: e.target.value }))} required />
          <input className="border rounded px-2 py-1" placeholder="Role" value={form.role}
            onChange={e => setForm(f => ({ ...f, role: e.target.value }))} required />
          <button className="bg-cyan-600 text-white px-6 py-2 rounded shadow font-bold mx-auto" type="submit">
            {editingId ? "Update" : "Create"}
          </button>
        </div>
      </form>
      <table className="w-full border-separate border-spacing-y-2">
        <thead>
          <tr>
            <th className="bg-cyan-50 text-cyan-700 rounded-tl-lg px-4 py-2">id</th>
            <th className="bg-cyan-50 text-cyan-700 px-4 py-2">name</th>
            <th className="bg-cyan-50 text-cyan-700 px-4 py-2">email</th>
            <th className="bg-cyan-50 text-cyan-700 px-4 py-2">role</th>
            <th className="bg-cyan-50 text-cyan-700 rounded-tr-lg px-4 py-2 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id} className="hover:bg-cyan-100 transition">
              <td className="bg-white font-semibold rounded-l-lg shadow px-4 py-2">{user.id}</td>
              <td className="bg-white">{user.name}</td>
              <td className="bg-white">{user.email}</td>
              <td className="bg-white">{user.role}</td>
              <td className="bg-white rounded-r-lg text-right">
                <button className="bg-cyan-600 hover:bg-cyan-700 text-white px-4 py-2 font-semibold rounded shadow-md ring-1 ring-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition mr-2"
                  onClick={() => handleEdit(user.id)}>Edit</button>
                <button className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 font-semibold rounded shadow-md ring-1 ring-red-200 focus:outline-none focus:ring-2 focus:ring-red-400 transition"
                  onClick={() => handleDelete(user.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UsersCRUD;
