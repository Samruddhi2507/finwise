import { Navigate, Route, Routes } from 'react-router-dom'
import { DashboardRouter } from '../pages/dashboard/DashboardOverview'
import { DesignSystemPage } from '../pages/DesignSystemPage'
import { LandingPage } from '../pages/LandingPage'
import { LoginPage } from '../pages/LoginPage'
import { RegisterPage } from '../pages/RegisterPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/design-system" element={<DesignSystemPage />} />
      <Route path="/dashboard" element={<Navigate to="/dashboard/personal" replace />} />
      <Route path="/dashboard/*" element={<DashboardRouter />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
