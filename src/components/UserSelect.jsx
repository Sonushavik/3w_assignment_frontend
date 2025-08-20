import React from "react";

export default function UserSelect({ users, selectedId, onChange, loading }) {
  return (
    <div className="row">
      <label htmlFor="userSelect">Select User</label>
      <select
        id="userSelect"
        value={selectedId}
        onChange={(e) => onChange(e.target.value)}
        disabled={loading || users.length === 0}
      >
        <option value="">{loading ? "Loading..." : "— choose —"}</option>
        {users.map((u) => (
          <option key={u._id} value={u._id}>
            {u.name} {u.totalPoints > 0 ? `(${u.totalPoints})` : ""}
          </option>
        ))}
      </select>
    </div>
  );
}
