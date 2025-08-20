import React from "react";

export default function HistoryTable({ rows }) {
  if (!rows?.length) return <p>No claims yet.</p>;
  return (
    <table className="table">
      <thead>
        <tr>
          <th>Time</th>
          <th>User</th>
          <th>Points</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((h) => (
          <tr key={h._id}>
            <td>{new Date(h.claimedAt || h.createdAt).toLocaleString()}</td>
            <td>{h.userId?.name || "—"}</td>
            <td>{h.points}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
