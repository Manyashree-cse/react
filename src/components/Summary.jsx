import React from 'react'

function Summary({ students }) {
    
    const getTotal = (student) => {
  return Object.values(student.marks).reduce(
    (sum, mark) => sum + mark,
    0
  );
};
const passedStudents = students.filter((student) =>
  Object.values(student.marks).every((mark) => mark >= 35)
);

const failedStudents = students.filter((student) =>
  Object.values(student.marks).some((mark) => mark < 35)
);
const totalMarks = students.reduce(
  (sum, student) => sum + getTotal(student),
  0
);

const averageTotal = students.length > 0
  ? totalMarks / students.length
  : 0;

  const topper = students.length > 0
  ? students.reduce((highest, current) =>
      getTotal(current) > getTotal(highest)
        ? current
        : highest
    )
  : null;
 return (
  <div>
    <h2>Student Summary</h2>

    <p>Students shown: {students.length}</p>

    <p>Passed: {passedStudents.length}</p>

    <p>Failed: {failedStudents.length}</p>

    <p>Average total: {averageTotal.toFixed(2)}</p>

    <p>
      Topper: {topper
        ? `${topper.name} (${getTotal(topper)})`
        : "—"}
    </p>
  </div>
);
}

export default Summary
