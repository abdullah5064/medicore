// File Location: frontend/src/components/common/Navbar.jsx
import React from 'react';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import { FaMoon, FaSun, FaSignOutAlt } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import './Navbar.css';

export const AppNavbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const { isDarkMode, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <Navbar bg={isDarkMode ? "dark" : "light"} expand="lg" sticky="top" className="navbar-custom">
      <Container>
        <Navbar.Brand href="/" className="fw-bold">
          <span className="brand-icon">⚕️</span> Medicore
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-center gap-3">
            {isAuthenticated ? (
              <>
                <span className="navbar-user">Welcome, {user?.email}</span>
                <Button 
                  variant="outline-primary" 
                  size="sm"
                  onClick={() => navigate('/dashboard')}
                >
                  Dashboard
                </Button>
                <Button 
                  variant="light" 
                  size="sm"
                  onClick={toggleTheme}
                  title="Toggle dark mode"
                >
                  {isDarkMode ? <FaSun /> : <FaMoon />}
                </Button>
                <Button 
                  variant="danger" 
                  size="sm"
                  onClick={handleLogout}
                >
                  <FaSignOutAlt /> Logout
                </Button>
              </>
            ) : (
              <>
                <Button 
                  variant="light" 
                  size="sm"
                  onClick={toggleTheme}
                >
                  {isDarkMode ? <FaSun /> : <FaMoon />}
                </Button>
                <Nav.Link href="/login">Login</Nav.Link>
                <Nav.Link href="/register">Register</Nav.Link>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};