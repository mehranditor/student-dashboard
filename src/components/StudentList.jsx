import React from 'react';
import StudentItem from './StudentItem';

export default function StudentList({ students, searchTerm = '', onDelete }) {

    if (!students || students.length === 0) {

        if (searchTerm && searchTerm.trim().length > 0) {
            return (
                <p className="no-data">
                    <em>"{searchTerm}"</em> ile eşleşen öğrenci yok
                </p>
            );
        }


        return (
            <p className="no-data">Henüz öğrenci yok — yukarıdaki formu kullanın.</p>
        );
    }

    return (
        <ul className="student-list">
            {students.map(student => (
                <StudentItem key={student.id} student={student} onDelete={onDelete} />
            ))}
        </ul>
    );
}
