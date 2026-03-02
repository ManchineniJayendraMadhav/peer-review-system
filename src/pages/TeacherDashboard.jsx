import { useState } from "react";
import Sidebar from "../components/Sidebar";

export default function TeacherDashboard() {
  const [page, setPage] = useState("home");
  const [grades, setGrades] = useState({});

  const assignments = [
    { id: 1, subject: "Mathematics", student: "student" },
    { id: 2, subject: "Computer Science", student: "student" },
    { id: 3, subject: "Physics", student: "student" },
  ];

  const handleGrade = (id, value) => {
    setGrades({ ...grades, [id]: value });
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar onSelect={setPage} />

      <div className="flex-1 p-8">
        {page === "home" && (
          <>
            <h1 className="text-3xl font-bold mb-6">Teacher Dashboard</h1>

            <div className="grid grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded shadow">
                <h2>Total Assignments</h2>
                <p className="text-3xl text-purple-600">
                  {assignments.length}
                </p>
              </div>

              <div className="bg-white p-6 rounded shadow">
                <h2>Graded</h2>
                <p className="text-3xl text-green-600">
                  {Object.keys(grades).length}
                </p>
              </div>

              <div className="bg-white p-6 rounded shadow">
                <h2>Pending</h2>
                <p className="text-3xl text-red-600">
                  {assignments.length - Object.keys(grades).length}
                </p>
              </div>
            </div>
          </>
        )}

        {page === "assignments" && (
          <>
            <h1 className="text-2xl font-bold mb-6">
              Review Assignments
            </h1>

            <div className="space-y-4">
              {assignments.map((item) => (
                <div
                  key={item.id}
                  className="bg-white p-6 rounded shadow"
                >
                  <p><strong>Subject:</strong> {item.subject}</p>
                  <p><strong>Student:</strong> {item.student}</p>
                  <p className="mt-2 text-gray-600">
                    Submission: Lorem ipsum assignment text...
                  </p>

                  <div className="mt-4 flex items-center">
                    <input
                      type="number"
                      placeholder="Enter Marks"
                      className="border p-2 rounded"
                      value={grades[item.id] || ""}
                      onChange={(e) =>
                        handleGrade(item.id, e.target.value)
                      }
                    />

                    <span className="ml-4 text-green-600 font-semibold">
                      {grades[item.id] ? "Saved" : ""}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}