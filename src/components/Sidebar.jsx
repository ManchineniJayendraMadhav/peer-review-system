import { useAuth } from "../context/AuthContext";

export default function Sidebar({ onSelect }) {
  const { logout, user } = useAuth();

  return (
    <div className="w-64 bg-indigo-600 text-white min-h-screen p-4">
      <h2 className="text-xl font-bold mb-6">
        {user.role === "student" ? "Student Panel" : "Teacher Panel"}
      </h2>

      <button onClick={() => onSelect("home")} className="block mb-3">
        Home
      </button>

      <button onClick={() => onSelect("assignments")} className="block mb-3">
        Assignments
      </button>

      <button
        onClick={logout}
        className="mt-10 bg-red-500 px-3 py-1 rounded"
      >
        Logout
      </button>
    </div>
  );
}