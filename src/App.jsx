import { useEffect, useMemo, useState } from 'react'
import './App.css'

const rolePages = {
  admin: ['Overview', 'Students', 'Reports', 'Settings'],
  teacher: ['Overview', 'Classes', 'Grades', 'Attendance'],
  student: ['Overview', 'Grades', 'Attendance', 'Messages'],
}

const adminStats = [
  { title: 'Total Students', value: '1,248', trend: '+8%' },
  { title: 'Active Classes', value: '42', trend: '+2%' },
  { title: 'Attendance Rate', value: '93%', trend: '+1.5%' },
  { title: 'Enrollment Growth', value: '18%', trend: '+3%' },
]

const students = [
  { id: 'STU-101', name: 'Aarav Mehta', grade: 'Grade 9', attendance: '96%', status: 'Active' },
  { id: 'STU-102', name: 'Isha Nair', grade: 'Grade 8', attendance: '92%', status: 'Active' },
  { id: 'STU-103', name: 'Kabir Shah', grade: 'Grade 10', attendance: '88%', status: 'At Risk' },
  { id: 'STU-104', name: 'Riya Das', grade: 'Grade 7', attendance: '95%', status: 'Active' },
]

const teacherClasses = [
  { className: 'Math - Grade 8', period: '9:00 AM', room: 'B-201', students: 32 },
  { className: 'Math - Grade 9', period: '10:30 AM', room: 'B-203', students: 30 },
  { className: 'Algebra - Grade 10', period: '1:00 PM', room: 'C-101', students: 28 },
]

const gradebook = [
  { subject: 'Mathematics', score: 89, grade: 'A-' },
  { subject: 'Science', score: 93, grade: 'A' },
  { subject: 'English', score: 85, grade: 'B+' },
  { subject: 'Social Studies', score: 91, grade: 'A-' },
]

const attendanceLog = [
  { date: '2026-02-20', status: 'Present' },
  { date: '2026-02-21', status: 'Present' },
  { date: '2026-02-22', status: 'Absent' },
  { date: '2026-02-23', status: 'Present' },
  { date: '2026-02-24', status: 'Present' },
]

const announcements = [
  { title: 'Parent-Teacher Meeting', text: 'Scheduled on March 2 at 10:00 AM.' },
  { title: 'Exam Timetable Published', text: 'Final term exam slots are now available.' },
  { title: 'Library Access Update', text: 'Digital resource portal has been upgraded.' },
]

