import { BrowserRouter, Routes, Route, Navigate } from 'react-router'
import { AuthProvider } from './hooks/useAuth'
import AppLayout from './components/layout/AppLayout'
import AuthLayout from './components/layout/AuthLayout'
import ProtectedRoute from './components/layout/ProtectedRoute'
import LandingPage from './pages/LandingPage'
import LoginForm from './components/auth/LoginForm'
import RegisterForm from './components/auth/RegisterForm'
import ResetPasswordForm from './components/auth/ResetPasswordForm'
import DashboardPage from './pages/DashboardPage'
import MyDecksPage from './pages/MyDecksPage'
import CreateDeckPage from './pages/CreateDeckPage'
import DeckDetailPage from './pages/DeckDetailPage'
import EditDeckPage from './pages/EditDeckPage'
import StudyPage from './pages/StudyPage'
import BrowsePage from './pages/BrowsePage'
import PublicDeckPreviewPage from './pages/PublicDeckPreviewPage'
import ProfilePage from './pages/ProfilePage'

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<LandingPage />} />

          {/* Auth routes */}
          <Route path="/auth" element={<AuthLayout />}>
            <Route path="login" element={<LoginForm />} />
            <Route path="register" element={<RegisterForm />} />
            <Route path="reset-password" element={<ResetPasswordForm />} />
          </Route>

          {/* Protected routes */}
          <Route
            element={
              <ProtectedRoute>
                <AppLayout />
              </ProtectedRoute>
            }
          >
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/decks" element={<MyDecksPage />} />
            <Route path="/decks/new" element={<CreateDeckPage />} />
            <Route path="/decks/:deckId" element={<DeckDetailPage />} />
            <Route path="/decks/:deckId/edit" element={<EditDeckPage />} />
            <Route path="/decks/:deckId/study" element={<StudyPage />} />
            <Route path="/browse" element={<BrowsePage />} />
            <Route path="/browse/:deckId" element={<PublicDeckPreviewPage />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Route>

          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}
