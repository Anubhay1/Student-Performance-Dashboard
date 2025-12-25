import { useState } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

function StudentDetail({ student, onBack, onEdit, onDelete }) {
    const [showDeleteModal, setShowDeleteModal] = useState(false)

    const subjectData = student.subjects.map(sub => ({
        name: sub.name,
        marks: sub.marks
    }))

    const totalMarks = student.subjects.reduce((acc, sub) => acc + sub.marks, 0)
    const maxPossible = student.subjects.reduce((acc, sub) => acc + sub.total, 0)
    const percentage = Math.round((totalMarks / maxPossible) * 100)

    const attendanceData = [
        { name: 'Present', value: student.attendance },
        { name: 'Absent', value: 100 - student.attendance }
    ]

    const pieColors = ['#4a90a4', '#e0e0e0']

    const getGrade = (marks) => {
        if (marks >= 90) return 'A+'
        if (marks >= 80) return 'A'
        if (marks >= 70) return 'B+'
        if (marks >= 60) return 'B'
        if (marks >= 50) return 'C'
        return 'F'
    }

    const handleDeleteConfirm = () => {
        onDelete()
        setShowDeleteModal(false)
    }

    return (
        <div className="student-detail">
            <div className="detail-actions-top">
                <button className="back-btn" onClick={onBack}>
                    Back to Dashboard
                </button>
                <div className="action-buttons">
                    <button className="btn-edit" onClick={onEdit}>
                        Edit Student
                    </button>
                    <button className="btn-delete" onClick={() => setShowDeleteModal(true)}>
                        Delete Student
                    </button>
                </div>
            </div>

            <div className="detail-header">
                <div className="student-info">
                    <h2>{student.name}</h2>
                    <p>{student.rollNo} | {student.branch} | Semester {student.semester}</p>
                </div>
                <div className="quick-stats">
                    <div className="quick-stat">
                        <span className="qs-value">{student.cgpa}</span>
                        <span className="qs-label">CGPA</span>
                    </div>
                    <div className="quick-stat">
                        <span className="qs-value">{percentage}%</span>
                        <span className="qs-label">Overall</span>
                    </div>
                    <div className="quick-stat">
                        <span className="qs-value">{student.attendance}%</span>
                        <span className="qs-label">Attendance</span>
                    </div>
                </div>
            </div>

            <div className="detail-content">
                <div className="marks-section">
                    <h3>Subject-wise Marks</h3>
                    <div className="marks-chart">
                        <ResponsiveContainer width="100%" height={250}>
                            <BarChart data={subjectData} layout="vertical" margin={{ left: 100 }}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis type="number" domain={[0, 100]} />
                                <YAxis type="category" dataKey="name" width={100} />
                                <Tooltip />
                                <Bar dataKey="marks" fill="#4a90a4" radius={[0, 4, 4, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="attendance-section">
                    <h3>Attendance</h3>
                    <div className="attendance-chart">
                        <ResponsiveContainer width="100%" height={200}>
                            <PieChart>
                                <Pie
                                    data={attendanceData}
                                    innerRadius={50}
                                    outerRadius={80}
                                    dataKey="value"
                                    startAngle={90}
                                    endAngle={-270}
                                >
                                    {attendanceData.map((entry, index) => (
                                        <Cell key={index} fill={pieColors[index]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="attendance-legend">
                            <span className="legend-item">
                                <span className="dot present"></span> Present: {student.attendance}%
                            </span>
                            <span className="legend-item">
                                <span className="dot absent"></span> Absent: {100 - student.attendance}%
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="subjects-table">
                <h3>Detailed Marks</h3>
                <table>
                    <thead>
                        <tr>
                            <th>Subject</th>
                            <th>Marks Obtained</th>
                            <th>Total Marks</th>
                            <th>Percentage</th>
                            <th>Grade</th>
                        </tr>
                    </thead>
                    <tbody>
                        {student.subjects.map((sub, idx) => (
                            <tr key={idx}>
                                <td>{sub.name}</td>
                                <td>{sub.marks}</td>
                                <td>{sub.total}</td>
                                <td>{Math.round((sub.marks / sub.total) * 100)}%</td>
                                <td className={`grade grade-${getGrade(sub.marks).toLowerCase().replace('+', '-plus')}`}>
                                    {getGrade(sub.marks)}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                    <tfoot>
                        <tr>
                            <td>Total</td>
                            <td>{totalMarks}</td>
                            <td>{maxPossible}</td>
                            <td>{percentage}%</td>
                            <td></td>
                        </tr>
                    </tfoot>
                </table>
            </div>

            {showDeleteModal && (
                <div className="modal-overlay">
                    <div className="modal-box">
                        <h3>Confirm Delete</h3>
                        <p>Are you sure you want to delete {student.name}? This action cannot be undone.</p>
                        <div className="modal-actions">
                            <button className="btn-cancel" onClick={() => setShowDeleteModal(false)}>
                                Cancel
                            </button>
                            <button className="btn-confirm-delete" onClick={handleDeleteConfirm}>
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default StudentDetail
