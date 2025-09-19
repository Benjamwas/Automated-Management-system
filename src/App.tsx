import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

import { AuthProvider } from '../Context/AuthContext';

import Login from '../Pages/Login';
import AdminDashboard from '../Pages/AdminDashboard';

import ForgotPassword from '../Pages/ForgotPassword';
import SignUp from '../Components/signUp';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          
          <Route path="/pass-reset" element={<ForgotPassword />} />
          <Route path="/signup" element={<SignUp />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
