import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Tabs, Tab, Table, Form, Modal } from 'react-bootstrap';
import { useAuth } from '../../contexts/AuthContext';
import { patientAPI, appointmentAPI } from '../../services/api';
import PatientProfile from './PatientProfile';
import BookAppointment from './BookAppointment';

export const PatientDashboard = () => {
  const { user, isAuthenticated } = useAuth();
  const [patientProfile, setPatientProfile] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [showProfileModal, setShowProfileModal] = useState(false);

  useEffect(() => {
    if (user && isAuthenticated) {
      fetchProfile();
      fetchAppointments();
    }
    // eslint-disable-next-line
  }, [user, isAuthenticated]);

  const fetchProfile = async () => {
    try {
      const { data } = await patientAPI.getProfile(user.id);
      setPatientProfile(data);
    } catch {
      setPatientProfile(null);
    }
  };

  const fetchAppointments = async () => {
    try {
      const { data } = await appointmentAPI.getPatientAppointments(user.id);
      setAppointments(data || []);
    } catch {
      setAppointments([]);
    }
  };

  return (
    <Container className="py-5">
      <Row className="mb-4">
        <Col>
          <h1>Patient Dashboard</h1>
          <p className="text-muted">Welcome, {user?.full_name || user?.email}</p>
        </Col>
        <Col className="text-end">
          {patientProfile ? (
            <Button variant="outline-primary" onClick={() => setShowProfileModal(true)}>
              Edit Profile
            </Button>
          ) : (
            <Button variant="primary" onClick={() => setShowProfileModal(true)}>
              Create Profile
            </Button>
          )}
        </Col>
      </Row>
      <Tabs defaultActiveKey="profile" className="mb-3">
        <Tab eventKey="profile" title="Profile">
          {patientProfile ?
            <PatientProfile profile={patientProfile} onUpdate={setPatientProfile} /> :
            <p className="text-muted p-4">No profile data found. Please create your profile.</p>
          }
        </Tab>
        <Tab eventKey="appointments" title="Appointments">
          <BookAppointment patientId={user.id} onSuccess={fetchAppointments} />
          <Card className="mt-4">
            <Card.Body>
              <h5 className="mb-3">Your Appointments</h5>
              {appointments.length > 0 ? (
                <Table responsive striped bordered>
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Doctor</th>
                      <th>Status</th>
                      <th>Reason</th>
                    </tr>
                  </thead>
                  <tbody>
                    {appointments.map(apt => (
                      <tr key={apt.id}>
                        <td>{new Date(apt.appointment_date).toLocaleString()}</td>
                        <td>{apt.doctor_id}</td>
                        <td>{apt.status}</td>
                        <td>{apt.reason}</td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              ) : (
                <span className="text-muted">No appointments found.</span>
              )}
            </Card.Body>
          </Card>
        </Tab>
      </Tabs>
      <Modal show={showProfileModal} onHide={() => setShowProfileModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>
            {patientProfile ? "Edit Patient Profile" : "Create Patient Profile"}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <PatientProfile
            profile={patientProfile}
            onUpdate={(p) => { setPatientProfile(p); setShowProfileModal(false); }}
            editMode
          />
        </Modal.Body>
      </Modal>
    </Container>
  );
};

export default PatientDashboard;
