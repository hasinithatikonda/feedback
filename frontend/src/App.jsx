import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Import all your pages
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import StudentDash from './pages/StudentDash';
import TeacherDash from './pages/TeacherDash';
import AdminDash from './pages/AdminDash';
import Reports from './pages/Reports';              
import Configuration from './pages/Configuration';  
import FeedbackForm from './pages/FeedbackForm';
import FeedbackHistory from './pages/FeedbackHistory';
import AccountSettings from './pages/AccountSettings';

function App() {
  return (
    // Removed the <Router> wrapper here since it is already in main.jsx
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<SignUp />} />
      
      {/* Role Dashboards */}
      <Route path="/student-dashboard" element={<StudentDash />} />
      <Route path="/teacher-dashboard" element={<TeacherDash />} />
      <Route path="/admin-dashboard" element={<AdminDash />} />
      
      {/* Admin Sub-Pages */}
      <Route path="/reports" element={<Reports />} />             
      <Route path="/settings" element={<Configuration />} />      
      
      {/* Other Pages */}
      <Route path="/feedback-form" element={<FeedbackForm />} />
      <Route path="/feedback-history" element={<FeedbackHistory />} />
      <Route path="/account-settings" element={<AccountSettings />} />
      
      {/* 404 Catch-All */}
      <Route path="*" element={<h1 style={{ textAlign: 'center', marginTop: '50px' }}>Path not found. Check your URL.</h1>} />
    </Routes>
  );
}

export default App;