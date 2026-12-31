import { ThemeProvider } from './context/ThemeContext';
import { WallpaperProvider } from './context/WallpaperContext';
import { Navigate, Route, Routes } from 'react-router';
import { useAuth } from '@clerk/react';
import PageLoader from './components/PageLoader'
import { useAuthStore } from './store/useAuthStore';
import { lazy, Suspense, useEffect } from 'react';
import { Toaster } from 'react-hot-toast';

const ChatPage = lazy(() => import('./pages/ChatPage'));
const AuthPage = lazy(() => import('./pages/AuthPage'));
const LandingPage = lazy(() => import('./pages/LandingPage'));

function App() {
  const {isSignedIn, isLoaded} = useAuth()

  // option 1
  // const { checkAuth, isCheckingAuth, clearAuth } = useAuthStore();

  // option 2 - better for performance
  const clearAuth = useAuthStore((state) => state.clearAuth);
  const checkAuth = useAuthStore((state) => state.checkAuth);
  const isCheckingAuth = useAuthStore((state) => state.isCheckingAuth);

   useEffect(() => {
    if (!isLoaded) return;

    if (isSignedIn) checkAuth();
    else clearAuth();
  }, [checkAuth, clearAuth, isLoaded, isSignedIn]);

  if (!isLoaded || (isSignedIn && isCheckingAuth)) return <PageLoader />;
  return (
    <ThemeProvider>
      <WallpaperProvider>
        <Routes>
          <Route
            path="/"
            element={
              isSignedIn ? (
                <Suspense fallback={<PageLoader />}>
                  <ChatPage />
                </Suspense>
              ) : (
                <Suspense fallback={<PageLoader />}>
                  <LandingPage />
                </Suspense>
              )
            }
          />
          <Route
            path="/auth"
            element={
              !isSignedIn ? (
                <Suspense fallback={<PageLoader />}>
                  <AuthPage />
                </Suspense>
              ) : (
                <Navigate to="/" />
              )
            }
          />
        </Routes>
        <Toaster />
      </WallpaperProvider>
    </ThemeProvider>
  )
}

export default App

//1:11:07