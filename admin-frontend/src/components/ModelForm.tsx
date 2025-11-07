import React, { useState, useEffect, useContext } from "react";
import axiosInstance from "../api/axiosInstance";
import { UserContext } from "../UserContext";
import { ROLE_PERMISSIONS } from "../utils/permissions";

interface ModelFormProps {
  model: string;
  onCreated?: () => void; // send signal to refresh table if needed
}

// For demonstration, hardcode fields for demo models.
// Later, fetch from model schema if you have time!
const FIELDS: Record<string, string[]> = {
  Product: ["title", "price", "createdBy"],
  User: ["name", "email", "role"],
};

const ModelForm: React.FC<ModelFormProps> = ({ model, onCreated }) => {
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [error, setError] = useState<string>("");
  const {role}= useContext(UserContext);
  const canCreate = ROLE_PERMISSIONS[role]?.canCreate;

  useEffect(() => {
    // Reset fields when model changes
    setFormData(FIELDS[model]?.reduce((acc, f) => ({ ...acc, [f]: "" }), {}) || {});
    setError("");
  }, [model]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(
        "Submitting with role:",
        localStorage.getItem("x-user-role"),
        "and userId:",
        localStorage.getItem("x-user-id")
    );
    axiosInstance
      .post(`/api/${model.toLowerCase()}`, formData)
      .then(() => {
        setFormData(FIELDS[model]?.reduce((acc, f) => ({ ...acc, [f]: "" }), {}) || {});
        setError("");
        onCreated && onCreated();
      })
      .catch(err => setError(err.response?.data?.error || err.message));
  };

  if (!FIELDS[model] || !canCreate) return null;

  return (
    <form onSubmit={handleSubmit} style={{ margin: "1rem 0", background: "#f8f8f8", padding: "1rem", borderRadius: "5px" }}>
      <h3>Add {model}</h3>
      {FIELDS[model].map((f) => (
        <div key={f}>
          <label>{f}</label>
          <input
            name={f}
            value={formData[f] || ""}
            onChange={handleChange}
            required
            style={{ marginLeft: "0.5rem", marginBottom: "0.7rem" }}
          />
        </div>
      ))}
      <button type="submit">Create</button>
      {error && <div style={{ color: "red" }}>{error}</div>}
    </form>
  );
};

export default ModelForm;
