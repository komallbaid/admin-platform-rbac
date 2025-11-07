import React, { useState, useEffect } from "react";
import axiosInstance from "../api/axiosInstance";
import ModelForm from "./ModelForm";
import ModelTable from "./ModelTable";

const AdminPanel: React.FC = () => {
  const [models, setModels] = useState<string[]>([]);
  const [selectedModel, setSelectedModel] = useState<string>("");
  const [refreshFlag, setRefreshFlag] = useState<boolean>(false);

  // Fetch model list from backend
  useEffect(() => {
    axiosInstance
      .get("/models")
      .then(res => setModels(res.data.map((model: any) => model.name)))
      .catch(() => setModels([]));
  }, []);

  // Not strictly required, but ensures table refresh after new item added
  const handleCreated = () => setRefreshFlag(flag => !flag);

  return (
    <div style={{ margin: "2rem 0" }}>
      <h2>Admin Panel</h2>
      <label htmlFor="model-select">Select Resource: </label>
      <select
        id="model-select"
        value={selectedModel}
        onChange={e => setSelectedModel(e.target.value)}
        style={{ marginBottom: "1rem" }}
      >
        <option value="">--Choose Model--</option>
        {models.map(model => (
          <option key={model} value={model}>{model}</option>
        ))}
      </select>

      {selectedModel && (
        <>
          <ModelForm model={selectedModel} onCreated={handleCreated} />
          <ModelTable key={refreshFlag ? "refresh" : "normal"} model={selectedModel} />
        </>
      )}
    </div>
  );
};

export default AdminPanel;