function App() {
  const [authMode, setAuthMode] = useState('login')
  const [sessionRole, setSessionRole] = useState('')
  const [activePage, setActivePage] = useState('Overview')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [selectedRole, setSelectedRole] = useState('admin')
  const [registeredUsers, setRegisteredUsers] = useState(() => {
    const storedUsers = localStorage.getItem('eduerp-users')
    return storedUsers ? JSON.parse(storedUsers) : []
  })
  const [settings, setSettings] = useState({
    schoolName: 'Springfield High School',
    academicYear: '2025-2026',
    timezone: 'Eastern Time (ET)',
    emailNotifications: true,
    smsNotifications: false,
  })

  const navItems = useMemo(() => rolePages[sessionRole] ?? [], [sessionRole])

  useEffect(() => {
    localStorage.setItem('eduerp-users', JSON.stringify(registeredUsers))
  }, [registeredUsers])

  const handleLogin = (event) => {
    event.preventDefault()
    const matchedUser = registeredUsers.find(
      (user) => user.email === email && user.password === password && user.role === selectedRole,
    )

    if (matchedUser) {
      setSessionRole(selectedRole)
      setActivePage('Overview')
      return
    }

    window.alert('Account not found. Please register first or check your credentials.')
  }

  const handleRegister = (event) => {
    event.preventDefault()

    if (password.length < 6) {
      window.alert('Password must be at least 6 characters.')
      return
    }

    if (password !== confirmPassword) {
      window.alert('Passwords do not match.')
      return
    }

    const exists = registeredUsers.some((user) => user.email === email)
    if (exists) {
      window.alert('Email already registered. Please log in.')
      setAuthMode('login')
      return
    }

    setRegisteredUsers([...registeredUsers, { email, password, role: selectedRole }])
    setAuthMode('login')
    setPassword('')
    setConfirmPassword('')
    window.alert('Registration successful. You can now log in.')
  }

  const logout = () => {
    setSessionRole('')
    setEmail('')
    setPassword('')
  }

  if (!sessionRole) {
    return (
      <main className="login-screen">
        <section className="login-card">
          <div className="logo-badge">ER</div>
          <h1>EduERP</h1>
          <p className="subtitle">Educational Resource Planning System</p>

          <div className="role-select">
            {['admin', 'teacher', 'student'].map((role) => (
              <button
                key={role}
                type="button"
                className={selectedRole === role ? 'active' : ''}
                onClick={() => setSelectedRole(role)}
              >
                {role[0].toUpperCase() + role.slice(1)}
              </button>
            ))}
          </div>

          <form onSubmit={authMode === 'login' ? handleLogin : handleRegister}>
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />

            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />

            {authMode === 'register' && (
              <>
                <label htmlFor="confirmPassword">Confirm Password</label>
                <input
                  id="confirmPassword"
                  type="password"
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  required
                />
              </>
            )}

            <button type="submit" className="primary-btn">
              {authMode === 'login' ? 'Sign In' : 'Create Account'}
            </button>
          </form>

          <div className="auth-switch">
            {authMode === 'login' ? "Don't have an account?" : 'Already have an account?'}
            <button
              type="button"
              className="auth-link"
              onClick={() => {
                setAuthMode(authMode === 'login' ? 'register' : 'login')
                setPassword('')
                setConfirmPassword('')
              }}
            >
              {authMode === 'login' ? 'Register' : 'Login'}
            </button>
          </div>
        </section>
      </main>
    )
  }

  return (
    <main className="dashboard">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">ER</div>
          <div>
            <h2>EduERP</h2>
            <p>{sessionRole[0].toUpperCase() + sessionRole.slice(1)} Panel</p>
          </div>
        </div>

        <nav>
          {navItems.map((item) => (
            <button
              key={item}
              type="button"
              className={`nav-item ${activePage === item ? 'active' : ''}`}
              onClick={() => setActivePage(item)}
            >
              {item}
            </button>
          ))}
        </nav>

        <button className="logout-btn" onClick={logout} type="button">
          Logout
        </button>
      </aside>

      <section className="content">
        <header className="topbar">
          <div>
            <h1>{activePage}</h1>
            <p>Manage your institution effectively</p>
          </div>
          <span className="badge">{sessionRole.toUpperCase()}</span>
        </header>

        {sessionRole === 'admin' && activePage === 'Overview' && (
          <>
            <section className="kpi-grid">
              {adminStats.map((item) => (
                <article className="kpi-card" key={item.title}>
                  <span>{item.trend}</span>
                  <h3>{item.value}</h3>
                  <p>{item.title}</p>
                </article>
              ))}
            </section>
            <section className="chart-grid">
              <article className="panel">
                <h2>Enrollment Trend</h2>
                <svg viewBox="0 0 360 180" className="line-chart" aria-hidden="true">
                  <polyline points="20,125 78,118 138,112 198,106 258,100 332,92" />
                </svg>
              </article>
              <article className="panel">
                <h2>Students by Grade</h2>
                <div className="bars">
                  {[86, 92, 89, 95, 78, 72].map((height, index) => (
                    <div className="bar-wrap" key={String(height) + String(index)}>
                      <div className="bar" style={{ height: `${height}%` }} />
                      <small>{`G${index + 6}`}</small>
                    </div>
                  ))}
                </div>
              </article>
            </section>
          </>
        )}

        {sessionRole === 'admin' && activePage === 'Students' && (
          <section className="panel">
            <h2>Student Management</h2>
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Grade</th>
                  <th>Attendance</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student) => (
                  <tr key={student.id}>
                    <td>{student.id}</td>
                    <td>{student.name}</td>
                    <td>{student.grade}</td>
                    <td>{student.attendance}</td>
                    <td>{student.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}

        {sessionRole === 'admin' && activePage === 'Reports' && (
          <section className="panel report-grid">
            <article>
              <h3>Attendance Report</h3>
              <p>Generate class and grade level attendance summaries.</p>
              <button type="button">Generate</button>
            </article>
            <article>
              <h3>Performance Report</h3>
              <p>Track subject results and pass/fail analytics.</p>
              <button type="button">Generate</button>
            </article>
            <article>
              <h3>Resource Utilization</h3>
              <p>Review lab, library, and classroom usage metrics.</p>
              <button type="button">Generate</button>
            </article>
          </section>
        )}

        {sessionRole === 'admin' && activePage === 'Settings' && (
          <section className="settings-layout">
            <article className="panel">
              <h2>General Settings</h2>
              <label htmlFor="schoolName">School Name</label>
              <input
                id="schoolName"
                value={settings.schoolName}
                onChange={(event) => setSettings({ ...settings, schoolName: event.target.value })}
              />
              <div className="two-col">
                <div>
                  <label htmlFor="academicYear">Academic Year</label>
                  <input
                    id="academicYear"
                    value={settings.academicYear}
                    onChange={(event) => setSettings({ ...settings, academicYear: event.target.value })}
                  />
                </div>
                <div>
                  <label htmlFor="timezone">Timezone</label>
                  <select
                    id="timezone"
                    value={settings.timezone}
                    onChange={(event) => setSettings({ ...settings, timezone: event.target.value })}
                  >
                    <option>Eastern Time (ET)</option>
                    <option>Central Time (CT)</option>
                    <option>Mountain Time (MT)</option>
                    <option>Pacific Time (PT)</option>
                  </select>
                </div>
              </div>
            </article>
            <article className="panel">
              <h2>Notification Settings</h2>
              <div className="toggle-row">
                <strong>Email Notifications</strong>
                <button
                  className={`switch ${settings.emailNotifications ? 'on' : ''}`}
                  onClick={() => setSettings({ ...settings, emailNotifications: !settings.emailNotifications })}
                  type="button"
                />
              </div>
              <div className="toggle-row">
                <strong>SMS Notifications</strong>
                <button
                  className={`switch ${settings.smsNotifications ? 'on' : ''}`}
                  onClick={() => setSettings({ ...settings, smsNotifications: !settings.smsNotifications })}
                  type="button"
                />
              </div>
            </article>
          </section>
        )}

        {sessionRole === 'teacher' && (
          <>
            {activePage === 'Overview' && (
              <section className="panel">
                <h2>Teacher Overview</h2>
                <p>Today: 3 classes, 18 assignments pending review, average attendance 91%.</p>
              </section>
            )}
            {activePage === 'Classes' && (
              <section className="panel">
                <h2>Class Management</h2>
                <table>
                  <thead>
                    <tr>
                      <th>Class</th>
                      <th>Period</th>
                      <th>Room</th>
                      <th>Students</th>
                    </tr>
                  </thead>
                  <tbody>
                    {teacherClasses.map((item) => (
                      <tr key={item.className}>
                        <td>{item.className}</td>
                        <td>{item.period}</td>
                        <td>{item.room}</td>
                        <td>{item.students}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </section>
            )}
            {activePage === 'Grades' && (
              <section className="panel">
                <h2>Grading Center</h2>
                <p>Use this area to publish marks, review submissions, and update gradebooks.</p>
              </section>
            )}
            {activePage === 'Attendance' && (
              <section className="panel">
                <h2>Attendance Tracking</h2>
                <p>Mark and review attendance by class period with automated alerts.</p>
              </section>
            )}
          </>
        )}

        {sessionRole === 'student' && (
          <>
            {activePage === 'Overview' && (
              <section className="panel">
                <h2>Student Overview</h2>
                <p>Current GPA: 3.72 | Attendance: 94% | Pending assignments: 2</p>
              </section>
            )}
            {activePage === 'Grades' && (
              <section className="panel">
                <h2>My Grades</h2>
                <table>
                  <thead>
                    <tr>
                      <th>Subject</th>
                      <th>Score</th>
                      <th>Grade</th>
                    </tr>
                  </thead>
                  <tbody>
                    {gradebook.map((item) => (
                      <tr key={item.subject}>
                        <td>{item.subject}</td>
                        <td>{item.score}</td>
                        <td>{item.grade}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </section>
            )}
            {activePage === 'Attendance' && (
              <section className="panel">
                <h2>Attendance Record</h2>
                <table>
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {attendanceLog.map((item) => (
                      <tr key={item.date}>
                        <td>{item.date}</td>
                        <td>{item.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </section>
            )}
            {activePage === 'Messages' && (
              <section className="panel report-grid">
                {announcements.map((item) => (
                  <article key={item.title}>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </article>
                ))}
              </section>
            )}
          </>
        )}
      </section>
    </main>
  )
}

export default App
