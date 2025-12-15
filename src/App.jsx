import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import PublicLayout from './layouts/PublicLayout';
import DashboardLayout from './layouts/DashboardLayout';
import Home from './pages/public/Home';
import CourseDetail from './pages/public/CourseDetail';
import MyLearning from './pages/dashboard/MyLearning';
import Classroom from './pages/dashboard/Classroom';

function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/course/:id" element={<CourseDetail />} />
      </Route>

      {/* Dashboard Routes */}
      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route index element={<MyLearning />} />
        <Route path="classroom/:courseId" element={<Classroom />} />
        {/* Placeholder for settings */}
        <Route path="settings" element={<div className="p-4 text-center text-gray-500">Settings Page (Coming Soon)</div>} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
