import React from 'react'

function StudentTable({ students, onDeleteStudent }) {
    return (
        <div>
            <h2>Student Details</h2>
            <table>
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Name</th>
                        <th>Class</th>
                        <th>Maths</th>
                        <th>Science</th>
                        <th>English</th>
                        <th>Social</th>
                        <th>Total</th>
                        <th>Percentage</th>
                        <th>Result</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>

                    {students.map((student, index) => {

                        const total = Object.values(student.marks).reduce((sum, mark) => sum + mark, 0)

                        const percentage = (total / 400) * 100

                        const result = Object.values(student.marks).every(
                            (mark) => mark >= 35
                        );

                        return (
                            <tr key={student.id}>
                                <td>{index + 1}</td>
                                <td>{student.name}</td>
                                <td> {student.class}</td>
                                <td>{student.marks.maths}</td>
                                <td> {student.marks.science}</td>
                                <td> {student.marks.english}</td>
                                <td> {student.marks.social}</td>
                                <td> {total}</td>
                                <td> {percentage.toFixed(2)}%</td>
                                <td> {result ? "Pass" : "Fail"}</td>
                                <td>
                                    <button onClick={() => onDeleteStudent(student.id)}>
                                        Delete
                                    </button>
                                </td>
                            </tr>

                        )
                    })}
                </tbody>
            </table>

        </div>
    )
}

export default StudentTable
