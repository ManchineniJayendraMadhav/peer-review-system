import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function StudentLogin() {
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const result = login(username, password);

    if (result && result.role === "student") {
      navigate("/student-dashboard");
    } else {
      alert("Invalid Student Credentials");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded shadow w-96"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">
          Student Login
        </h2>

        <input
          type="text"
          placeholder="Username"
          className="border w-full p-2 mb-4"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="border w-full p-2 mb-4"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <div style={{
  marginTop: "16px",
  padding: "12px",
  border: "1px dashed #999",
  borderRadius: "6px",
  fontSize: "14px",
  backgroundColor: "#f9f9f9"
}}>
  <strong>Sample Credentials</strong>
  <p>Email: student@example.com</p>
  <p>Password: student123</p>
</div>

        <button className="bg-blue-600 text-white w-full py-2">
          Login
        </button>
      </form>
    </div>
  );
}