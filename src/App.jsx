import { useEffect, useState } from "react";
import studentData from "./data/students.json";
import StudentTable from "./components/StudentTable";
import AddStudentForm from "./components/AddStudentForm";
import Summary from "./components/Summary";


function App() {

  // const [students, setStudents] = useState(studentData.students);
  const [students, setStudents] = useState(() => {
  const savedStudents = localStorage.getItem("students");

  return savedStudents
    ? JSON.parse(savedStudents)
    : studentData.students;
});

useEffect(() => {
  localStorage.setItem("students", JSON.stringify(students));
}, [students]);

  const [showForm, setShowForm] = useState(false);

  const [search, setSearch] = useState("");
  const [selectedClass, setSelectedClass] = useState("All");

  const classes = [...new Set(
    students.map((student) => student.class)
  )];


  const filteredStudents = students.filter((student) => {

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

  const handleAddStudent = (newStudent) => {
    const newId = students.length > 0
      ? Math.max(...students.map((student) => student.id)) + 1
      : 1;

    setStudents([...students, { ...newStudent, id: newId }]);
  };

// delete

  const handleDeleteStudent = (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this student?"
  );

  if (confirmDelete) {
    const updatedStudents = students.filter(
      (student) => student.id !== id
    );

    setStudents(updatedStudents);
  }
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

      <AddStudentForm
        classes={classes}
        onAddStudent={handleAddStudent}
      />
      <Summary students={filteredStudents} />

{filteredStudents.length === 0 ? (
  <p>No students found</p>
) : (
  <StudentTable students={sortedStudents}   onDeleteStudent={handleDeleteStudent} />
)}
    </div>
  );
}

export default App;