import { useState, useEffect } from 'react'

function StudentForm({ student, onSave, onCancel }) {
    const defaultSubjects = [
        { name: 'Data Structures', marks: '', total: 100 },
        { name: 'Algorithms', marks: '', total: 100 },
        { name: 'Database Systems', marks: '', total: 100 },
        { name: 'Operating Systems', marks: '', total: 100 },
        { name: 'Computer Networks', marks: '', total: 100 }
    ]

    const [formData, setFormData] = useState({
        name: '',
        rollNo: '',
        semester: 1,
        branch: 'Computer Science',
        subjects: defaultSubjects,
        attendance: '',
        cgpa: ''
    })

    const [errors, setErrors] = useState({})

    useEffect(() => {
        if (student) {
            setFormData({
                id: student.id,
                name: student.name,
                rollNo: student.rollNo,
                semester: student.semester,
                branch: student.branch,
                subjects: student.subjects.map(s => ({ ...s, marks: s.marks.toString() })),
                attendance: student.attendance.toString(),
                cgpa: student.cgpa.toString()
            })
        }
    }, [student])

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }))
        }
    }

    const handleSubjectChange = (index, value) => {
        const updatedSubjects = [...formData.subjects]
        updatedSubjects[index] = { ...updatedSubjects[index], marks: value }
        setFormData(prev => ({
            ...prev,
            subjects: updatedSubjects
        }))
    }

    const validateForm = () => {
        const newErrors = {}

        if (!formData.name.trim()) {
            newErrors.name = 'Name is required'
        }

        if (!formData.rollNo.trim()) {
            newErrors.rollNo = 'Roll number is required'
        }

        const attendance = parseFloat(formData.attendance)
        if (isNaN(attendance) || attendance < 0 || attendance > 100) {
            newErrors.attendance = 'Attendance must be between 0 and 100'
        }

        const cgpa = parseFloat(formData.cgpa)
        if (isNaN(cgpa) || cgpa < 0 || cgpa > 10) {
            newErrors.cgpa = 'CGPA must be between 0 and 10'
        }

        formData.subjects.forEach((sub, idx) => {
            const marks = parseInt(sub.marks)
            if (isNaN(marks) || marks < 0 || marks > sub.total) {
                newErrors[`subject_${idx}`] = `Marks must be between 0 and ${sub.total}`
            }
        })

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        if (!validateForm()) {
            return
        }

        const processedData = {
            ...formData,
            semester: parseInt(formData.semester),
            attendance: parseFloat(formData.attendance),
            cgpa: parseFloat(formData.cgpa),
            subjects: formData.subjects.map(s => ({
                ...s,
                marks: parseInt(s.marks)
            }))
        }

        onSave(processedData)
    }

    return (
        <div className="student-form">
            <h2>{student ? 'Edit Student' : 'Add New Student'}</h2>

            <form onSubmit={handleSubmit}>
                <div className="form-section">
                    <h3>Basic Information</h3>

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="name">Full Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter student name"
                            />
                            {errors.name && <span className="error-msg">{errors.name}</span>}
                        </div>

                        <div className="form-group">
                            <label htmlFor="rollNo">Roll Number</label>
                            <input
                                type="text"
                                id="rollNo"
                                name="rollNo"
                                value={formData.rollNo}
                                onChange={handleChange}
                                placeholder="e.g. CS2021009"
                            />
                            {errors.rollNo && <span className="error-msg">{errors.rollNo}</span>}
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="branch">Branch</label>
                            <select
                                id="branch"
                                name="branch"
                                value={formData.branch}
                                onChange={handleChange}
                            >
                                <option value="Computer Science">Computer Science</option>
                                <option value="Information Technology">Information Technology</option>
                                <option value="Electronics">Electronics</option>
                                <option value="Mechanical">Mechanical</option>
                                <option value="Civil">Civil</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label htmlFor="semester">Semester</label>
                            <select
                                id="semester"
                                name="semester"
                                value={formData.semester}
                                onChange={handleChange}
                            >
                                {[1, 2, 3, 4, 5, 6, 7, 8].map(sem => (
                                    <option key={sem} value={sem}>{sem}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="attendance">Attendance (%)</label>
                            <input
                                type="number"
                                id="attendance"
                                name="attendance"
                                value={formData.attendance}
                                onChange={handleChange}
                                placeholder="0 - 100"
                                min="0"
                                max="100"
                            />
                            {errors.attendance && <span className="error-msg">{errors.attendance}</span>}
                        </div>

                        <div className="form-group">
                            <label htmlFor="cgpa">CGPA</label>
                            <input
                                type="number"
                                id="cgpa"
                                name="cgpa"
                                value={formData.cgpa}
                                onChange={handleChange}
                                placeholder="0 - 10"
                                min="0"
                                max="10"
                                step="0.1"
                            />
                            {errors.cgpa && <span className="error-msg">{errors.cgpa}</span>}
                        </div>
                    </div>
                </div>

                <div className="form-section">
                    <h3>Subject Marks</h3>

                    <div className="subjects-grid">
                        {formData.subjects.map((subject, index) => (
                            <div className="form-group" key={index}>
                                <label>{subject.name}</label>
                                <input
                                    type="number"
                                    value={subject.marks}
                                    onChange={(e) => handleSubjectChange(index, e.target.value)}
                                    placeholder={`0 - ${subject.total}`}
                                    min="0"
                                    max={subject.total}
                                />
                                {errors[`subject_${index}`] && (
                                    <span className="error-msg">{errors[`subject_${index}`]}</span>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="form-actions">
                    <button type="button" className="btn-cancel" onClick={onCancel}>
                        Cancel
                    </button>
                    <button type="submit" className="btn-save">
                        {student ? 'Update Student' : 'Add Student'}
                    </button>
                </div>
            </form>
        </div>
    )
}

export default StudentForm
