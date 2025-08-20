import React from "react";

export default function Leaderboard({ users }) {
  if (!users.length) return <p>No users yet.</p>;
  return (
    <table className="table">
      <thead>
        <tr>
          <th>Rank</th>
          <th>Name</th>
          <th>Total Points</th>
        </tr>
      </thead>
      <tbody>
        {users.map((u) => (
          <tr key={u._id}>
            <td>{u.rank}</td>
            <td>{u.name}</td>
            <td>{u.totalPoints}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
