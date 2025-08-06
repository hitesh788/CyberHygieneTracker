import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Layout
import DashboardLayout from './components/layout/DashboardLayout';

// Auth Pages
import LoginPage from './components/auth/LoginPage';
import RegisterPage from './components/auth/RegisterPage';

// Dashboard Components
import Dashboard from './components/dashboard/Dashboard';
import EmployeeManagement from './components/employees/EmployeeManagement';
import Training from './components/training/Training';
import AuditLogs from './components/audit/AuditLogs';
import IncidentReporting from './components/incidents/IncidentReporting';
import IncidentManagement from './components/incidents/IncidentManagement';
import ComplianceChecklist from './components/compliance/ComplianceChecklist';

// Auth Guard Component
function RequireAuth({ children }) {
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route
        path="/dashboard"
        element={
          <RequireAuth>
            <DashboardLayout><Dashboard /></DashboardLayout>
          </RequireAuth>
        }
      />
      <Route
        path="/dashboard/employees"
        element={
          <RequireAuth>
            <DashboardLayout><EmployeeManagement /></DashboardLayout>
          </RequireAuth>
        }
      />
      <Route
        path="/dashboard/training"
        element={
          <RequireAuth>
            <DashboardLayout><Training /></DashboardLayout>
          </RequireAuth>
        }
      />
      <Route
        path="/dashboard/audit"
        element={
          <RequireAuth>
            <DashboardLayout><AuditLogs /></DashboardLayout>
          </RequireAuth>
        }
      />
      <Route
        path="/dashboard/incidents"
        element={
          <RequireAuth>
            <DashboardLayout><IncidentManagement /></DashboardLayout>
          </RequireAuth>
        }
      />
      <Route
        path="/dashboard/report-incident"
        element={
          <RequireAuth>
            <DashboardLayout><IncidentReporting /></DashboardLayout>
          </RequireAuth>
        }
      />
      <Route
        path="/dashboard/compliance"
        element={
          <RequireAuth>
            <DashboardLayout><ComplianceChecklist /></DashboardLayout>
          </RequireAuth>
        }
      />
      <Route path="/" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;