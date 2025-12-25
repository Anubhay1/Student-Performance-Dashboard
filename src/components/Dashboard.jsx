import Statistics from './Statistics'
import PerformanceChart from './PerformanceChart'
import TopPerformers from './TopPerformers'

function Dashboard({ students, onStudentClick }) {
    const calculateClassAverage = () => {
        let total = 0
        students.forEach(student => {
            total += student.cgpa
        })
        return (total / students.length).toFixed(2)
    }

    const getPassingStudents = () => {
        return students.filter(s => s.cgpa >= 5.0).length
    }

    const getHighAttendance = () => {
        return students.filter(s => s.attendance >= 75).length
    }

    const stats = {
        totalStudents: students.length,
        classAverage: calculateClassAverage(),
        passingStudents: getPassingStudents(),
        highAttendance: getHighAttendance()
    }

    return (
        <div className="dashboard">
            <h2>Overview</h2>

            <Statistics stats={stats} />

            <div className="dashboard-grid">
                <div className="chart-section">
                    <h3>Subject-wise Performance</h3>
                    <PerformanceChart students={students} />
                </div>

                <div className="top-performers-section">
                    <h3>Top Performers</h3>
                    <TopPerformers students={students} onStudentClick={onStudentClick} />
                </div>
            </div>
        </div>
    )
}

export default Dashboard
