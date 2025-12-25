import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

function PerformanceChart({ students }) {
    const getSubjectAverages = () => {
        const subjectTotals = {}
        const subjectCounts = {}

        students.forEach(student => {
            student.subjects.forEach(sub => {
                if (!subjectTotals[sub.name]) {
                    subjectTotals[sub.name] = 0
                    subjectCounts[sub.name] = 0
                }
                subjectTotals[sub.name] += sub.marks
                subjectCounts[sub.name] += 1
            })
        })

        const chartData = []
        for (let subject in subjectTotals) {
            chartData.push({
                subject: subject.length > 12 ? subject.substring(0, 12) + '...' : subject,
                average: Math.round(subjectTotals[subject] / subjectCounts[subject])
            })
        }

        return chartData
    }

    const data = getSubjectAverages()

    return (
        <div className="chart-container">
            <ResponsiveContainer width="100%" height={300}>
                <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis
                        dataKey="subject"
                        angle={-45}
                        textAnchor="end"
                        interval={0}
                        height={80}
                    />
                    <YAxis domain={[0, 100]} />
                    <Tooltip />
                    <Bar dataKey="average" fill="#4a90a4" radius={[4, 4, 0, 0]} />
                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}

export default PerformanceChart
