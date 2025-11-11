import React, { useState } from 'react';
import { Card, Button, Form, Alert } from 'react-bootstrap';
import { appointmentAPI } from '../../services/api';
import { FaCalendarAlt } from 'react-icons/fa';

const BookAppointment = ({ patientId, onSuccess }) => {
  const [formData, setFormData] = useState({
    doctor_id: '', appointment_date: '', reason: '', notes: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); setError(''); setSuccess('');
    try {
      await appointmentAPI.bookAppointment({
        patient_id: patientId, ...formData
      });
      setSuccess('Appointment booked successfully!');
      setFormData({ doctor_id: '', appointment_date: '', reason: '', notes: '' });
      onSuccess && onSuccess();
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to book appointment');
    } finally { setLoading(false); }
  };

  return (
    <Card>
      <Card.Header className="bg-primary text-white">
        <FaCalendarAlt className="me-2" /> Book an Appointment
      </Card.Header>
      <Card.Body>
        {error && <Alert variant="danger">{error}</Alert>}
        {success && <Alert variant="success">{success}</Alert>}
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Select Doctor</Form.Label>
            <Form.Select name="doctor_id" value={formData.doctor_id} onChange={handleChange} required>
              <option value="">Choose a doctor...</option>
              <option value="doc1">Dr. John Smith</option>
              <option value="doc2">Dr. Sarah Johnson</option>
              <option value="doc3">Dr. Michael Brown</option>
            </Form.Select>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Appointment Date & Time</Form.Label>
            <Form.Control type="datetime-local" name="appointment_date" value={formData.appointment_date} onChange={handleChange} required />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Reason for Visit</Form.Label>
            <Form.Control as="textarea" rows={2} name="reason" value={formData.reason} onChange={handleChange} placeholder="Describe your symptoms or reason for visit" />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Additional Notes</Form.Label>
            <Form.Control as="textarea" rows={2} name="notes" value={formData.notes} onChange={handleChange} placeholder="Any additional information for the doctor" />
          </Form.Group>
          <Button variant="primary" type="submit" className="w-100" disabled={loading}>
            {loading ? 'Booking...' : 'Book Appointment'}
          </Button>
        </Form>
      </Card.Body>
    </Card>
  );
};

export default BookAppointment;
