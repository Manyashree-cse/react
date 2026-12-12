import { useState } from "react";

function AddStudentForm(props) {

    const [name, setName] = useState("");
    const [className, setClassName] = useState("");

    const [marks, setMarks] = useState({
        maths: "",
        science: "",
        english: "",
        social: ""
    });

    function handleMarksChange(e) {
        const { name, value } = e.target;

        setMarks({
            ...marks,
            [name]: value
        });
    }

    return (
        <div>
            <h2>Add Student</h2>
            <input
                type="text"
                placeholder="Enter student name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
            <select
                value={className}
                onChange={(e) => setClassName(e.target.value)}
            >
                <option value="">Select class</option>

                {props.classes.map((className) => (
                    <option key={className} value={className}>
                        {className}
                    </option>
                ))}
            </select>


            <input
                type="number"
                name="maths"
                placeholder="Maths"
                value={marks.maths}
                onChange={handleMarksChange}
            />

            <input
                type="number"
                name="science"
                placeholder="Science"
                value={marks.science}
                onChange={handleMarksChange}
            />

            <input
                type="number"
                name="english"
                placeholder="English"
                value={marks.english}
                onChange={handleMarksChange}
            />

            <input
                type="number"
                name="social"
                placeholder="Social"
                value={marks.social}
                onChange={handleMarksChange}
            />
        </div>
    );
}

export default AddStudentForm;