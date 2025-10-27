import React, { useState } from 'react';

export default function StudentForm({ onAdd, existingNames = [] }) {
    const [name, setName] = useState('');
    const [grade, setGrade] = useState('');
    const [error, setError] = useState('');

    function reset() {
        setName('');
        setGrade('');
        setError('');
    }

    function handleSubmit(e) {
        e.preventDefault();
        const trimmedName = name.trim();
        const numericGrade = Number(grade);


        if (!trimmedName) {
            setError('Name cannot be empty.');
            return;
        }
        if (!Number.isFinite(numericGrade) || numericGrade < 0 || numericGrade > 100) {
            setError('Grade must be a number between 0 and 100.');
            return;
        }


        const lower = trimmedName.toLowerCase();
        const exists = existingNames.some(n => n.toLowerCase() === lower);
        if (exists) {
            setError('A student with that name already exists.');
            return;
        }

        onAdd({ id: Date.now(), name: trimmedName, grade: numericGrade });
        reset();
    }

    return (
        <form className="student-form" onSubmit={handleSubmit}>
            <input
                className="input"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                aria-label="student-name"
            />
            <input
                className="input input-grade"
                placeholder="Grade"
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
                aria-label="student-grade"
            />
            <button type="submit" className="btn">Add</button>
            {error && <span className="form-error" role="alert">{error}</span>}
        </form>
    );
}
