import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import StudentLogin from "./pages/StudentLogin";
import StartQuiz from "./pages/StartQuiz";
import SmartQuizApp from "./pages/SmartQuizApp";

import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import AdminCreateStudent from "./pages/AdminCreateStudent";
import AdminStudentsList from "./pages/AdminStudentsList";
import QuizControl from "./pages/QuizControl";

function App() {
  const studentToken = localStorage.getItem("studentToken");
  const adminToken = localStorage.getItem("adminToken");

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/student-login" element={<StudentLogin />} />
        <Route path="/start-quiz" element={studentToken ? <StartQuiz /> : <Navigate to="/student-login" />} />
        <Route path="/quiz" element={studentToken ? <SmartQuizApp /> : <Navigate to="/student-login" />} />

        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/admin-dashboard" element={adminToken ? <AdminDashboard /> : <Navigate to="/admin-login" />} />
        <Route path="/admin/create-student" element={adminToken ? <AdminCreateStudent /> : <Navigate to="/admin-login" />} />
        <Route path="/admin/students-list" element={adminToken ? <AdminStudentsList /> : <Navigate to="/admin-login" />} />
        <Route path="/admin/quiz-control" element={adminToken ? <QuizControl /> : <Navigate to="/admin-login" />} />
      </Routes>
    </Router>
  );
}

export default App;
