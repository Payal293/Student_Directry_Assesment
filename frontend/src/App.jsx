
import { useState } from "react";
import students from "./student";
import Dashboard from "./Dashboard";
import StudentTable from "./StudentTable";

function App() {
  const [studentList] = useState(students);

  const totalStudents = studentList.length;

  const activeStudents = studentList.filter(
    (student) => student.status === "Active"
  ).length;

  return (
    <div>
      <h1>Student Directory</h1>

      <Dashboard
        totalStudents={totalStudents}
        activeStudents={activeStudents}
      />

      <StudentTable students = {studentList} />
    </div>
  );
}

export default App;
