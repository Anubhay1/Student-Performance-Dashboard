import { useState } from 'react'
import Dashboard from './components/Dashboard'
import StudentList from './components/StudentList'
import StudentDetail from './components/StudentDetail'
import StudentForm from './components/StudentForm'
import initialStudents from './data/students'
import './App.css'

function App() {
    const [currentView, setCurrentView] = useState('dashboard')
    const [selectedStudent, setSelectedStudent] = useState(null)
    const [students, setStudents] = useState(initialStudents)
    const [editingStudent, setEditingStudent] = useState(null)

    const handleStudentClick = (student) => {
        setSelectedStudent(student)
        setCurrentView('detail')
    }

    const goBack = () => {
        setCurrentView('dashboard')
        setSelectedStudent(null)
        setEditingStudent(null)
    }

    const openAddForm = () => {
        setEditingStudent(null)
        setCurrentView('form')
    }

    const openEditForm = (student) => {
        setEditingStudent(student)
        setCurrentView('form')
    }

    const handleAddStudent = (newStudent) => {
        const maxId = students.reduce((max, s) => Math.max(max, s.id), 0)
        const studentWithId = { ...newStudent, id: maxId + 1 }
        setStudents([...students, studentWithId])
        setCurrentView('students')
    }

    const handleUpdateStudent = (updatedStudent) => {
        const updatedList = students.map(s =>
            s.id === updatedStudent.id ? updatedStudent : s
        )
        setStudents(updatedList)
        setSelectedStudent(updatedStudent)
        setCurrentView('detail')
        setEditingStudent(null)
    }

    const handleDeleteStudent = (studentId) => {
        const filteredList = students.filter(s => s.id !== studentId)
        setStudents(filteredList)
        setCurrentView('students')
        setSelectedStudent(null)
    }

    return (
        <div className="app">
            <header className="header">
                <h1>Student Performance Dashboard</h1>
                <nav className="nav">
                    <button
                        className={currentView === 'dashboard' ? 'active' : ''}
                        onClick={() => setCurrentView('dashboard')}
                    >
                        Dashboard
                    </button>
                    <button
                        className={currentView === 'students' ? 'active' : ''}
                        onClick={() => setCurrentView('students')}
                    >
                        All Students
                    </button>
                    <button
                        className={currentView === 'form' && !editingStudent ? 'active' : ''}
                        onClick={openAddForm}
                    >
                        Add Student
                    </button>
                </nav>
            </header>

            <main className="main-content">
                {currentView === 'dashboard' && (
                    <Dashboard students={students} onStudentClick={handleStudentClick} />
                )}
                {currentView === 'students' && (
                    <StudentList
                        students={students}
                        onStudentClick={handleStudentClick}
                        onDelete={handleDeleteStudent}
                        onEdit={openEditForm}
                    />
                )}
                {currentView === 'detail' && selectedStudent && (
                    <StudentDetail
                        student={selectedStudent}
                        onBack={goBack}
                        onEdit={() => openEditForm(selectedStudent)}
                        onDelete={() => handleDeleteStudent(selectedStudent.id)}
                    />
                )}
                {currentView === 'form' && (
                    <StudentForm
                        student={editingStudent}
                        onSave={editingStudent ? handleUpdateStudent : handleAddStudent}
                        onCancel={goBack}
                    />
                )}
            </main>

            <footer className="footer">
                <p>College Project - Student Performance Tracker</p>
            </footer>
        </div>
    )
}

export default App
