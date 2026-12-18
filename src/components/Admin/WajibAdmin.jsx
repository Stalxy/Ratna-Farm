import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAdminAuth } from '../../context/AdminAuthContext'

// Pelindung semua halaman /admin/* kecuali /admin/login
export default function WajibAdmin() {
  const { admin } = useAdminAuth()
  const lokasi = useLocation()
  if (!admin) return <Navigate to="/admin/login" replace state={{ dari: lokasi.pathname }} />
  return <Outlet />
}
