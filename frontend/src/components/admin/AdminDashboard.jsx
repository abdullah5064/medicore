import React, { useState } from 'react';
import { Container, Row, Col, Card, Table, Button, Badge } from 'react-bootstrap';
import { FaUsers, FaUserMd, FaChartBar, FaCog } from 'react-icons/fa';

const AdminDashboard = () => {
  const [stats] = useState({
    totalUsers: 156,
    totalPatients: 89,
    totalDoctors: 23,
    totalAppointments: 342
  });

  const [recentUsers] = useState([
    { id: 1, email: 'patient1@example.com', role: 'patient', joinDate: '2024-11-08' },
    { id: 2, email: 'doctor1@hospital.com', role: 'doctor', joinDate: '2024-11-07' },
    { id: 3, email: 'patient2@example.com', role: 'patient', joinDate: '2024-11-06' },
  ]);

  const getRoleBadge = (role) => {
    const variants = {
      patient: 'info',
      doctor: 'success',
      lab_assistant: 'warning',
      admin: 'danger'
    };
    return <Badge bg={variants[role] || 'secondary'}>{role}</Badge>;
  };

  return (
    <Container className="py-4">
      <Row className="mb-4">
        <Col>
          <h1>Admin Dashboard</h1>
          <p className="text-muted">System Overview & Management</p>
        </Col>
      </Row>

      {/* Stats Cards */}
      <Row className="mb-4">
        <Col md={3} className="mb-3">
          <Card className="text-center h-100">
            <Card.Body>
              <FaUsers size={40} className="text-primary mb-3" />
              <h6 className="text-muted">Total Users</h6>
              <h2>{stats.totalUsers}</h2>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} className="mb-3">
          <Card className="text-center h-100">
            <Card.Body>
              <FaUserMd size={40} className="text-success mb-3" />
              <h6 className="text-muted">Total Doctors</h6>
              <h2>{stats.totalDoctors}</h2>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} className="mb-3">
          <Card className="text-center h-100">
            <Card.Body>
              <FaChartBar size={40} className="text-warning mb-3" />
              <h6 className="text-muted">Total Patients</h6>
              <h2>{stats.totalPatients}</h2>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} className="mb-3">
          <Card className="text-center h-100">
            <Card.Body>
              <FaCog size={40} className="text-info mb-3" />
              <h6 className="text-muted">Appointments</h6>
              <h2>{stats.totalAppointments}</h2>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Recent Users */}
      <Card>
        <Card.Header>
          <h5 className="mb-0">Recent Users</h5>
        </Card.Header>
        <Card.Body>
          <Table striped bordered hover responsive>
            <thead>
              <tr>
                <th>Email</th>
                <th>Role</th>
                <th>Join Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {recentUsers.map(user => (
                <tr key={user.id}>
                  <td>{user.email}</td>
                  <td>{getRoleBadge(user.role)}</td>
                  <td>{user.joinDate}</td>
                  <td><Badge bg="success">Active</Badge></td>
                  <td>
                    <Button size="sm" variant="info" className="me-2">View</Button>
                    <Button size="sm" variant="warning">Edit</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default AdminDashboard;
