import { useNavigate } from "react-router-dom";

export default function RoleSelect() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-200 to-blue-300">
      <div className="bg-white p-10 rounded-xl shadow-lg w-96 text-center">
        <h1 className="text-2xl font-bold mb-8">
          Peer Review Platform
        </h1>

        <button
          onClick={() => navigate("/student-login")}
          className="w-full mb-4 bg-blue-600 text-white py-3 rounded hover:bg-blue-700"
        >
          Student Login
        </button>

        <button
          onClick={() => navigate("/teacher-login")}
          className="w-full bg-purple-600 text-white py-3 rounded hover:bg-purple-700"
        >
          Teacher Login
        </button>
      </div>
    </div>
  );
}