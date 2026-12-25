import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { AuthProvider } from './context/AuthContext'
import { KeranjangProvider } from './context/KeranjangContext'
import { PesananProvider } from './context/PesananContext'
import { AdminAuthProvider } from './context/AdminAuthContext'
import { AdminProvider } from './context/AdminContext'
import { pakaiApi, ambilDaftarProduk } from './utils/api'
import { terapkanDataApi } from './data/produk'
import { aturStok } from './data/stok'
import { muatProdukAdmin } from './utils/sinkronAdmin'

// Bila backend dipakai: ambil daftar produk & stok dulu, baru website ditampilkan.
// Tanpa backend: pakai produk & stok yang diatur di panel admin (tersimpan di browser).
// Kalau backend gagal dihubungi, website tetap jalan dengan data contoh.
async function muatProduk() {
  if (!pakaiApi) {
    muatProdukAdmin()
    return
  }
  try {
    const daftar = await ambilDaftarProduk()
    terapkanDataApi(daftar)
    daftar.forEach((p) => aturStok(p.slug, p.stokKg))
  } catch (err) {
    console.warn('Gagal memuat produk dari server, memakai data contoh.', err)
  }
}

muatProduk().then(() => {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <BrowserRouter>
        <AuthProvider>
          <KeranjangProvider>
            <PesananProvider>
              {/* Admin: login & data terpisah dari akun pelanggan */}
              <AdminAuthProvider>
                <AdminProvider>
                  <App />
                </AdminProvider>
              </AdminAuthProvider>
            </PesananProvider>
          </KeranjangProvider>
        </AuthProvider>
      </BrowserRouter>
    </StrictMode>,
  )
})
