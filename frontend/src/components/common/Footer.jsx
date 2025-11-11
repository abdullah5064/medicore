import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { useTheme } from '../../contexts/ThemeContext';
import './Footer.css';

export const Footer = () => {
  const { isDarkMode } = useTheme();
  const currentYear = new Date().getFullYear();

  return (
    <footer className={`footer ${isDarkMode ? 'dark-mode' : ''}`}>
      <Container>
        <Row className="py-5">
          <Col md={3} className="mb-4 mb-md-0">
            <h5 className="mb-3">⚕️ Medicore</h5>
            <p className="text-muted">
              Where Every Record Meets Precision
            </p>
            <p className="small text-muted">
              Digital health records management system
            </p>
          </Col>
          <Col md={3} className="mb-4 mb-md-0">
            <h6 className="mb-3">Product</h6>
            <ul className="list-unstyled">
              <li><a href="#features">Features</a></li>
              <li><a href="#pricing">Pricing</a></li>
              <li><a href="#security">Security</a></li>
              <li><a href="#status">System Status</a></li>
            </ul>
          </Col>
          <Col md={3} className="mb-4 mb-md-0">
            <h6 className="mb-3">Company</h6>
            <ul className="list-unstyled">
              <li><a href="#about">About Us</a></li>
              <li><a href="#blog">Blog</a></li>
              <li><a href="#careers">Careers</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </Col>
          <Col md={3}>
            <h6 className="mb-3">Legal</h6>
            <ul className="list-unstyled">
              <li><a href="#privacy">Privacy Policy</a></li>
              <li><a href="#terms">Terms of Service</a></li>
              <li><a href="#hipaa">HIPAA Compliance</a></li>
              <li><a href="#cookies">Cookie Policy</a></li>
            </ul>
          </Col>
        </Row>
        <Row className="border-top pt-4">
          <Col md={6} className="mb-3 mb-md-0">
            <p className="text-muted mb-0">
              © {currentYear} Medicore. All rights reserved.
            </p>
          </Col>
          <Col md={6} className="text-md-end">
            <div className="social-links">
              <a href="#twitter" className="text-muted me-3">Twitter</a>
              <a href="#facebook" className="text-muted me-3">Facebook</a>
              <a href="#linkedin" className="text-muted me-3">LinkedIn</a>
              <a href="#github" className="text-muted">GitHub</a>
            </div>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};
