import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import PatientDashboard from '../components/patient/PatientDashboard';
import DoctorDashboard from '../components/doctor/DoctorDashboard';
import AdminDashboard from '../components/admin/AdminDashboard';
import LabDashboard from '../components/lab/LabDashboard';

const Dashboard = () => {
  const { user } = useAuth();

  if (!user) return <div>Loading...</div>;

  switch (user.role) {
    case 'patient':
      return <PatientDashboard />;
    case 'doctor':
      return <DoctorDashboard />;
    case 'lab_assistant':
      return <LabDashboard />;
    case 'admin':
      return <AdminDashboard />;
    default:
      return <div className="p-4">No dashboard found for your role.</div>;
  }
};

export default Dashboard;
