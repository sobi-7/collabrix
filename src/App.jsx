import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import TeamPage from './pages/TeamPage';
import ProjectPage from './pages/ProjectPage'
import AdminSignupPage from './pages/AdminSignupPage';
import ProtectedRoute from './components/ProtectedRoutes';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import ResetPasswordPage from './pages/ResetPasswordPage';

const queryClient = new QueryClient();

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem('token'));

  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <Routes>
          <Route
            path="/login"
            element={!isAuthenticated ? <LoginPage setIsAuthenticated={setIsAuthenticated} /> : <Navigate to="/dashboard" />}
          />
          {/* NEW: Admin Signup Route */}
          <Route
            path="/admin-signup"
            element={!isAuthenticated ? <AdminSignupPage setIsAuthenticated={setIsAuthenticated} /> : <Navigate to="/dashboard" />}
          />
          <Route
            path="/forgot-password"
            element={!isAuthenticated ? <ForgotPasswordPage /> : <Navigate to="/dashboard" />}
          />

          <Route
            path="/reset-password"
            element={!isAuthenticated ? <ResetPasswordPage /> : <Navigate to="/dashboard" />}
          />

          {/* Protected Routes - Dashboard */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <DashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/team/:teamId"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <TeamPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/project/:projectId"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <ProjectPage />
              </ProtectedRoute>
            }
          />
          <Route path="/" element={<Navigate to="/dashboard" />} />
        </Routes>
      </Router>
    </QueryClientProvider>
  );
}

export default App;