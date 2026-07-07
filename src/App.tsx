import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';

// Public Pages
import { LandingPage } from './pages/LandingPage';
import { Login } from './pages/Login';
import { Registration } from './pages/Registration';
import { SchemeListingPage } from './pages/SchemeListingPage';
import { SchemeDetailsPage } from './pages/SchemeDetailsPage';

// Citizen Pages
import { CitizenDashboard } from './pages/CitizenDashboard';
import { ApplicationForm } from './pages/ApplicationForm';
import { UploadDocumentsPage } from './pages/UploadDocumentsPage';
import { ApplicationTrackingPage } from './pages/ApplicationTrackingPage';
import { InstallmentTrackingPage } from './pages/InstallmentTrackingPage';
import { ProfilePage } from './pages/ProfilePage';
import { NotificationsPage } from './pages/NotificationsPage';

// Officer Dashboards
import { VerificationOfficerDashboard } from './pages/VerificationOfficerDashboard';
import { DistrictOfficerDashboard } from './pages/DistrictOfficerDashboard';
import { AdminDashboard } from './pages/AdminDashboard';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Registration />} />
          <Route path="/schemes" element={<SchemeListingPage />} />
          <Route path="/schemes/:id" element={<SchemeDetailsPage />} />

          {/* Citizen Routes */}
          <Route path="/citizen/dashboard" element={<CitizenDashboard />} />
          <Route path="/schemes/:id/apply" element={<ApplicationForm />} />
          <Route path="/schemes/:id/upload" element={<UploadDocumentsPage />} />
          <Route path="/citizen/tracking" element={<ApplicationTrackingPage />} />
          <Route path="/citizen/installments" element={<InstallmentTrackingPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/notifications" element={<NotificationsPage />} />

          {/* Officer & Staff Routes */}
          <Route path="/verification/dashboard" element={<VerificationOfficerDashboard />} />
          <Route path="/district/dashboard" element={<DistrictOfficerDashboard />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />

          {/* Fallback Route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
