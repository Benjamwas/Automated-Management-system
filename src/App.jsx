import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

import { AuthProvider } from '../Context/AuthContext.jsx';

import Login from '../Pages/Login.jsx';
import AdminDashboard from '../Pages/AdminDashboard.jsx';
import TeacherDashboard from '../Pages/TeacherDashboard.jsx';
import StudentDashboard from '../Pages/StudentDashboard.jsx';
import ForgotPassword from '../Pages/ForgotPassword.jsx';
import SignUp from '../Components/signUp.jsx';

function App() {
  return (
  
    
   <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/teacher/dashboard" element={<TeacherDashboard />} />
          <Route path="/student/dashboard" element={<StudentDashboard />} />
          <Route path="/pass-reset" element={<ForgotPassword />} />
          <Route path="/signup" element={<SignUp />} />
        </Routes>
      </Router>
    </AuthProvider>
    
  );
}

export default App;
