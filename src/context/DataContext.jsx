import { createContext, useContext, useState } from "react";

const DataContext = createContext();

export function DataProvider({ children }) {
  const [assignments, setAssignments] = useState([]);

  const submitAssignment = (title, content, student) => {
    const newAssignment = {
      id: Date.now(),
      title,
      content,
      student,
      marks: null,
    };

    setAssignments((prev) => [...prev, newAssignment]);
  };

  const assignMarks = (id, marks) => {
    setAssignments((prev) =>
      prev.map((a) =>
        a.id === id ? { ...a, marks: Number(marks) } : a
      )
    );
  };

  return (
    <DataContext.Provider
      value={{ assignments, submitAssignment, assignMarks }}
    >
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => useContext(DataContext);