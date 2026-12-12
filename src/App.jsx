import { useState } from "react";
import studentData from "./data/students.json";
import StudentTable from "./components/StudentTable";
import AddStudentForm from "./components/AddStudentForm";

function App() {

  const [search, setSearch] = useState("");
  const [selectedClass, setSelectedClass] = useState("All");

  const classes = [...new Set(
    studentData.students.map((student) => student.class)
  )];


  const filteredStudents = studentData.students.filter((student) => {

    const matchesSearch = student.name
      .toUpperCase()
      .includes(search.toUpperCase());

    const matchesClass =
      selectedClass === "All" || student.class === selectedClass;

    return matchesSearch && matchesClass;
  });

  const [sortOrder, setSortOrder] = useState("original");

  const getTotal = (student) => {
    return Object.values(student.marks).reduce(
      (sum, mark) => sum + mark,
      0
    );
  };

  const sortedStudents = [...filteredStudents].sort((a, b) => {
    if (sortOrder === "high") {
      return getTotal(b) - getTotal(a);
    }

    if (sortOrder === "low") {
      return getTotal(a) - getTotal(b);
    }

    return 0;
  });

  const handleSort = () => {
    setSortOrder((current) => {
      if (current === "original") {
        return "high";
      }

      if (current === "high") {
        return "low";
      }

      return "original";
    });
  };

  return (
    <div>
      <h1>Student Marks Dashboard</h1>

      <input
        type="text"
        placeholder="Search student..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        value={selectedClass}
        onChange={(e) => setSelectedClass(e.target.value)}
      >
        <option value="All">All classes</option>

        {classes.map((className) => (
          <option key={className} value={className}>
            {className}
          </option>
        ))}
      </select>

      <select
        value={sortOrder}
        onChange={(e) => setSortOrder(e.target.value)}
      >
        <option value="original">Original </option>
        <option value="high">Highest </option>
        <option value="low">Lowest </option>
      </select>

      {/* <StudentTable students={filteredStudents} /> */}
      <StudentTable students={sortedStudents} />
      <AddStudentForm classes={classes}/>
    </div>
  );
}

export default App;