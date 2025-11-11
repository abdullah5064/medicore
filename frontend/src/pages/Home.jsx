import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { FaShieldAlt, FaHeartbeat, FaUserMd, FaLock } from 'react-icons/fa';
import '../styles/home.css';

const Home = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <Container>
          <Row className="align-items-center hero-content">
            <Col md={6}>
              <div className="hero-text">
                <div className="brand-header">
                  <span className="hero-icon">⚕️</span>
                  <h1 className="hero-title">Medicore</h1>
                </div>
                <p className="hero-motto">Where Every Record Meets Precision</p>
                <p className="hero-description">
                  A comprehensive digital health record system connecting patients, doctors, 
                  lab assistants, and administrators in one secure platform.
                </p>
                <div className="hero-buttons">
                  {isAuthenticated ? (
                    <Button 
                      size="lg" 
                      variant="light"
                      onClick={() => navigate('/dashboard')}
                    >
                      Go to Dashboard
                    </Button>
                  ) : (
                    <>
                      <Button 
                        size="lg" 
                        variant="light"
                        onClick={() => navigate('/login')}
                        className="me-3"
                      >
                        Login
                      </Button>
                      <Button 
                        size="lg" 
                        variant="outline-light"
                        onClick={() => navigate('/register')}
                      >
                        Register
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </Col>
            <Col md={6} className="text-center">
              <div className="hero-illustration">
                <div className="floating-card">
                  <h3>🩺 Smart Health Records</h3>
                  <p>Access your medical history anytime, anywhere</p>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <Container>
          <div className="section-header text-center mb-5">
            <h2>Key Features</h2>
            <p className="text-muted">Comprehensive healthcare management at your fingertips</p>
          </div>
          <Row className="g-4">
            <Col md={6} lg={3}>
              <Card className="feature-card h-100 text-center">
                <Card.Body>
                  <FaShieldAlt size={50} className="text-primary mb-3" />
                  <h5>Role-Based Access</h5>
                  <p className="text-muted small">
                    Secure roles for patients, doctors, lab assistants, and admins
                  </p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6} lg={3}>
              <Card className="feature-card h-100 text-center">
                <Card.Body>
                  <FaHeartbeat size={50} className="text-danger mb-3" />
                  <h5>Patient Profiles</h5>
                  <p className="text-muted small">
                    Complete medical history and health records in one place
                  </p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6} lg={3}>
              <Card className="feature-card h-100 text-center">
                <Card.Body>
                  <FaUserMd size={50} className="text-success mb-3" />
                  <h5>Appointments</h5>
                  <p className="text-muted small">
                    Easy booking and scheduling with verified doctors
                  </p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6} lg={3}>
              <Card className="feature-card h-100 text-center">
                <Card.Body>
                  <FaLock size={50} className="text-warning mb-3" />
                  <h5>Data Privacy</h5>
                  <p className="text-muted small">
                    End-to-end encryption and HIPAA compliance
                  </p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <Container className="text-center">
          <h2 className="mb-3">Ready to get started?</h2>
          <p className="lead mb-4">
            Join thousands of healthcare providers and patients using Medicore
          </p>
          {!isAuthenticated && (
            <Button 
              size="lg" 
              variant="light"
              onClick={() => navigate('/register')}
            >
              Sign Up Now
            </Button>
          )}
        </Container>
      </section>
    </div>
  );
};

export default Home;
