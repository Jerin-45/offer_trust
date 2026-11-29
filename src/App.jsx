import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { DatabaseProvider } from './context/DatabaseContext';
import { NotificationProvider } from './context/NotificationContext';
import { ThemeProvider } from './context/ThemeContext';

// Pages
import { LandingPage } from './pages/LandingPage';
import { AboutPage } from './pages/AboutPage';
import { HowItWorksPage } from './pages/HowItWorksPage';
import { ServicesPage } from './pages/ServicesPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { CandidateDashboard } from './pages/CandidateDashboard';
import { HRDashboard } from './pages/HRDashboard';
import { AdminDashboard } from './pages/AdminDashboard';
import { UploadOfferPage } from './pages/UploadOfferPage';
import { VerifyOfferPage } from './pages/VerifyOfferPage';
import { CompanyVerificationPage } from './pages/CompanyVerificationPage';
import { FraudReportingPage } from './pages/FraudReportingPage';
import { MyReportsPage } from './pages/MyReportsPage';
import { AdminReportsPage } from './pages/AdminReportsPage';
import { BlacklistPage } from './pages/BlacklistPage';
import { VerificationHistoryPage } from './pages/VerificationHistoryPage';
import { UserProfilePage } from './pages/UserProfilePage';
import { PrivacySettingsPage } from './pages/PrivacySettingsPage';
import { SystemArchitecturePage } from './pages/SystemArchitecturePage';
import { SmoothScroll } from './components/common/SmoothScroll';
import { OfferTrustAIChatbot } from './components/chatbot/OfferTrustAIChatbot';
import { FloatingThemeToggle } from './components/common/FloatingThemeToggle';

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <DatabaseProvider>
          <NotificationProvider>
            <SmoothScroll>
              <BrowserRouter basename={import.meta.env.BASE_URL}>
                <Routes>
              {/* 1. Landing Page */}
              <Route path="/" element={<LandingPage />} />

              {/* 2. About OfferTrust */}
              <Route path="/about" element={<AboutPage />} />

              {/* 3. How It Works */}
              <Route path="/how-it-works" element={<HowItWorksPage />} />

              {/* 3b. Services Page */}
              <Route path="/services" element={<ServicesPage />} />

              {/* 4. Login Page */}
              <Route path="/login" element={<LoginPage />} />

              {/* 5. Registration Page */}
              <Route path="/register" element={<RegisterPage />} />

              {/* 6. Candidate Dashboard */}
              <Route path="/candidate-dashboard" element={<CandidateDashboard />} />

              {/* 7. HR / Company Dashboard */}
              <Route path="/hr-dashboard" element={<HRDashboard />} />

              {/* 8. Admin Dashboard */}
              <Route path="/admin-dashboard" element={<AdminDashboard />} />

              {/* 9. Upload Offer Letter */}
              <Route path="/upload-offer" element={<UploadOfferPage />} />

              {/* 10. Verify Offer Letter */}
              <Route path="/verify-offer" element={<VerifyOfferPage />} />

              {/* 11. Company Verification */}
              <Route path="/company-verification" element={<CompanyVerificationPage />} />

              {/* 12. Fraud Reporting */}
              <Route path="/fraud-reporting" element={<FraudReportingPage />} />
              <Route path="/report-fraud" element={<FraudReportingPage />} />
              <Route path="/report-problem" element={<FraudReportingPage />} />

              {/* 12b. Candidate My Reports */}
              <Route path="/my-reports" element={<MyReportsPage />} />

              {/* 12c. Admin Reports Management */}
              <Route path="/admin-reports" element={<AdminReportsPage />} />

              {/* 13. Blacklist Directory */}
              <Route path="/blacklist-directory" element={<BlacklistPage />} />

              {/* 14. Verification History */}
              <Route path="/verification-history" element={<VerificationHistoryPage />} />

              {/* 15. User Profile */}
              <Route path="/user-profile" element={<UserProfilePage />} />

              {/* 16. Privacy and Security Settings */}
              <Route path="/privacy-settings" element={<PrivacySettingsPage />} />

              {/* 17. 20 System Design Concepts Architecture & Health Bureau */}
              <Route path="/system-architecture" element={<SystemArchitecturePage />} />

              {/* Fallback to Home */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>

            {/* Global Floating Day/Night Theme Switcher */}
            <FloatingThemeToggle />

            {/* Global AI Chatbot Assistant for Website Questions */}
            <OfferTrustAIChatbot />
          </BrowserRouter>
        </SmoothScroll>
      </NotificationProvider>
    </DatabaseProvider>
  </AuthProvider>
</ThemeProvider>
  );
}
