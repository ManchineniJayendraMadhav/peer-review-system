import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function TeacherLogin() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const result = login(username, password);

    if (result && result.role === "teacher") {
      navigate("/teacher-dashboard");
    } else {
      alert("Invalid Teacher Credentials");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-purple-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded shadow w-96"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">
          Teacher Login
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
<p>Email: teacher@example.com</p>
<p>Password: teacher123</p>
</div>

        <button className="bg-purple-600 text-white w-full py-2">
          Login
        </button>
      </form>
    </div>
  );
}