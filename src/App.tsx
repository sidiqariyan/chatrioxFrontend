import "./global.css";

import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";

// Dashboard Components
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import PaymentSuccess from './components/PaymentSuccess';
import EmailSender from './components/EmailSender';
import GmailSender from './components/GmailSender';
import WhatsAppSender from './components/WhatsAppSender';
import MailScraper from './components/MailScraper';
import EmailValidation from './components/EmailValidation';
import Accounts from './components/Accounts';
import Settings from './components/Settings';
import Login from './components/Login';
import Register from './components/Register';
import EmailVerification from './components/EmailVerification';
import Plans from './components/Plans';
import CheckoutPage from './components/CheckoutPage';
import EmailTrackingDashboard from './components/EmailTrackingDashboard';
import AdminDashboard from './components/AdminDashboard';

// Email Template Builder Components
import { TemplateManager } from '/src/components/TemplateBuilder';
import { EmailBuilder } from './components/EmailBuilder';
import { EmailPreview } from './components/EmailPreview';

// Homepage Components (import from your client/homepages folder)
import Index from './homepages/pages/Index';
import NotFound from './homepages/pages/NotFound';
import Pricing from './homepages/pages/Pricing';
import Features from './homepages/pages/Features';
import Solutions from './homepages/pages/Solutions';
import CaseStudies from './homepages/pages/CaseStudies';
import Demo from './homepages/pages/Demo';
import Security from './homepages/pages/Security';
import Help from './homepages/pages/Help';
import Privacy from './homepages/pages/Privacy';
import Terms from './homepages/pages/Terms';
import Blog from './homepages/pages/Blog';
import About from './homepages/pages/About';
import ROI from './homepages/pages/ROI';
import Customers from './homepages/pages/Customers';
import FAQ from './homepages/pages/FAQ';
import API from './homepages/pages/API';
import Integrations from './homepages/pages/Integrations';

const queryClient = new QueryClient();

// Define dashboard routes that should show sidebar
const DASHBOARD_ROUTES = [
  '/dashboard',
  '/email-sender',
  '/gmail-sender',
  '/payment/success',
  '/whatsapp-sender',
  '/mail-scraper',
  '/email-validation',
  '/email-tracking',
  '/accounts',
  '/settings',
  '/plans',
  '/checkout',
  '/admin',
  '/templates',
  '/template-builder'
];

// Layout wrapper that conditionally shows sidebar based on route
const LayoutWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  // Check if current path is a dashboard route
  const isDashboardRoute = DASHBOARD_ROUTES.some(route => 
    location.pathname.startsWith(route)
  );

  // If it's a dashboard route, show sidebar layout
  if (isDashboardRoute) {
    return (
      <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header onMenuClick={() => setSidebarOpen(true)} />
          
          <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 dark:bg-gray-900 p-6">
            {children}
          </main>
        </div>
      </div>
    );
  }

  // For non-dashboard routes (homepage, etc.), render without sidebar
  return <>{children}</>;
};

// Main routes component
const AppRoutes: React.FC = () => {
  const { user } = useAuth();
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

  return (
    <Routes>
      {/* Public Homepage Routes - accessible by everyone */}
      <Route path="/" element={<Index />} />
      <Route path="/pricing" element={<Pricing />} />
      <Route path="/features" element={<Features />} />
      <Route path="/product" element={<Features />} />
      <Route path="/solutions" element={<Solutions />} />
      <Route path="/use-cases" element={<Solutions />} />
      <Route path="/case-studies" element={<CaseStudies />} />
      <Route path="/demo" element={<Demo />} />
      <Route path="/security" element={<Security />} />
      <Route path="/help" element={<Help />} />
      <Route path="/docs" element={<Help />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/terms" element={<Terms />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/resources" element={<Blog />} />
      <Route path="/about" element={<About />} />
      <Route path="/roi" element={<ROI />} />
      <Route path="/customers" element={<Customers />} />
      <Route path="/faq" element={<FAQ />} />
      <Route path="/api" element={<API />} />
      <Route path="/integrations" element={<Integrations />} />

      {/* Auth Routes */}
      <Route 
        path="/login" 
        element={
          user ? <Navigate to="/dashboard" replace /> : 
          <Login onToggleMode={() => setAuthMode('register')} />
        } 
      />
      <Route 
        path="/signup" 
        element={
          user ? <Navigate to="/dashboard" replace /> : 
          <Register onSwitchToLogin={() => setAuthMode('login')} />
        } 
      />
      <Route path="/verify-email" element={<EmailVerification />} />

      {/* Protected Dashboard Routes - only for authenticated users */}
      <Route 
        path="/dashboard" 
        element={user ? <Dashboard /> : <Navigate to="/login" replace />} 
      />
      <Route 
        path="/email-sender" 
        element={user ? <EmailSender /> : <Navigate to="/login" replace />} 
      />
      <Route 
        path="/gmail-sender" 
        element={user ? <GmailSender /> : <Navigate to="/login" replace />} 
      />
      <Route 
        path="/payment/success" 
        element={user ? <PaymentSuccess /> : <Navigate to="/login" replace />} 
      />
      <Route 
        path="/whatsapp-sender" 
        element={user ? <WhatsAppSender /> : <Navigate to="/login" replace />} 
      />
      <Route 
        path="/mail-scraper" 
        element={user ? <MailScraper /> : <Navigate to="/login" replace />} 
      />
      <Route 
        path="/email-validation" 
        element={user ? <EmailValidation /> : <Navigate to="/login" replace />} 
      />
      <Route 
        path="/email-tracking" 
        element={user ? <EmailTrackingDashboard /> : <Navigate to="/login" replace />} 
      />
      <Route 
        path="/accounts" 
        element={user ? <Accounts /> : <Navigate to="/login" replace />} 
      />
      <Route 
        path="/settings" 
        element={user ? <Settings /> : <Navigate to="/login" replace />} 
      />
      <Route 
        path="/plans" 
        element={user ? <Plans /> : <Navigate to="/login" replace />} 
      />
      <Route 
        path="/checkout" 
        element={user ? <CheckoutPage /> : <Navigate to="/login" replace />} 
      />
      <Route 
        path="/admin" 
        element={user ? <AdminDashboard /> : <Navigate to="/login" replace />} 
      />

      {/* Email Template Builder Routes */}
      <Route 
        path="/templates" 
        element={user ? <TemplateManager /> : <Navigate to="/login" replace />} 
      />

      {/* Catch-all route */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

const AppContent: React.FC = () => {
  const { isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <Router>
      <LayoutWrapper>
        <AppRoutes />
      </LayoutWrapper>
    </Router>
  );
};

const App: React.FC = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <AuthProvider>
          <AppContent />
        </AuthProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;