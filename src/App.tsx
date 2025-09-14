import { Route, Routes, useLocation, Navigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Header } from './components/layout/Header'
import { Home } from './pages/Home'
import { Communities } from './pages/Communities'
import { CommunityDetail } from './pages/CommunityDetail'
import { Profile } from './pages/Profile'
import { QuestDetails } from './pages/QuestDetails'
import { CreateQuest } from './pages/CreateQuest'
import { NotFound } from './pages/NotFound'
import { ThemeProvider } from './theme/ThemeProvider'
import { ToastProvider } from './components/notifications/ToastProvider'
import { ErrorBoundary } from './components/errors/ErrorBoundary'
import { useAccount } from 'wagmi'
import { Breadcrumbs } from './components/navigation/Breadcrumbs'

const PageWrapper = ({ children }: { children: React.ReactNode }) => (
  <motion.main
    className="container mx-auto px-4 py-6"
    initial={{ opacity: 0, y: 8 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -8 }}
    transition={{ duration: 0.25 }}
  >
    <Breadcrumbs />
    {children}
  </motion.main>
)

const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
  const { isConnected } = useAccount()
  if (!isConnected) {
    return <Navigate to="/" replace />
  }
  return children
}

export default function App() {
  const location = useLocation()
  return (
    <ThemeProvider>
      <ToastProvider>
        <div className="min-h-screen bg-gradient-to-b from-cyan-950/40 via-emerald-950/30 to-black text-gray-100">
          <Header />
          <ErrorBoundary>
            <AnimatePresence mode="wait">
              <Routes location={location} key={location.pathname}>
                <Route
                  path="/"
                  element={
                    <PageWrapper>
                      <Home />
                    </PageWrapper>
                  }
                />
                <Route
                  path="/communities"
                  element={
                    <PageWrapper>
                      <Communities />
                    </PageWrapper>
                  }
                />
                <Route
                  path="/communities/:id"
                  element={
                    <PageWrapper>
                      <CommunityDetail />
                    </PageWrapper>
                  }
                />
                <Route
                  path="/profile"
                  element={
                    <PageWrapper>
                      <Profile />
                    </PageWrapper>
                  }
                />
                <Route
                  path="/quests/:id"
                  element={
                    <PageWrapper>
                      <QuestDetails />
                    </PageWrapper>
                  }
                />
                <Route
                  path="/create"
                  element={
                    <ProtectedRoute>
                      <PageWrapper>
                        <CreateQuest />
                      </PageWrapper>
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="*"
                  element={
                    <PageWrapper>
                      <NotFound />
                    </PageWrapper>
                  }
                />
              </Routes>
            </AnimatePresence>
          </ErrorBoundary>
        </div>
      </ToastProvider>
    </ThemeProvider>
  )
}
