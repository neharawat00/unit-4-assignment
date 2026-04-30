
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./App.css";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

export default function App() {
  const [page, setPage] = useState("dashboard");
  const [dark, setDark] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [showCalc, setShowCalc] = useState(false);
  const [editing, setEditing] = useState(false);
  const [profileName, setProfileName] = useState("Neha");
  const [profileCourse, setProfileCourse] = useState("BCA (AI & DS)");
  const [profileUniversity, setProfileUniversity] = useState("KR Mangalam University, Gurugram");
  const [profileSection, setProfileSection] = useState("B");
  const [profileEmail, setProfileEmail] = useState("2501060112@krmu.edu.in");
  const [profileRollNumber, setProfileRollNumber] = useState("2501060112");

  // Enhanced data 
  const [marks, setMarks] = useState([
    { subject: "Math", score: 38, max: 40 },
    { subject: "Cloud", score: 39, max: 40 },
    { subject: "DSA", score: 22, max: 40 },
    { subject: "Frontend", score: 30, max: 40 },
    { subject: "Design", score: 37, max: 40 },
    { subject: "Comm", score: 36, max: 40 },
  ]);

  const attendance = [
    { subject: "Math", percent: 95 },
    { subject: "Cloud", percent: 91 },
    { subject: "DSA", percent: 87 },
    { subject: "Frontend", percent: 90 },
    { subject: "Design", percent: 91 },
    { subject: "Comm", percent: 95 },
  ];

  // Semester trend data
  const semesterData = [
    { semester: "S1", cgpa: 8.5 },
    { semester: "S2", cgpa: 8.7 },
    { semester: "S3", cgpa: 9.1 },
    { semester: "S4", cgpa: 9.3 },
  ];

  // Skill levels for radar
  const skillData = [
    { skill: "Math", A: 85, fullMark: 100 },
    { skill: "DSA", A: 70, fullMark: 100 },
    { skill: "Cloud", A: 90, fullMark: 100 },
    { skill: "Frontend", A: 80, fullMark: 100 },
    { skill: "Design", A: 88, fullMark: 100 },
  ];

  // Average marks for comparison
  const avgMarks = marks.map(m => ({ subject: m.subject, score: 35 }));

  const assignments = [
    { name: "Math HW3", due: "Tomorrow", status: "Pending" },
    { name: "DSA Project", due: "Friday", status: "In Progress" },
    { name: "Cloud Quiz", due: "Done", status: "Completed" },
  ];

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  useEffect(() => {
    // Simulate dynamic data updates
    const interval = setInterval(() => {
      setMarks(prev => prev.map((m, i) => ({
        ...m,
        score: Math.min(40, m.score + (Math.random() - 0.5) * 2)
      })));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={dark ? "app dark" : "app"}>
      
      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <h2>🚀 EduDash</h2>
          <button onClick={toggleSidebar} className="sidebar-toggle">✕</button>
        </div>
        <ul>
          <motion.li 
            className="motion-hover"
            whileHover={{ scale: 1.05 }}
            onClick={() => {setPage("dashboard"); setSidebarOpen(false);}}
          >
            <span>📊</span> Dashboard
          </motion.li>
          <motion.li 
            className="motion-hover"
            whileHover={{ scale: 1.05 }}
            onClick={() => {setPage("attendance"); setSidebarOpen(false);}}
          >
            <span>📈</span> Attendance
          </motion.li>
          <motion.li 
            className="motion-hover"
            whileHover={{ scale: 1.05 }}
            onClick={() => {setPage("performance"); setSidebarOpen(false);}}
          >
            <span>🎯</span> Performance
          </motion.li>
          <motion.li 
            className="motion-hover"
            whileHover={{ scale: 1.05 }}
            onClick={() => {setPage("timetable"); setSidebarOpen(false);}}
          >
            <span>📅</span> Timetable
          </motion.li>
          <motion.li 
            className="motion-hover"
            whileHover={{ scale: 1.05 }}
            onClick={() => {setPage("profile"); setSidebarOpen(false);}}
          >
            <span>👤</span> Profile
          </motion.li>
        </ul>
      </aside>

      {/* Main */}
      <main className="main">
        <div className="topbar">
          <div>
            <h1>📊 Advanced Student Dashboard</h1>
            <motion.button 
              className="motion-hover"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowCalc(true)}
            >
              🧮 Grade Calculator
            </motion.button>
          </div>
          <div className="topbar-right">
            <motion.div className="notifications" whileHover={{ scale: 1.05 }}>
              <span>🔔 {notifications.length}</span>
              <div className="notif-dropdown">
                {notifications.map((notif, index) => (
                  <div key={index} className={`notif ${notif.type || 'info'}`}>
                    {notif.msg || 'New notification'}
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.button 
              className="motion-hover"
              whileHover={{ scale: 1.05 }}
              onClick={() => setDark(!dark)}
            >
              {dark ? "☀ Light" : "🌙 Dark"}
            </motion.button>
            <motion.button 
              className="motion-hover mobile-menu"
              whileHover={{ scale: 1.05 }}
              onClick={toggleSidebar}
            >
              ☰
            </motion.button>
          </div>
        </div>

        {/* Dashboard */}
        {page === "dashboard" && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            className="page-content"
          >
            <div className="cards">
              <motion.div className="card gradient" whileHover={{ scale: 1.05 }}>
                📊 Attendance <br/><strong>92%</strong>
              </motion.div>
              <motion.div className="card gradient" whileHover={{ scale: 1.05 }}>
                📚 Subjects <br/><strong>6 Active</strong>
              </motion.div>
              <motion.div className="card gradient" whileHover={{ scale: 1.05 }}>
                📝 Assignments <br/><strong>3 Pending</strong>
              </motion.div>
              <motion.div className="card gradient" whileHover={{ scale: 1.05 }}>
                🎯 CGPA <br/><strong>9.25</strong>
              </motion.div>
            </div>

            {/* CGPA Trend Area Chart */}
            <div className="card">
              <h2>📈 CGPA Trend</h2>
              <div className="chartBox">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={semesterData}>
                    <defs>
                      <linearGradient id="cgpaGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#6366f1"/>
                        <stop offset="100%" stopColor="#8b5cf6"/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="semester" />
                    <YAxis />
                    <Tooltip />
                    <Area type="monotone" dataKey="cgpa" stroke="#6366f1" fillOpacity={1} fill="url(#cgpaGradient)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Recent Assignments */}
            <div className="card">
              <h2>📋 Recent Assignments</h2>
              <table className="table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Due</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {assignments.map((asg, i) => (
                    <motion.tr key={i} whileHover={{ background: 'rgba(99,102,241,0.1)' }}>
                      <td>{asg.name}</td>
                      <td>{asg.due}</td>
                      <td>
                        <span className={`status ${asg.status.toLowerCase().replace(' ', '-')}`}>
                          {asg.status}
                        </span>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Attendance Line */}
            <div className="card">
              <h2>📊 Attendance Graph</h2>
              <div className="chartBox">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={attendance}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="subject" angle={-45} height={60} />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="percent" stroke="#10b981" strokeWidth={4} dot={{ fill: '#10b981', strokeWidth: 2 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </motion.div>
        )}

        {/* ATTENDANCE */}
        {page === "attendance" && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="page-content"
          >
            <div className="card">
              <h2>📈 Attendance Analysis</h2>
              <div className="chartBox">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={attendance}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="subject" angle={-45} height={60} />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="percent" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </motion.div>
        )}

        {/* PERFORMANCE */}
        {page === "performance" && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="page-content"
          >
            <div className="card">
              <h2>🎯 Skills Radar</h2>
              <div className="chartBox">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={skillData}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="skill" />
                    <Radar name="Skill Level" dataKey="A" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="card">
              <h2>📊 Marks vs Average</h2>
              <div className="chartBox">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={marks}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="subject" angle={-45} height={80} />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="score" fill="#10b981" radius={[4, 4, 0, 0]} name="Your Score" />
                    {avgMarks && (
                      <Bar dataKey="score" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Average" data={avgMarks} />
                    )}
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </motion.div>
        )}

        {/* TIMETABLE */}
        {page === "timetable" && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="page-content"
          >
            <div className="card">
              <h2>📅 Interactive Timetable</h2>
              <div className="timetable-grid">
                {["Mon", "Tue", "Wed", "Thu", "Fri"].map(day => (
                  <div key={day} className="day-column">
                    <h4>{day}</h4>
                    <div className="slots">
                      <div className="slot math">Math</div>
                      <div className="slot dsa">DSA</div>
                      <div className="slot cloud">Cloud</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* PROFILE */}
        {page === "profile" && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="page-content"
          >
            <motion.div 
              className="card profile"
              whileHover={{ scale: 1.02 }}
            >
              <motion.img 
                src="https://i.pravatar.cc/150" 
                alt="profile"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
/>
              <motion.h2 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                {editing ? (
                  <input 
                    value={profileName} 
                    onChange={(e) => setProfileName(e.target.value)}
                    autoFocus 
                  />
                ) : profileName}
              </motion.h2>
              <p>{profileCourse}</p>
              <p>{profileUniversity}</p>
              <p>Section: {profileSection}</p>
              <p>Email: {profileEmail}</p>
              <p>Roll No: {profileRollNumber}</p>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                onClick={() => setEditing(!editing)}
              >
                {editing ? "💾 Save" : "✏️ Edit Profile"}
              </motion.button>
            </motion.div>
          </motion.div>
        )}

        {/* Grade Calculator Modal */}
        {showCalc && (
          <motion.div 
            className="modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowCalc(false)}
          >
            <motion.div 
              className="modal-content"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              onClick={e => e.stopPropagation()}
            >
              <h3>🧮 Grade Calculator</h3>
              <p>Enter your marks (out of 100) for 6 subjects:</p>
              <div className="calc-inputs">
                {[1,2,3,4,5,6].map(i => (
                  <input key={i} type="number" placeholder={`Subject ${i}`} max="100" />
                ))}
              </div>
              <div className="calc-result">
                <button>Calculate CGPA</button>
                <span>Expected CGPA: --</span>
              </div>
              <button onClick={() => setShowCalc(false)}>Close</button>
            </motion.div>
          </motion.div>
        )}
      </main>
    </div>
  );
} 