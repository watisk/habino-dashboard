import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { LanguageProvider } from './context/LanguageContext'
import ProtectedRoute from './components/auth/ProtectedRoute'
import DashboardLayout from './components/layout/DashboardLayout'
import LoginPage from './pages/LoginPage'
import ForbiddenPage from './pages/ForbiddenPage'
import AdminHomePage from './pages/admin/AdminHomePage'
import AdminEmployeePage from './pages/admin/AdminEmployeePage'
import AdminCompanyPage from './pages/admin/AdminCompanyPage'
import AdminESGPage from './pages/admin/AdminESGPage'
import EmployeeDashboardPage from './pages/employee/EmployeeDashboardPage'

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <LanguageProvider>
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/403" element={<ForbiddenPage />} />

            <Route
              path="/dashboard"
              element={
                <ProtectedRoute roles={['habino_admin', 'employee', 'hr']}>
                  <DashboardLayout />
                </ProtectedRoute>
              }
            >
              {/* Habino Admin only */}
              <Route
                path="home"
                element={
                  <ProtectedRoute roles={['habino_admin']}>
                    <AdminHomePage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="employee"
                element={
                  <ProtectedRoute roles={['habino_admin']}>
                    <AdminEmployeePage />
                  </ProtectedRoute>
                }
              />

              {/* Admin + HR — same page, role-filtered data */}
              <Route
                path="company"
                element={
                  <ProtectedRoute roles={['habino_admin', 'hr']}>
                    <AdminCompanyPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="esg"
                element={
                  <ProtectedRoute roles={['habino_admin', 'hr']}>
                    <AdminESGPage />
                  </ProtectedRoute>
                }
              />

              {/* Employee only */}
              <Route
                path="my"
                element={
                  <ProtectedRoute roles={['employee']}>
                    <EmployeeDashboardPage />
                  </ProtectedRoute>
                }
              />

              {/* Default redirects */}
              <Route path="" element={<Navigate to="/login" replace />} />
            </Route>

            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </LanguageProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
