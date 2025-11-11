/**
 * File: Main App Component
 * Path: ./client/src/App.tsx
 */

import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { LoadingScreen } from '@/components/common/LoadingScreen';
import { LoginPage } from '@/pages/LoginPage';
import { RegisterPage } from '@/pages/RegisterPage';
import { DashboardPage } from '@/pages/DashboardPage';
import { SessionsPage } from '@/pages/SessionsPage';
import { useThemeStore } from '@/store/themeStore';
import { useAuthStore } from '@/store/authStore';
import { useUIStore } from '@/store/uiStore';
import { Sidebar } from '@/components/layout/Sidebar';

function App() {
  const [isInitializing, setIsInitializing] = useState(true);
  const loadTheme = useThemeStore((state) => state.loadTheme);
  const loadAuth = useAuthStore((state) => state.loadAuth);
  const loadUIStore = useUIStore((state) => state.loadUIState);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const authIsLoading = useAuthStore((state) => state.isLoading);

  useEffect(() => {
    const initialize = async () => {
      loadTheme();
      loadAuth();
      loadUIStore();
    };
    
    initialize();
  }, [loadTheme, loadAuth, loadUIStore]);

  // Show loading screen while initializing
  if (authIsLoading) {
    return <LoadingScreen onComplete={() => {}} duration={60000} />;
  }

  return (
    <>
      <LoadingScreen onComplete={() => setIsInitializing(false)} duration={2000} />

      {!isInitializing && (
        <BrowserRouter>
          <Routes>
            {/* Public Routes */}
            <Route
              path="/login"
              element={isAuthenticated ? <Navigate to="/" replace /> : <LoginPage />}
            />
            <Route
              path="/register"
              element={isAuthenticated ? <Navigate to="/" replace /> : <RegisterPage />}
            />

            {/* Protected Routes with Sidebar */}
            <Route
              path="/*"
              element={
                isAuthenticated ? (
                  <div className="flex h-screen overflow-hidden">
                    <Sidebar />
                    <Routes>
                      <Route path="/" element={<DashboardPage />} />
                      <Route path="/sessions" element={<SessionsPage />} />
                      <Route
                        path="/contacts"
                        element={
                          <div className="flex-1 flex items-center justify-center">
                            <p>Contacts Page</p>
                          </div>
                        }
                      />
                      <Route
                        path="/settings"
                        element={
                          <div className="flex-1 flex items-center justify-center">
                            <p>Settings Page</p>
                          </div>
                        }
                      />
                    </Routes>
                  </div>
                ) : (
                  <Navigate to="/login" replace />
                )
              }
            />
          </Routes>

          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: 'rgb(var(--bg-primary))',
                color: 'rgb(var(--text-primary))',
                border: '1px solid rgb(var(--border-color))',
              },
            }}
          />
        </BrowserRouter>
      )}
    </>
  );
}

export default App;
