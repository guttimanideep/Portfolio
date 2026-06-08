import { Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import SpaceCanvas from './components/UI/SpaceCanvas'
import CustomCursor from './components/UI/CustomCursor'
import Navbar from './components/Navbar/Navbar'
import Home from './pages/Home'
import AdminPage from './pages/AdminPage'
import AdminLogin from './pages/AdminLogin'
import ProtectedRoute from './components/Admin/ProtectedRoute'

export default function App() {
  return (
    <>
      <CustomCursor />
      <SpaceCanvas />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: 'rgba(8,16,28,0.95)',
            color: '#c8d0dc',
            border: '1px solid rgba(79,195,247,0.25)',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '0.78rem',
          },
        }}
      />
      <Routes>
        <Route path="/" element={<><Navbar /><Home /></>} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={
          <ProtectedRoute>
            <AdminPage />
          </ProtectedRoute>
        } />
      </Routes>
    </>
  )
}
