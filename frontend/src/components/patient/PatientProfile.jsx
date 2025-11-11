import React, { useState } from 'react';
import { Card, Form, Button, Alert } from 'react-bootstrap';
import { patientAPI } from '../../services/api';

const PatientProfile = ({ profile, onUpdate, editMode }) => {
  const [formData, setFormData] = useState(profile || {});
  const [editing, setEditing] = useState(editMode || false);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      await patientAPI.updateProfile(profile.patient_id, formData);
      onUpdate(formData);
      setEditing(false);
    } catch {
      setError('Could not save profile.');
    }
    setSaving(false);
  };

  if (!profile && !editing) {
    return <p className="text-muted">No patient profile found.</p>;
  }

  return (
    <Card>
      <Card.Body>
        {editing ? (
          <Form onSubmit={handleSave}>
            {error && <Alert variant="danger">{error}</Alert>}

            <Form.Group className="mb-3">
              <Form.Label>Full Name</Form.Label>
              <Form.Control name="full_name" value={formData.full_name || ''} onChange={handleChange} required />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Phone</Form.Label>
              <Form.Control name="phone" value={formData.phone || ''} onChange={handleChange} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Blood Group</Form.Label>
              <Form.Control name="blood_group" value={formData.blood_group || ''} onChange={handleChange} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Gender</Form.Label>
              <Form.Select name="gender" value={formData.gender || ''} onChange={handleChange}>
                <option>Select Gender</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </Form.Select>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Address</Form.Label>
              <Form.Control name="address" value={formData.address || ''} onChange={handleChange} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Emergency Contact</Form.Label>
              <Form.Control name="emergency_contact" value={formData.emergency_contact || ''} onChange={handleChange} />
            </Form.Group>
            <Button type="submit" variant="primary" disabled={saving}>
              {saving ? 'Saving...' : 'Save'}
            </Button>
          </Form>
        ) : (
          <>
            <h5>{profile.full_name}</h5>
            <p>
              <strong>Phone:</strong> {profile.phone}<br />
              <strong>Blood group:</strong> {profile.blood_group}<br />
              <strong>Gender:</strong> {profile.gender}<br />
              <strong>Address:</strong> {profile.address}<br />
              <strong>Emergency Contact:</strong> {profile.emergency_contact}
            </p>
            <Button variant="secondary" onClick={() => setEditing(true)}>
              Edit
            </Button>
          </>
        )}
      </Card.Body>
    </Card>
  );
};

export default PatientProfile;
