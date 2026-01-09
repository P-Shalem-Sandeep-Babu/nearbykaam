import React, { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { Toaster } from '@/components/ui/sonner';
import { AuthPage } from './pages/AuthPage';
import { RoleSelectionPage } from './pages/RoleSelectionPage';
import { SeekerDashboard } from './pages/SeekerDashboard';
import { EmployerDashboard } from './pages/EmployerDashboard';

type AppStep = 'auth' | 'role' | 'dashboard';

const AppContent: React.FC = () => {
  const { user, isAuthenticated } = useAuth();
  const [step, setStep] = useState<AppStep>('auth');

  // Determine current step based on auth state
  React.useEffect(() => {
    if (!isAuthenticated) {
      setStep('auth');
    }
  }, [isAuthenticated]);

  if (step === 'auth' || !isAuthenticated) {
    return <AuthPage onComplete={() => setStep('role')} />;
  }

  if (step === 'role') {
    return <RoleSelectionPage onComplete={() => setStep('dashboard')} />;
  }

  // Dashboard based on role
  if (user?.role === 'employer') {
    return <EmployerDashboard />;
  }

  return <SeekerDashboard />;
};

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <AuthProvider>
        <AppContent />
        <Toaster position="top-center" richColors />
      </AuthProvider>
    </LanguageProvider>
  );
};

export default App;
