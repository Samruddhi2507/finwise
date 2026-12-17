import { Navigate, Route, Routes } from 'react-router-dom'
import { DesignSystemPage } from '../pages/DesignSystemPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<DesignSystemPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
