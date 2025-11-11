import React from 'react';
import { Nav, Offcanvas } from 'react-bootstrap';
import { useAuth } from '../../contexts/AuthContext';
import { FaSearch } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { 
  FaHome, 
  FaUser, 
  FaCalendar, 
  FaFileAlt,
  FaChartBar,
  FaCog,
  FaSignOutAlt 
} from 'react-icons/fa';
import './Sidebar.css';

export const Sidebar = ({ show, handleClose }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    handleClose();
    navigate('/');
  };

  const handleNavigation = (path) => {
    navigate(path);
    handleClose();
  };

  const renderMenuByRole = () => {
    switch (user?.role) {
      case 'patient':
        return (
          <>
             <Nav.Link onClick={() => handleNavigation('/dashboard')} className="nav-item">
        <FaHome className="me-2" /> Dashboard
      </Nav.Link>
      <Nav.Link onClick={() => handleNavigation('/patient-search')} className="nav-item">
        <FaSearch className="me-2" /> My Health Records
      </Nav.Link>
      {/* ... rest of patient menu */}
            <Nav.Link onClick={() => handleNavigation('/dashboard')} className="nav-item">
              <FaHome className="me-2" /> Dashboard
            </Nav.Link>
            <Nav.Link onClick={() => handleNavigation('/profile')} className="nav-item">
              <FaUser className="me-2" /> My Profile
            </Nav.Link>
            <Nav.Link onClick={() => handleNavigation('/appointments')} className="nav-item">
              <FaCalendar className="me-2" /> My Appointments
            </Nav.Link>
            <Nav.Link onClick={() => handleNavigation('/medical-records')} className="nav-item">
              <FaFileAlt className="me-2" /> Medical Records
            </Nav.Link>
          </>
        );
      case 'doctor':
        return (
          <>
          <Nav.Link onClick={() => handleNavigation('/patient-search')} className="nav-item">
  <FaSearch className="me-2" /> Search Patients
</Nav.Link>

            <Nav.Link onClick={() => handleNavigation('/dashboard')} className="nav-item">
              <FaHome className="me-2" /> Dashboard
            </Nav.Link>
            <Nav.Link onClick={() => handleNavigation('/patients')} className="nav-item">
              <FaUser className="me-2" /> My Patients
            </Nav.Link>
            <Nav.Link onClick={() => handleNavigation('/appointments')} className="nav-item">
              <FaCalendar className="me-2" /> Appointments
            </Nav.Link>
            <Nav.Link onClick={() => handleNavigation('/prescriptions')} className="nav-item">
              <FaFileAlt className="me-2" /> Prescriptions
            </Nav.Link>
          </>
        );
      case 'lab_assistant':
        return (
          <>
          <Nav.Link onClick={() => handleNavigation('/patient-search')} className="nav-item">
  <FaSearch className="me-2" /> Search Patients
</Nav.Link>

            <Nav.Link onClick={() => handleNavigation('/dashboard')} className="nav-item">
              <FaHome className="me-2" /> Dashboard
            </Nav.Link>
            <Nav.Link onClick={() => handleNavigation('/tests')} className="nav-item">
              <FaChartBar className="me-2" /> Tests
            </Nav.Link>
            <Nav.Link onClick={() => handleNavigation('/reports')} className="nav-item">
              <FaFileAlt className="me-2" /> Reports
            </Nav.Link>
          </>
        );
      case 'admin':
        return (
          <>
            <Nav.Link onClick={() => handleNavigation('/dashboard')} className="nav-item">
              <FaHome className="me-2" /> Dashboard
            </Nav.Link>
            <Nav.Link onClick={() => handleNavigation('/users')} className="nav-item">
              <FaUser className="me-2" /> Users
            </Nav.Link>
            <Nav.Link onClick={() => handleNavigation('/analytics')} className="nav-item">
              <FaChartBar className="me-2" /> Analytics
            </Nav.Link>
            <Nav.Link onClick={() => handleNavigation('/settings')} className="nav-item">
              <FaCog className="me-2" /> Settings
            </Nav.Link>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <Offcanvas show={show} onHide={handleClose} placement="start" className="sidebar-offcanvas">
      <Offcanvas.Header closeButton>
        <Offcanvas.Title>
          <strong>⚕️ Menu</strong>
        </Offcanvas.Title>
      </Offcanvas.Header>
      <Offcanvas.Body className="p-0">
        <div className="sidebar-content">
          <div className="user-info p-3 border-bottom">
            <p className="mb-1"><strong>{user?.full_name || user?.email}</strong></p>
            <small className="text-muted text-capitalize">{user?.role}</small>
          </div>
          <Nav className="flex-column p-3">
            {renderMenuByRole()}
          </Nav>
          <div className="logout-section p-3 border-top mt-auto">
            <Nav.Link 
              onClick={handleLogout} 
              className="nav-item text-danger"
            >
              <FaSignOutAlt className="me-2" /> Logout
            </Nav.Link>
          </div>
        </div>
      </Offcanvas.Body>
    </Offcanvas>
  );
};
