import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const NotFound = () => (
  <Container className="d-flex align-items-center justify-content-center" style={{ minHeight: '100vh' }}>
    <Row>
      <Col className="text-center">
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>404</h1>
        <h4>Page Not Found</h4>
        <p className="text-muted">Sorry, the page you're looking for doesn't exist.</p>
        <a href="/" className="btn btn-primary">Go Home</a>
      </Col>
    </Row>
  </Container>
);

export default NotFound;
