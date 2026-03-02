import { useState } from "react";

export default function AddUserForm({ onAdd }) {
  const [user, setUser] = useState({
    name: "",
    email: "",
    role: "STUDENT"
  });

  function handleChange(e) {
    setUser({ ...user, [e.target.name]: e.target.value });
  }

  function submit(e) {
    e.preventDefault();
    onAdd(user);
    setUser({ name: "", email: "", role: "STUDENT" });
  }

  return (
    <form onSubmit={submit} style={formStyle}>
      <input name="name" placeholder="Name" value={user.name} onChange={handleChange} required />
      <input name="email" placeholder="Email" value={user.email} onChange={handleChange} required />
      <select name="role" value={user.role} onChange={handleChange}>
        <option>STUDENT</option>
        <option>ADMIN</option>
      </select>
      <button>Add User</button>
    </form>
  );
}

const formStyle = {
  display: "flex",
  gap: "10px",
  marginBottom: "20px"
};