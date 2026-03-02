export default function ProjectCard({ title, status, action }) {
  return (
    <div className="bg-white rounded-xl p-5 shadow hover:shadow-lg transition">
      <h3 className="font-semibold text-lg text-gray-800 mb-1">{title}</h3>
      <p className="text-sm text-gray-500 mb-4">
        Status: <span className="font-medium">{status}</span>
      </p>

      <button className="px-4 py-2 text-sm bg-indigo-600 text-white rounded hover:bg-indigo-700">
        {action}
      </button>
    </div>
  );
}