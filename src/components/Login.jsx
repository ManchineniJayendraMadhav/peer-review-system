export default function Login({ onLogin }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="w-96 p-6 border rounded-lg shadow">
        <h2 className="text-2xl font-bold mb-4 text-center">
          Peer Review Platform
        </h2>

        <button
          onClick={() => onLogin("ADMIN")}
          className="w-full mb-3 bg-black text-white py-2 rounded hover:opacity-80"
        >
          Login as Teacher (Admin)
        </button>

        <button
          onClick={() => onLogin("STUDENT")}
          className="w-full bg-gray-200 py-2 rounded hover:bg-gray-300"
        >
          Login as Student
        </button>
      </div>
    </div>
  );
}