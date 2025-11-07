import React, { useEffect, useState, useContext } from "react";
import axiosInstance from "../api/axiosInstance";
import { UserContext } from "../UserContext";
import { ROLE_PERMISSIONS } from "../utils/permissions";

interface ModelTableProps {
  model: string;
}

const ModelTable: React.FC<ModelTableProps> = ({ model }) => {
  const [editId, setEditId] = useState<number | null>(null);
  const [editValues, setEditValues] = useState<any>({});
  const [items, setItems] = useState<any[]>([]);
  const [error, setError] = useState<string>("");
  const { role } = useContext(UserContext);
  const canUpdate = ROLE_PERMISSIONS[role]?.canUpdate;
  const canDelete = ROLE_PERMISSIONS[role]?.canDelete;
  const canRead = ROLE_PERMISSIONS[role]?.canRead;

  // Fetch model data
  const reload = () => {
    if (model) {
      axiosInstance
        .get(`/api/${model.toLowerCase()}`)
        .then(res => setItems(res.data))
        .catch(err => setError(err.response?.data?.error || err.message));
    }
  };
  useEffect(() => {
    reload();
    // eslint-disable-next-line
  }, [model]);

  // Delete handler
  const handleDelete = (id: number) => {
    if (window.confirm("Delete this item?")) {
      axiosInstance
        .delete(`/api/${model.toLowerCase()}/${id}`)
        .then(() => setItems(items.filter(item => item.id !== id)))
        .catch(err => setError(err.response?.data?.error || err.message));
    }
  };

  // Save handler (Edit)
  const handleSave = async (id: number) => {
    await axiosInstance
      .put(`/api/${model.toLowerCase()}/${id}`, editValues)
      .then(() => {
        setEditId(null);
        setEditValues({});
        reload();
      })
      .catch(err => setError(err.response?.data?.error || err.message));
  };

  if (!model || !canRead) return null;
  if (error) return <div style={{ color: "red" }}>Error: {error}</div>;
  if (!items.length) return <div>No {model} found.</div>;

  const headers = Object.keys(items[0]);

  return (
    <table className="w-full border-separate border-spacing-y-2 shadow rounded-xl mt-4">
      <thead>
        <tr>
          {headers.map(h => (
            <th key={h} className="bg-gray-100 text-slate-600 px-4 py-2">{h}</th>
          ))}
          <th className="bg-gray-100 text-slate-600 rounded-tr-lg px-4 py-2 text-right">Actions</th>
        </tr>
      </thead>
      <tbody>
        {items.map(row => {
          const isEditing = editId === row.id;
          return (
            <tr key={row.id} className="hover:bg-blue-50 transition">
              {headers.map(h => (
                <td key={h} className="bg-white px-4 py-2">
                  {isEditing
                    ? (
                      <input
                        className="border px-1 py-0.5 rounded"
                        value={editValues[h] ?? row[h]}
                        onChange={e =>
                          setEditValues(val => ({ ...val, [h]: e.target.value }))
                        }
                        disabled={h === "id"}
                      />
                    )
                    : row[h]}
                </td>
              ))}
              <td className="bg-white rounded-r-lg text-right flex gap-3 justify-end items-center py-2">
                {(role === "admin" || role === "manager") && !isEditing && (
                  <button
                    className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 font-semibold rounded shadow-md ring-1 ring-emerald-200 focus:outline-none focus:ring-2 focus:ring-emerald-400 transition"
                    onClick={() => {
                      setEditId(row.id);
                      setEditValues(row);
                    }}
                  >
                    Edit
                  </button>
                )}
                {(role === "admin" || role === "manager") && isEditing && (
                  <>
                    <button
                      className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 font-semibold rounded shadow-md ring-1 ring-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
                      onClick={() => handleSave(row.id)}
                    >
                      Save
                    </button>
                    <button
                      className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 font-semibold rounded shadow-md ring-1 ring-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-400 transition"
                      onClick={() => {
                        setEditId(null);
                        setEditValues({});
                      }}
                    >
                      Cancel
                    </button>
                  </>
                )}
                {role === "admin" && !isEditing && (
                  <button
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 font-semibold rounded shadow-md ring-1 ring-red-200 focus:outline-none focus:ring-2 focus:ring-red-400 transition"
                    onClick={() => handleDelete(row.id)}
                  >
                    Delete
                  </button>
                )}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
};

export default ModelTable;
