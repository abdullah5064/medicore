import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Button, Badge, Alert } from 'react-bootstrap';
import { appointmentAPI } from '../../services/api';
import { useAuth } from '../../contexts/AuthContext';
import { FaCheckCircle, FaTimesCircle, FaEye } from 'react-icons/fa';

const DoctorDashboard = () => {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchAppointments();
    // eslint-disable-next-line
  }, []);

  const fetchAppointments = async () => {
    try {
      const response = await appointmentAPI.getDoctorAppointments(user.id);
      setAppointments(response.data || []);
    } catch (err) {
      setError('Failed to load appointments');
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (appointmentId) => {
    try {
      await appointmentAPI.updateAppointment(appointmentId, {
        status: 'confirmed',
        notes: 'Approved by doctor'
      });
      fetchAppointments();
    } catch (err) {
      setError('Failed to approve appointment');
    }
  };

  const handleReject = async (appointmentId) => {
    try {
      await appointmentAPI.updateAppointment(appointmentId, {
        status: 'rejected',
        notes: 'Rejected by doctor'
      });
      fetchAppointments();
    } catch (err) {
      setError('Failed to reject appointment');
    }
  };

  const getStatusBadge = (status) => {
    const variants = {
      pending: 'warning',
      confirmed: 'success',
      rejected: 'danger',
      completed: 'info',
      cancelled: 'secondary'
    };
    return <Badge bg={variants[status] || 'secondary'}>{status}</Badge>;
  };

  return (
    <Container className="py-4">
      <Row className="mb-4">
        <Col>
          <h1>Doctor Dashboard</h1>
          <p className="text-muted">Welcome, Dr. {user?.email}</p>
        </Col>
      </Row>

      {error && <Alert variant="danger">{error}</Alert>}

      <Row className="mb-4">
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <h6 className="text-muted">Total Appointments</h6>
              <h3>{appointments.length}</h3>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <h6 className="text-muted">Pending</h6>
              <h3>{appointments.filter(a => a.status === 'pending').length}</h3>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <h6 className="text-muted">Confirmed</h6>
              <h3>{appointments.filter(a => a.status === 'confirmed').length}</h3>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <h6 className="text-muted">Completed</h6>
              <h3>{appointments.filter(a => a.status === 'completed').length}</h3>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Card>
        <Card.Header>
          <h5 className="mb-0">Appointment Requests</h5>
        </Card.Header>
        <Card.Body>
          {loading ? (
            <p>Loading...</p>
          ) : appointments.length === 0 ? (
            <p className="text-muted">No appointments yet</p>
          ) : (
            <Table striped bordered hover responsive>
              <thead>
                <tr>
                  <th>Patient ID</th>
                  <th>Date & Time</th>
                  <th>Reason</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map(apt => (
                  <tr key={apt.id}>
                    <td>{apt.patient_id}</td>
                    <td>{new Date(apt.appointment_date).toLocaleString()}</td>
                    <td>{apt.reason || 'N/A'}</td>
                    <td>{getStatusBadge(apt.status)}</td>
                    <td>
                      {apt.status === 'pending' && (
                        <>
                          <Button 
                            size="sm" 
                            variant="success"
                            onClick={() => handleApprove(apt.id)}
                            className="me-2"
                          >
                            <FaCheckCircle /> Approve
                          </Button>
                          <Button 
                            size="sm" 
                            variant="danger"
                            onClick={() => handleReject(apt.id)}
                          >
                            <FaTimesCircle /> Reject
                          </Button>
                        </>
                      )}
                      <Button size="sm" variant="info">
                        <FaEye /> View
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </Card.Body>
      </Card>
    </Container>
  );
};

export default DoctorDashboard;
