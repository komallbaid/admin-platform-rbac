import React, { useContext } from "react";
import { UserContext } from "../UserContext";

const ROLES = ["admin", "manager", "user"];

const RoleSelector: React.FC = () => {
  const { role, setRole, userId, setUserId } = useContext(UserContext);

  return (
    <div style={{ marginBottom: "1rem", background: "#f9f9f9", padding: "1rem", borderRadius: "5px" }}>
      <label htmlFor="role-select"><strong>Role: </strong></label>
      <select id="role-select" value={role} onChange={e => setRole(e.target.value.toLowerCase())}>
        {ROLES.map(r => (
          <option value={r} key={r}>{r}</option>
        ))}
      </select>
      <label htmlFor="user-id-input" style={{ marginLeft: "1rem" }}><strong>User ID: </strong></label>
      <input
        id="user-id-input"
        value={userId}
        onChange={e => setUserId(e.target.value)}
        style={{ width: 60, textAlign: "center" }}
      />
    </div>
  );
};

export default RoleSelector;
