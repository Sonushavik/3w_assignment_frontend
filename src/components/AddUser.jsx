import React, { useState } from "react";
import { ToastContainer, toast } from 'react-toastify';

export default function AddUser({ onAdd }) {
  const [name, setName] = useState("");

  const handle = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    try {
      const newuser = await onAdd(name.trim());
      toast.success(newuser.data.message)
      // alert(newuser.data.message)
      setName("");
    } catch (e) {
      toast.error(e?.response?.data?.error || "Failed to add user")
      // alert(e?.response?.data?.error || "Failed to add user");
    }
  };

  return (
    <form className="row" onSubmit={handle}>
      <ToastContainer position="top-center" />
      <label htmlFor="addUser">Add User</label>
      <div className="inline">
        <input
          id="addUser"
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button type="submit">Add</button>
      </div>
    </form>
  );
}
