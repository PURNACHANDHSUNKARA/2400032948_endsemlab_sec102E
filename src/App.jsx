import React, { useState } from "react";

const students = [
  "Student 1","Student 2","Student 3","Student 4","Student 5",
  "Student 6","Student 7","Student 8","Student 9","Student 10",
  "Student 11","Student 12","Student 13","Student 14","Student 15",
  "Student 16","Student 17","Student 18","Student 19","Student 20",
  "Student 21","Student 22","Student 23","Student 24","Student 25"
];

function App() {
  const [currentPage, setCurrentPage] = useState(1);
  const studentsPerPage = 10;

  const indexLast = currentPage * studentsPerPage;
  const indexFirst = indexLast - studentsPerPage;
  const currentStudents = students.slice(indexFirst, indexLast);

  const nextPage = () => {
    if (currentPage < Math.ceil(students.length / studentsPerPage)) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h2>Paginate Student Records</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {currentStudents.map((student, index) => (
          <li key={index}>{student}</li>
        ))}
      </ul>

      <div>
        <button onClick={prevPage} disabled={currentPage === 1}>
          Previous
        </button>

        <span style={{ margin: "0 15px" }}>Page {currentPage}</span>

        <button
          onClick={nextPage}
          disabled={currentPage === Math.ceil(students.length / studentsPerPage)}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default App;
