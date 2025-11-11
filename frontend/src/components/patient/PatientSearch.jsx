import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, Badge, Tabs, Tab } from 'react-bootstrap';
import { FaSearch, FaShieldAlt } from 'react-icons/fa';
import ReCAPTCHA from 'react-google-recaptcha';
import api from '../../services/api';
import { useAuth } from '../../contexts/AuthContext';

const PatientSearch = () => {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [captchaToken, setCaptchaToken] = useState('');
  const [searchResult, setSearchResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    setError('');
    setSearchResult(null);

    if (!captchaToken) {
      setError('Please complete the CAPTCHA verification');
      return;
    }

    setLoading(true);
    try {
      const response = await api.get('/api/search/patient', {
        params: { search_query: searchQuery, captcha_token: captchaToken }
      });
      setSearchResult(response.data.patient);
    } catch (err) {
      setError(err.response?.data?.detail || 'Search failed');
    } finally {
      setLoading(false);
    }
  };

  const PatientBadge = ({ patientType }) => {
    const isNew = patientType === 'new';
    return (
      <Badge bg={isNew ? 'primary' : 'success'}>
        {isNew ? '🆕 New Patient' : '👤 Regular Patient'}
      </Badge>
    );
  };

  return (
    <Container className="py-4">
      <Row className="mb-4">
        <Col>
          <h2><FaSearch /> Smart Patient Search</h2>
          <p className="text-muted">
            {user?.role === 'patient' 
              ? 'View your medical records' 
              : 'Search patients by ID, Email, or National ID'}
          </p>
        </Col>
      </Row>

      <Card className="mb-4">
        <Card.Body>
          <Form onSubmit={handleSearch}>
            <Row>
              <Col md={8}>
                <Form.Group className="mb-3">
                  <Form.Label>
                    <FaShieldAlt className="me-2" />
                    Enter Patient ID, Email, or National ID
                  </Form.Label>
                  <Form.Control
                    type="text"
                    placeholder={user?.role === 'patient' ? 'Your Patient ID' : 'MC-2025-001245 or email'}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group className="mb-3">
                  <Form.Label>Human Verification</Form.Label>
                  <ReCAPTCHA
                    sitekey="6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI"
                    onChange={setCaptchaToken}
                  />
                </Form.Group>
              </Col>
            </Row>
            {error && <Alert variant="danger">{error}</Alert>}
            <Button type="submit" variant="primary" disabled={loading}>
              {loading ? 'Searching...' : 'Search Patient'}
            </Button>
          </Form>
        </Card.Body>
      </Card>

      {searchResult && (
        <Card>
          <Card.Header className="d-flex justify-content-between align-items-center">
            <h5 className="mb-0">Patient Profile</h5>
            <PatientBadge patientType={searchResult.patient_type} />
          </Card.Header>
          <Card.Body>
            <Tabs defaultActiveKey="personal" className="mb-3">
              <Tab eventKey="personal" title="Personal Info">
                <Row>
                  <Col md={6}>
                    <p><strong>Patient ID:</strong> {searchResult.patient_id}</p>
                    <p><strong>Full Name:</strong> {searchResult.full_name}</p>
                    <p><strong>Age:</strong> {searchResult.age} years</p>
                    <p><strong>Gender:</strong> {searchResult.gender}</p>
                  </Col>
                  <Col md={6}>
                    <p><strong>Blood Group:</strong> <Badge bg="danger">{searchResult.blood_group}</Badge></p>
                    <p><strong>Phone:</strong> {searchResult.phone}</p>
                    <p><strong>Email:</strong> {searchResult.email}</p>
                    <p><strong>Emergency Contact:</strong> {searchResult.emergency_contact}</p>
                  </Col>
                </Row>
              </Tab>

              <Tab eventKey="history" title="Medical History">
                <h6>Chronic Conditions</h6>
                {searchResult.chronic_conditions?.length > 0 ? (
                  <ul>
                    {searchResult.chronic_conditions.map((condition, idx) => (
                      <li key={idx}>{condition}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-muted">No chronic conditions recorded</p>
                )}

                <h6 className="mt-3">Allergies</h6>
                {searchResult.allergies?.length > 0 ? (
                  searchResult.allergies.map((allergy, idx) => (
                    <Badge key={idx} bg="warning" className="me-2">
                      {allergy.allergen} ({allergy.severity})
                    </Badge>
                  ))
                ) : (
                  <p className="text-muted">No known allergies</p>
                )}
              </Tab>

              <Tab eventKey="medications" title="Medications">
                {searchResult.current_medications?.length > 0 ? (
                  <ul>
                    {searchResult.current_medications.map((med, idx) => (
                      <li key={idx}>
                        <strong>{med.name}</strong> - {med.dosage}, {med.frequency}
                        <br /><small className="text-muted">Prescribed on {med.prescribed_date}</small>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-muted">No current medications</p>
                )}
              </Tab>

              <Tab eventKey="labs" title="Lab Results">
                {searchResult.lab_results?.length > 0 ? (
                  searchResult.lab_results.map((lab, idx) => (
                    <Card key={idx} className="mb-2">
                      <Card.Body>
                        <h6>{lab.test_name}</h6>
                        <p><strong>Result:</strong> {lab.result}</p>
                        <p className="text-muted small">Date: {lab.date}</p>
                      </Card.Body>
                    </Card>
                  ))
                ) : (
                  <p className="text-muted">No lab results available</p>
                )}
              </Tab>

              <Tab eventKey="visits" title="Visit Summary">
                <p><strong>Total Visits:</strong> {searchResult.total_visits}</p>
                <p><strong>Last Appointment:</strong> {searchResult.last_appointment_date || 'N/A'}</p>
                <p><strong>Registered Since:</strong> {searchResult.registered_date}</p>
              </Tab>
            </Tabs>
          </Card.Body>
        </Card>
      )}
    </Container>
  );
};

export default PatientSearch;
