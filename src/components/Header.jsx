export default function Header({ role }) {
  return (
    <div className="px-6 py-4 bg-white border-b flex justify-between items-center">
      <h2 className="text-xl font-semibold text-gray-800">
        {role === "ADMIN" ? "Teacher Dashboard" : "Student Dashboard"}
      </h2>

      <span className="text-sm text-gray-500">
        Logged in as {role === "ADMIN" ? "Teacher" : "Student"}
      </span>
    </div>
  );
}