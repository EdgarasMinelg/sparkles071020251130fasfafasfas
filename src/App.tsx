import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './contexts/AuthContext';
import { SignIn } from './pages/auth/SignIn';
import { ProtectedRoute } from './components/ProtectedRoute';
import { RoleBasedRedirect } from './components/RoleBasedRedirect';
import { ManagerShell } from './components/layout/ManagerShell';
import { OperativeShell } from './components/layout/OperativeShell';
import { Dashboard } from './pages/manager/Dashboard';
import { Jobs } from './pages/manager/Jobs';
import { JobDetail } from './pages/manager/JobDetail';
import { Customers } from './pages/manager/Customers';
import { Sites } from './pages/manager/Sites';
import { Pricing } from './pages/manager/Pricing';
import { Settings } from './pages/manager/Settings';
import { MyJobs } from './pages/operative/MyJobs';
import { OperativeJobDetail } from './pages/operative/OperativeJobDetail';
import { OperativeDashboard } from './pages/operative/OperativeDashboard';
import { ConnectionCheck } from './pages/ConnectionCheck';

const SignInRoute: React.FC = () => {
  const { user } = useAuth();
  if (user) return <RoleBasedRedirect />;
  return <SignIn />;
};

const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/sign-in" element={<SignInRoute />} />

      <Route path="/connection-check" element={<ConnectionCheck />} />

      <Route
        path="/manager"
        element={
          <ProtectedRoute allowedRoles={['admin', 'manager']}>
            <ManagerShell />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="jobs" element={<Jobs />} />
        <Route path="jobs/:id" element={<JobDetail />} />
        <Route path="customers" element={<Customers />} />
        <Route path="sites" element={<Sites />} />
        <Route path="pricing" element={<Pricing />} />
        <Route path="settings" element={<Settings />} />
      </Route>

      <Route
        path="/operative"
        element={
          <ProtectedRoute allowedRoles={['operative']}>
            <OperativeShell />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="jobs" replace />} />
        <Route path="dashboard" element={<OperativeDashboard />} />
        <Route path="jobs" element={<MyJobs />} />
        <Route path="jobs/:id" element={<OperativeJobDetail />} />
      </Route>

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <RoleBasedRedirect />
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
