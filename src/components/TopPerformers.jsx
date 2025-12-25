function TopPerformers({ students, onStudentClick }) {
    const sortedStudents = [...students].sort((a, b) => b.cgpa - a.cgpa)
    const topFive = sortedStudents.slice(0, 5)

    return (
        <div className="top-performers">
            {topFive.map((student, index) => (
                <div
                    key={student.id}
                    className="performer-item"
                    onClick={() => onStudentClick(student)}
                >
                    <span className="rank">#{index + 1}</span>
                    <div className="performer-info">
                        <span className="performer-name">{student.name}</span>
                        <span className="performer-roll">{student.rollNo}</span>
                    </div>
                    <span className="performer-cgpa">{student.cgpa}</span>
                </div>
            ))}
        </div>
    )
}

export default TopPerformers
