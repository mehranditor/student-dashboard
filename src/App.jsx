import React, { useMemo, useState } from 'react';
import './styles/lab-styles.css';

import StudentForm from './components/StudentForm';
import StudentControls from './components/StudentControls';
import StudentList from './components/StudentList';

// initial static students as the spec requires
const initialStudents = [
  { id: 1, name: 'Ali', grade: 85 },
  { id: 2, name: 'Siti', grade: 72 },
  { id: 3, name: 'Rahim', grade: 55 },
];

export default function App() {
  // App-level state
  const [students, setStudents] = useState(initialStudents);

  // controls state (filter / search / sort)
  const [filter, setFilter] = useState('all'); // 'all' | 'pass' | 'fail'
  const [search, setSearch] = useState(''); // string search by name
  const [sortDesc, setSortDesc] = useState(true); // true = high -> low

  // addStudent: keeps students immutable
  function addStudent(newStudent) {
    setStudents(prev => [...prev, newStudent]);
  }

  // deleteStudent: immutable removal by id
  function deleteStudent(id) {
    setStudents(prev => prev.filter(s => s.id !== id));
  }

  // Derived visibleStudents: apply filter, search, sort
  const visibleStudents = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    let list = students.slice(); // shallow copy for sort

    // filter by pass/fail
    if (filter === 'pass') {
      list = list.filter(s => s.grade >= 60);
    } else if (filter === 'fail') {
      list = list.filter(s => s.grade < 60);
    }

    // search by name (case-insensitive substring)
    if (normalizedSearch.length > 0) {
      list = list.filter(s => s.name.toLowerCase().includes(normalizedSearch));
    }

    // sort by grade
    list.sort((a, b) => (sortDesc ? b.grade - a.grade : a.grade - b.grade));

    return list;
  }, [students, filter, search, sortDesc]);

  // stats for UI (optional, useful for feedback)
  const total = students.length;
  const passed = students.filter(s => s.grade >= 60).length;
  const failed = students.filter(s => s.grade < 60).length;

  return (
    <div className="app">
      <h1 className="header">Student Dashboard</h1>

      <StudentForm
        onAdd={(payload) => addStudent(payload)} // payload expected: {id, name, grade}
        existingNames={students.map(s => s.name)}
      />

      <div className="stats">
        Total: {total} — Passed: {passed} — Failed: {failed}
      </div>

      <StudentControls
        filter={filter}
        onFilterChange={setFilter}
        search={search}
        onSearchChange={setSearch}
        sortDesc={sortDesc}
        onSortToggle={() => setSortDesc(prev => !prev)}
      />

      {/* StudentList handles empty / no-data rendering internally */}
      <StudentList
        students={visibleStudents}
        searchTerm={search}
        onDelete={deleteStudent}
      />
    </div>
  );
}
