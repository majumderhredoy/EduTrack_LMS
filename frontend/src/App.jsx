import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useAuthStore } from './store/authStore';

// Pages
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import CoursesPage from './pages/CoursesPage';
import CourseDetailPage from './pages/CourseDetailPage';
import LearnPage from './pages/LearnPage';
import CartPage from './pages/CartPage';
import PaymentGateway from './pages/PaymentGateway';

// Student Dashboard
import StudentDashboard from './pages/student/StudentDashboard';

// Instructor Pages
import InstructorDashboard from './pages/instructor/InstructorDashboard';
import CreateCourse from './pages/instructor/CreateCourse';
import EditCourse from './pages/instructor/EditCourse';
import ManageLessons from './pages/instructor/ManageLessons';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUsers from './pages/admin/AdminUsers';
import AdminCourses from './pages/admin/AdminCourses';
import AdminPayments from './pages/admin/AdminPayments';

// Components
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  const { initAxios } = useAuthStore();

  useEffect(() => {
    initAxios();
  }, []);

  return (
    <BrowserRouter>
      <Toaster
        position="top-right"
        toastOptions={{
          style: { 
            background: '#ffffff', 
            color: '#0f172a', 
            border: '2px solid #f1f5f9', 
            borderRadius: '24px',
            padding: '16px 24px',
            fontWeight: '600',
            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.05)'
          },
          success: { iconTheme: { primary: '#4f46e5', secondary: '#ffffff' } },
          error: { iconTheme: { primary: '#ef4444', secondary: '#ffffff' } },
        }}
      />
      <Routes>
        {/* Public routes with Navbar */}
        <Route path="/" element={<><Navbar /><HomePage /><Footer /></>} />
        <Route path="/courses" element={<><Navbar /><CoursesPage /><Footer /></>} />
        <Route path="/courses/:id" element={<><Navbar /><CourseDetailPage /><Footer /></>} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Auth routes */}
        <Route path="/cart" element={
          <ProtectedRoute roles={['student', 'instructor', 'admin']}>
            <Navbar /><CartPage /><Footer />
          </ProtectedRoute>
        } />

        {/* Checkout / Payment Gateway */}
        <Route path="/checkout" element={
          <ProtectedRoute roles={['student', 'instructor', 'admin']}>
            <Navbar /><PaymentGateway /><Footer />
          </ProtectedRoute>
        } />

        {/* Student routes */}
        <Route path="/dashboard" element={
          <ProtectedRoute roles={['student', 'instructor', 'admin']}>
            <Navbar /><StudentDashboard />
          </ProtectedRoute>
        } />
        <Route path="/learn/:courseId" element={
          <ProtectedRoute roles={['student', 'instructor', 'admin']}>
            <LearnPage />
          </ProtectedRoute>
        } />

        {/* Instructor routes */}
        <Route path="/instructor" element={
          <ProtectedRoute roles={['instructor', 'admin']}>
            <Navbar /><InstructorDashboard />
          </ProtectedRoute>
        } />
        <Route path="/instructor/create" element={
          <ProtectedRoute roles={['instructor', 'admin']}>
            <Navbar /><CreateCourse />
          </ProtectedRoute>
        } />
        <Route path="/instructor/courses/:id/edit" element={
          <ProtectedRoute roles={['instructor', 'admin']}>
            <Navbar /><EditCourse />
          </ProtectedRoute>
        } />
        <Route path="/instructor/courses/:id/lessons" element={
          <ProtectedRoute roles={['instructor', 'admin']}>
            <Navbar /><ManageLessons />
          </ProtectedRoute>
        } />

        {/* Admin routes */}
        <Route path="/admin" element={
          <ProtectedRoute roles={['admin']}>
            <AdminDashboard />
          </ProtectedRoute>
        } />
        <Route path="/admin/users" element={
          <ProtectedRoute roles={['admin']}>
            <AdminUsers />
          </ProtectedRoute>
        } />
        <Route path="/admin/courses" element={
          <ProtectedRoute roles={['admin']}>
            <AdminCourses />
          </ProtectedRoute>
        } />
        <Route path="/admin/payments" element={
          <ProtectedRoute roles={['admin']}>
            <AdminPayments />
          </ProtectedRoute>
        } />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
