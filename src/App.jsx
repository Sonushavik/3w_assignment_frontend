import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { io } from "socket.io-client";
import { API_BASE } from "./api.js";
import UserSelect from "./components/UserSelect.jsx";
import AddUser from "./components/AddUser.jsx";
import ClaimSection from "./components/ClaimSection.jsx";
import Leaderboard from "./components/Leaderboard.jsx";
import HistoryTable from "./components/HistoryTable.jsx";
import "./styles.css";


const socket = io(API_BASE, { autoConnect: true });

export default function App() {
  const [users, setUsers] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [lastAward, setLastAward] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // console.log(page)

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000)

    return () => clearTimeout(timer)
  },[])

  const selectedUser = useMemo(
    () => users.find(u => u._id === selectedId) || null,
    [users, selectedId]
  );

  async function fetchUsers(pageNum = 1) {
    const res = await axios.get(`${API_BASE}/api/users?page=${pageNum}`);
    console.log(res)
    setUsers(res.data.users);
    setTotalPages(res.data.totalPages);
    setLoading(false);
  }

  async function fetchHistory(userId) {
    if (!userId) return setHistory([]);
    const res = await axios.get(`${API_BASE}/api/history/${userId}`);
    console.log(res)
    setHistory(res.data);
  }





  useEffect(() => {
    fetchUsers(page);
  }, [page]);


  useEffect(() => {
    const handleUpdate = () => fetchUsers(page);
    fetchUsers(page);
    socket.on("leaderboard:update", handleUpdate);
    return () => socket.off("leaderboard:update", fetchUsers);
  }, [page]);

  useEffect(() => {
    fetchHistory(selectedId);
  }, [selectedId]);

  const handleClaim = async () => {
    if (!selectedId) return alert("Pick a user first!");
    const res = await axios.post(`${API_BASE}/api/users/claim/${selectedId}`);
    console.log(res)
    setLastAward({ name: res.data.user.name, points: res.data.awarded });
    // fetchUsers() will also run via socket broadcast; call anyway for snappy UI
    fetchUsers();
    fetchHistory(selectedId);
  };

  const handleAddUser = async (name) => {
    if (!name.trim()) return;
    const newuser = await axios.post(`${API_BASE}/api/users`, { name });
    console.log(newuser)
    await fetchUsers();
    return newuser;
  };

    if(loading){
    return(
      <div className="container">
        Loading....
      </div>
    )
  }

  return (
    <div className="container">
      <h1 className="main-heading"> Points Leaderboard</h1>

      <div className="grid">
        <div className="card">  
          <h2>User Selection</h2>

          <div class="grid grid-2">
          <UserSelect
            users={users}
            selectedId={selectedId}
            onChange={setSelectedId}
            loading={loading}
          />
          <ClaimSection
            onClaim={handleClaim}
            disabled={!selectedId}
            lastAward={lastAward}
            user={selectedUser}
          />
          </div>

          <AddUser onAdd={handleAddUser} />
        </div>

        <div className="card">
          <h2>Leaderboard</h2>
          <Leaderboard users={users} />

          <div style={{ marginTop: "1rem" }}>
        <button
          onClick={() => setPage((p) => Math.max(p - 1, 1))}
          disabled={page <= 1}
        >
          Prev
        </button>
        <span style={{ margin: "0 10px" }}>
          Page {page} of {totalPages}
        </span>
        <button
          onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
          disabled={page >= totalPages}
        >
          Next
        </button>
      </div>
        </div>

        <div className="card">
          <h2>Claim History {selectedUser ? `— ${selectedUser.name}` : ""}</h2>
          <HistoryTable rows={history} />
        </div>
      </div>

      <div className="main-heading">made with sonu 💖</div>
    </div>
  );
}
