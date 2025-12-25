function Statistics({ stats }) {
    return (
        <div className="statistics">
            <div className="stat-card">
                <span className="stat-value">{stats.totalStudents}</span>
                <span className="stat-label">Total Students</span>
            </div>
            <div className="stat-card">
                <span className="stat-value">{stats.classAverage}</span>
                <span className="stat-label">Class CGPA</span>
            </div>
            <div className="stat-card">
                <span className="stat-value">{stats.passingStudents}</span>
                <span className="stat-label">Passing Students</span>
            </div>
            <div className="stat-card">
                <span className="stat-value">{stats.highAttendance}</span>
                <span className="stat-label">Good Attendance</span>
            </div>
        </div>
    )
}

export default Statistics
