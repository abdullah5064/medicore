import React, { useState } from 'react';
import { Container, Row, Col, Card, Table, Button, Badge, Form, Modal } from 'react-bootstrap';
import { FaFlask, FaFile, FaPlus, FaCheck } from 'react-icons/fa';

const LabDashboard = () => {
  const [tests, setTests] = useState([
    { 
      id: 1, 
      patientId: 'MED-20241108-ABC1', 
      testType: 'Blood Test', 
      status: 'pending',
      dateRequested: '2024-11-08'
    },
    { 
      id: 2, 
      patientId: 'MED-20241107-DEF2', 
      testType: 'X-Ray', 
      status: 'completed',
      dateRequested: '2024-11-07'
    },
  ]);

  const [showUploadModal, setShowUploadModal] = useState(false);
  const [formData, setFormData] = useState({
    testId: '',
    file: null,
    notes: ''
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: files ? files[0] : value
    }));
  };

  const handleUpload = () => {
    // Handle file upload
    console.log('Uploading:', formData);
    setShowUploadModal(false);
    setFormData({ testId: '', file: null, notes: '' });
  };

  const getStatusBadge = (status) => {
    return (
      <Badge bg={status === 'completed' ? 'success' : 'warning'}>
        {status}
      </Badge>
    );
  };

  return (
    <Container className="py-4">
      <Row className="mb-4">
        <Col>
          <h1>Lab Assistant Dashboard</h1>
          <p className="text-muted">Test Management & Report Upload</p>
        </Col>
        <Col className="text-end">
          <Button 
            variant="primary" 
            onClick={() => setShowUploadModal(true)}
          >
            <FaPlus /> Upload Report
          </Button>
        </Col>
      </Row>

      {/* Stats */}
      <Row className="mb-4">
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <FaFlask size={40} className="text-primary mb-3" />
              <h6 className="text-muted">Total Tests</h6>
              <h2>{tests.length}</h2>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <h6 className="text-muted">Pending</h6>
              <h2>{tests.filter(t => t.status === 'pending').length}</h2>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <h6 className="text-muted">Completed</h6>
              <h2>{tests.filter(t => t.status === 'completed').length}</h2>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <FaFile size={40} className="text-info mb-3" />
              <h6 className="text-muted">Reports</h6>
              <h2>{tests.filter(t => t.status === 'completed').length}</h2>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Tests Table */}
      <Card>
        <Card.Header>
          <h5 className="mb-0">Pending & Completed Tests</h5>
        </Card.Header>
        <Card.Body>
          <Table striped bordered hover responsive>
            <thead>
              <tr>
                <th>Patient ID</th>
                <th>Test Type</th>
                <th>Date Requested</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {tests.map(test => (
                <tr key={test.id}>
                  <td>{test.patientId}</td>
                  <td>{test.testType}</td>
                  <td>{test.dateRequested}</td>
                  <td>{getStatusBadge(test.status)}</td>
                  <td>
                    {test.status === 'pending' ? (
                      <Button 
                        size="sm" 
                        variant="success"
                        onClick={() => setShowUploadModal(true)}
                      >
                        <FaCheck /> Mark Complete
                      </Button>
                    ) : (
                      <Button size="sm" variant="info">View Report</Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>

      {/* Upload Modal */}
      <Modal show={showUploadModal} onHide={() => setShowUploadModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Upload Test Report</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Select Test</Form.Label>
              <Form.Select 
                name="testId"
                value={formData.testId}
                onChange={handleChange}
              >
                <option>Choose a test...</option>
                {tests.filter(t => t.status === 'pending').map(t => (
                  <option key={t.id} value={t.id}>
                    {t.testType} - {t.patientId}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Upload File</Form.Label>
              <Form.Control 
                type="file"
                name="file"
                onChange={handleChange}
                accept=".pdf,.jpg,.jpeg,.png"
              />
              <Form.Text className="text-muted">
                Supported: PDF, JPG, PNG
              </Form.Text>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Notes</Form.Label>
              <Form.Control 
                as="textarea"
                rows={3}
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="Any additional notes..."
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowUploadModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleUpload}>
            Upload Report
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default LabDashboard;
