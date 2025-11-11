import React, { useState } from 'react';
// File Location: frontend/src/App.jsx
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { AppNavbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { Sidebar } from './components/common/Sidebar';

import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Home from './pages/Home';
import NotFound from './pages/NotFound';

import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import PatientSearch from './components/patient/PatientSearch';


const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to="/login" />;
};

function AppContent() {
  const [showSidebar, setShowSidebar] = useState(false);
  const { isAuthenticated } = useAuth();

  return (
    <Router>
      <div className="d-flex flex-column min-vh-100">
        <AppNavbar 
          onMenuClick={() => setShowSidebar(true)} 
          showMenuButton={isAuthenticated}
        />
        {isAuthenticated && (
          <Sidebar 
            show={showSidebar} 
            handleClose={() => setShowSidebar(false)} 
          />
        )}
        <main className="flex-grow-1">
          <Routes>
            <Route 
  path="/patient-search" 
  element={
    <ProtectedRoute>
      <PatientSearch />
    </ProtectedRoute>
  } 
/>

            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route 
              path="/dashboard" 
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              } 
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
