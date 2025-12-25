import { useState } from 'react'
import StudentCard from './StudentCard'

function StudentList({ students, onStudentClick, onDelete, onEdit }) {
    const [searchTerm, setSearchTerm] = useState('')
    const [sortBy, setSortBy] = useState('name')
    const [deleteConfirm, setDeleteConfirm] = useState(null)

    const filteredStudents = students.filter(student => {
        const term = searchTerm.toLowerCase()
        return student.name.toLowerCase().includes(term) ||
            student.rollNo.toLowerCase().includes(term)
    })

    const sortedStudents = [...filteredStudents].sort((a, b) => {
        if (sortBy === 'name') {
            return a.name.localeCompare(b.name)
        } else if (sortBy === 'cgpa') {
            return b.cgpa - a.cgpa
        } else if (sortBy === 'attendance') {
            return b.attendance - a.attendance
        }
        return 0
    })

    const handleDeleteClick = (e, studentId) => {
        e.stopPropagation()
        setDeleteConfirm(studentId)
    }

    const confirmDelete = (studentId) => {
        onDelete(studentId)
        setDeleteConfirm(null)
    }

    const handleEditClick = (e, student) => {
        e.stopPropagation()
        onEdit(student)
    }

    return (
        <div className="student-list">
            <h2>All Students</h2>

            <div className="list-controls">
                <input
                    type="text"
                    placeholder="Search by name or roll number..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="search-input"
                />

                <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="sort-select"
                >
                    <option value="name">Sort by Name</option>
                    <option value="cgpa">Sort by CGPA</option>
                    <option value="attendance">Sort by Attendance</option>
                </select>
            </div>

            <div className="students-grid">
                {sortedStudents.map(student => (
                    <div key={student.id} className="card-wrapper">
                        <StudentCard
                            student={student}
                            onClick={() => onStudentClick(student)}
                        />
                        <div className="card-actions">
                            <button
                                className="btn-edit-small"
                                onClick={(e) => handleEditClick(e, student)}
                            >
                                Edit
                            </button>
                            <button
                                className="btn-delete-small"
                                onClick={(e) => handleDeleteClick(e, student.id)}
                            >
                                Delete
                            </button>
                        </div>

                        {deleteConfirm === student.id && (
                            <div className="delete-modal">
                                <div className="delete-modal-content">
                                    <p>Delete {student.name}?</p>
                                    <div className="modal-actions">
                                        <button
                                            className="btn-cancel-small"
                                            onClick={() => setDeleteConfirm(null)}
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            className="btn-confirm-delete"
                                            onClick={() => confirmDelete(student.id)}
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {sortedStudents.length === 0 && (
                <p className="no-results">No students found matching your search.</p>
            )}
        </div>
    )
}

export default StudentList
