import { useState } from "react";
import Sidebar from "../components/Sidebar";

export default function StudentDashboard() {
  const [page, setPage] = useState("home");
  const [submissions, setSubmissions] = useState({});

  const subjects = [
    { id: 1, name: "Mathematics", due: "10 March 2026" },
    { id: 2, name: "Computer Science", due: "12 March 2026" },
    { id: 3, name: "Physics", due: "15 March 2026" },
  ];

  const handleSubmit = (id) => {
    setSubmissions({ ...submissions, [id]: "Submitted" });
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar onSelect={setPage} />

      <div className="flex-1 p-8">
        {page === "home" && (
          <>
            <h1 className="text-3xl font-bold mb-6">Student Dashboard</h1>

            <div className="grid grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded shadow">
                <h2>Total Assignments</h2>
                <p className="text-3xl text-blue-600">{subjects.length}</p>
              </div>

              <div className="bg-white p-6 rounded shadow">
                <h2>Submitted</h2>
                <p className="text-3xl text-green-600">
                  {Object.keys(submissions).length}
                </p>
              </div>

              <div className="bg-white p-6 rounded shadow">
                <h2>Pending</h2>
                <p className="text-3xl text-red-600">
                  {subjects.length - Object.keys(submissions).length}
                </p>
              </div>
            </div>
          </>
        )}

        {page === "assignments" && (
          <>
            <h1 className="text-2xl font-bold mb-6">Assignments</h1>

            <div className="space-y-4">
              {subjects.map((subject) => (
                <div
                  key={subject.id}
                  className="bg-white p-6 rounded shadow flex justify-between items-center"
                >
                  <div>
                    <h2 className="text-lg font-semibold">
                      {subject.name}
                    </h2>
                    <p className="text-sm text-gray-500">
                      Due: {subject.due}
                    </p>
                    <p className="mt-2">
                      Status:{" "}
                      <span
                        className={
                          submissions[subject.id]
                            ? "text-green-600"
                            : "text-red-600"
                        }
                      >
                        {submissions[subject.id] || "Not Submitted"}
                      </span>
                    </p>
                  </div>

                  {!submissions[subject.id] && (
                    <button
                      onClick={() => handleSubmit(subject.id)}
                      className="bg-blue-600 text-white px-4 py-2 rounded"
                    >
                      Submit
                    </button>
                  )}
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}