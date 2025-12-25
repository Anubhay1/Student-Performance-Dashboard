function StudentCard({ student, onClick }) {
    const getPerformanceClass = (cgpa) => {
        if (cgpa >= 9) return 'excellent'
        if (cgpa >= 8) return 'good'
        if (cgpa >= 6) return 'average'
        return 'needs-improvement'
    }

    const calculatePercentage = () => {
        let totalMarks = 0
        let obtainedMarks = 0
        student.subjects.forEach(sub => {
            totalMarks += sub.total
            obtainedMarks += sub.marks
        })
        return Math.round((obtainedMarks / totalMarks) * 100)
    }

    return (
        <div className={`student-card ${getPerformanceClass(student.cgpa)}`} onClick={onClick}>
            <div className="card-header">
                <h3>{student.name}</h3>
                <span className="roll-number">{student.rollNo}</span>
            </div>

            <div className="card-body">
                <div className="card-info">
                    <span className="label">Branch</span>
                    <span className="value">{student.branch}</span>
                </div>
                <div className="card-info">
                    <span className="label">Semester</span>
                    <span className="value">{student.semester}</span>
                </div>
                <div className="card-info">
                    <span className="label">Percentage</span>
                    <span className="value">{calculatePercentage()}%</span>
                </div>
            </div>

            <div className="card-footer">
                <div className="metric">
                    <span className="metric-value">{student.cgpa}</span>
                    <span className="metric-label">CGPA</span>
                </div>
                <div className="metric">
                    <span className="metric-value">{student.attendance}%</span>
                    <span className="metric-label">Attendance</span>
                </div>
            </div>
        </div>
    )
}

export default StudentCard
