import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem('students')
    return saved ? JSON.parse(saved) : []
  })

  const [form, setForm] = useState({
    name: '',
    rollNo: '',
    email: '',
    phone: '',
    course: ''
  })

  const [search, setSearch] = useState('')
  const [editId, setEditId] = useState(null)

  useEffect(() => {
    localStorage.setItem('students', JSON.stringify(students))
  }, [students])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!form.name.trim() || !form.rollNo.trim() ||
        !form.email.trim() || !form.phone.trim() ||
        !form.course.trim()) {
      alert('Please fill all fields!')
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      alert('Please enter a valid email!')
      return
    }

    if (!/^\d{10}$/.test(form.phone)) {
      alert('Phone number must be 10 digits!')
      return
    }

    if (editId !== null) {
      setStudents(students.map(student =>
        student.id === editId ? { ...form, id: editId } : student
      ))
      setEditId(null)
      alert('Student updated successfully!')
    } else {
      if (students.some(s => s.rollNo === form.rollNo)) {
        alert('This Roll Number already exists!')
        return
      }

      setStudents([...students, { ...form, id: Date.now() }])
      alert('Student registered successfully!')
    }

    setForm({
      name: '',
      rollNo: '',
      email: '',
      phone: '',
      course: ''
    })
  }

  const handleEdit = (student) => {
    setForm({
      name: student.name,
      rollNo: student.rollNo,
      email: student.email,
      phone: student.phone,
      course: student.course
    })
    setEditId(student.id)
  }

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      setStudents(students.filter(student => student.id !== id))
    }
  }

  const filteredStudents = students.filter(student =>
    `${student.name} ${student.rollNo} ${student.course}`
      .toLowerCase()
      .includes(search.toLowerCase())
  )

  return (
    <div className="app">
      <header className="header">
        <div>
          <h1>Student<span>Hub</span></h1>
          <p>Student Registration & Management System</p>
        </div>
        <div className="header-badge">Admin Panel</div>
      </header>

      <main className="container">
        <section className="stats">
          <div className="stat-card">
            <h3>Total Students</h3>
            <h2>{students.length}</h2>
          </div>
          <div className="stat-card">
            <h3>Registered Courses</h3>
            <h2>{new Set(students.map(s => s.course)).size}</h2>
          </div>
          <div className="stat-card">
            <h3>System Status</h3>
            <h2 className="active">Active</h2>
          </div>
        </section>

        <section className="form-section">
          <h2>{editId !== null ? 'Update Student' : 'Register New Student'}</h2>
          <p className="subtitle">Enter student details below</p>

          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="input-group">
                <label>Full Name</label>
                <input
                  name="name"
                  placeholder="Enter full name"
                  value={form.name}
                  onChange={handleChange}
                />
              </div>

              <div className="input-group">
                <label>Roll Number</label>
                <input
                  name="rollNo"
                  placeholder="Enter roll number"
                  value={form.rollNo}
                  onChange={handleChange}
                />
              </div>

              <div className="input-group">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter email"
                  value={form.email}
                  onChange={handleChange}
                />
              </div>

              <div className="input-group">
                <label>Phone Number</label>
                <input
                  name="phone"
                  placeholder="10 digit mobile number"
                  value={form.phone}
                  onChange={handleChange}
                  maxLength="10"
                />
              </div>

              <div className="input-group full-width">
                <label>Course</label>
                <select name="course" value={form.course} onChange={handleChange}>
                  <option value="">Select Course</option>
                  <option value="BCA">BCA</option>
                  <option value="BBA">BBA</option>
                  <option value="B.Tech">B.Tech</option>
                  <option value="MCA">MCA</option>
                  <option value="MBA">MBA</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div className="form-buttons">
              <button type="submit" className="submit-btn">
                {editId !== null ? 'Update Student' : 'Register Student'}
              </button>

              {editId !== null && (
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => {
                    setEditId(null)
                    setForm({
                      name: '',
                      rollNo: '',
                      email: '',
                      phone: '',
                      course: ''
                    })
                  }}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="table-section">
          <div className="table-heading">
            <div>
              <h2>Student Records</h2>
              <p className="subtitle">Manage all registered students</p>
            </div>

            <input
              className="search"
              placeholder="Search students..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Roll No.</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Course</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredStudents.length > 0 ? (
                  filteredStudents.map(student => (
                    <tr key={student.id}>
                      <td>{student.rollNo}</td>
                      <td>{student.name}</td>
                      <td>{student.email}</td>
                      <td>{student.phone}</td>
                      <td><span className="course-tag">{student.course}</span></td>
                      <td>
                        <button className="edit-btn" onClick={() => handleEdit(student)}>
                          Edit
                        </button>
                        <button className="delete-btn" onClick={() => handleDelete(student.id)}>
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="empty">
                      No student records found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      <footer>
        <p>© 2026 StudentHub | Student Management System</p>
      </footer>
    </div>
  )
}

export default App