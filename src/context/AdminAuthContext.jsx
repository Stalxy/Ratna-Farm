import { createContext, useContext } from 'react'
import useLocalStorage from '../hooks/useLocalStorage'
import { loginAdmin } from '../services/adminAuthService'

// Sesi login admin. Disimpan di localStorage sementara; nanti diganti token dari backend.
const AdminAuthContext = createContext(null)

export function AdminAuthProvider({ children }) {
  const [admin, setAdmin] = useLocalStorage('ratna-farm-sesi-admin', null)

  async function masukAdmin(username, password) {
    const hasil = await loginAdmin(username, password)
    if (hasil.ok) setAdmin(hasil.admin)
    return hasil
  }

  const keluarAdmin = () => setAdmin(null)

  return (
    <AdminAuthContext.Provider value={{ admin, masukAdmin, keluarAdmin }}>
      {children}
    </AdminAuthContext.Provider>
  )
}

export function useAdminAuth() {
  return useContext(AdminAuthContext)
}
