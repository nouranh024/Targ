import { useEffect } from 'react';
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAppStore } from '@/store/useAppStore';
import '@/i18n';

// Components
import { ProtectedRoute, PublicRoute } from '@/components/ProtectedRoute';

// Layouts
import { MainLayout } from '@/components/layout/MainLayout';
import { AuthLayout } from '@/components/layout/AuthLayout';

// Auth Pages
import LoginPage from '@/pages/auth/LoginPage';
import RegisterPage from '@/pages/auth/RegisterPage';
import ForgotPasswordPage from '@/pages/auth/ForgotPasswordPage';
import VerifyEmailPage from '@/pages/auth/VerifyEmailPage';

// Main Pages
import DashboardPage from '@/pages/DashboardPage';
import StandardsPage from '@/pages/StandardsPage';
import AssessmentPage from '@/pages/AssessmentPage';
import GapAnalysisPage from '@/pages/GapAnalysisPage';
import ImprovementPage from '@/pages/ImprovementPage';
import TemplatesPage from '@/pages/TemplatesPage';
import TrainingPage from '@/pages/TrainingPage';
import ConsultationsPage from '@/pages/ConsultationsPage';
import SettingsPage from '@/pages/SettingsPage';

const queryClient = new QueryClient();

function AppInitializer({ children }: { children: React.ReactNode }) {
  const { theme, language, setTheme, setLanguage } = useAppStore();

  useEffect(() => {
    setTheme(theme);
    setLanguage(language);
  }, []);

  return <>{children}</>;
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster position="top-center" richColors />
      <BrowserRouter>
        <AppInitializer>
          <Routes>
            {/* Public Auth Routes - redirect to dashboard if logged in */}
            <Route element={<PublicRoute />}>
              <Route element={<AuthLayout />}>
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/forgot-password" element={<ForgotPasswordPage />} />
                <Route path="/verify-email" element={<VerifyEmailPage />} />
              </Route>
            </Route>

            {/* Protected App Routes - redirect to login if not logged in */}
            <Route element={<ProtectedRoute />}>
              <Route element={<MainLayout />}>
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/standards" element={<StandardsPage />} />
                <Route path="/assessment" element={<AssessmentPage />} />
                <Route path="/gap-analysis" element={<GapAnalysisPage />} />
                <Route path="/improvement" element={<ImprovementPage />} />
                <Route path="/templates" element={<TemplatesPage />} />
                <Route path="/training" element={<TrainingPage />} />
                <Route path="/consultations" element={<ConsultationsPage />} />
                <Route path="/settings" element={<SettingsPage />} />
              </Route>
            </Route>

            {/* Redirects */}
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </AppInitializer>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
