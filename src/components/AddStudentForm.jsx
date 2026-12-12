import { useState } from "react";

function AddStudentForm({ classes, onAddStudent }) {
    const [formData, setFormData] = useState({
        name: "",
        class: "",
        maths: "",
        science: "",
        english: "",
        social: ""
    });

    const [error, setError] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!formData.name.trim()) {
            setError("Student name is required");
            return;
        }

        if (!formData.class) {
            setError("Please select a class");
            return;
        }

        const marks = [
            formData.maths,
            formData.science,
            formData.english,
            formData.social
        ];

        const invalidMarks = marks.some(
            (mark) => mark === "" || !Number.isFinite(Number(mark)) ||
                Number(mark) < 0 || Number(mark) > 100
        );

        if (invalidMarks) {
            setError("All marks must be numbers between 0 and 100");
            return;
        }

        setError("");

        const newStudent = {
            name: formData.name.trim(),
            class: formData.class,
            marks: {
                maths: Number(formData.maths),
                science: Number(formData.science),
                english: Number(formData.english),
                social: Number(formData.social)
            }
        };

        onAddStudent(newStudent);

        setFormData({
            name: "",
            class: "",
            maths: "",
            science: "",
            english: "",
            social: ""
        });
    };
    return (
        <form onSubmit={handleSubmit}>
            <h2>Add Student</h2>
            {error && <p style={{ color: "red" }}>{error}</p>}

            <input
                name="name"
                placeholder="Student name"
                value={formData.name}
                onChange={handleChange}
            />

            <select
                name="class"
                value={formData.class}
                onChange={handleChange}
            >
                <option value="">Select class</option>

                {classes.map((className) => (
                    <option key={className} value={className}>
                        {className}
                    </option>
                ))}
            </select>

            <input
                type="number"
                min="0"
                max="100"
                name="maths"
                placeholder="Maths marks"
                value={formData.maths}
                onChange={handleChange}
            />

            <input
                type="number"
                name="science"
                min="0"
                max="100"
                placeholder="Science marks"
                value={formData.science}
                onChange={handleChange}
            />

            <input
                type="number"
                name="english"
                min="0"
                max="100"
                placeholder="English marks"
                value={formData.english}
                onChange={handleChange}
            />

            <input
                type="number"
                name="social"
                min="0"
                max="100"
                placeholder="Social marks"
                value={formData.social}
                onChange={handleChange}
            />

            <button type="submit">Add Student</button>
        </form>
    );
}
export default AddStudentForm;