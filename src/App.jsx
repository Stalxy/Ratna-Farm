import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ChatCS from './components/ChatCS'
import Beranda from './pages/Beranda'
import TentangBioflok from './pages/TentangBioflok'
import Kemitraan from './pages/Kemitraan'
import Produk from './pages/Produk'
import DetailProduk from './pages/DetailProduk'
import Keranjang from './pages/Keranjang'
import Checkout from './pages/Checkout'
import LacakPesanan from './pages/LacakPesanan'
import Masuk from './pages/Masuk'
import Daftar from './pages/Daftar'
import Riwayat from './pages/Riwayat'
import WajibAdmin from './components/Admin/WajibAdmin'
import AdminLayout from './components/Admin/AdminLayout'
import AdminLogin from './pages/admin/AdminLogin'
import Dashboard from './pages/admin/Dashboard'
import DaftarPesanan from './pages/admin/DaftarPesanan'
import DetailPesanan from './pages/admin/DetailPesanan'
import KelolaProduk from './pages/admin/KelolaProduk'
import Laporan from './pages/admin/Laporan'
import AlertMitra from './pages/admin/AlertMitra'
import KelolaFaq from './pages/admin/KelolaFaq'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  // Halaman admin punya layout sendiri: tanpa Navbar, Footer, dan ChatCS
  const { pathname } = useLocation()
  const halamanAdmin = pathname.startsWith('/admin')

  return (
    <>
      <ScrollToTop />
      {!halamanAdmin && <Navbar />}
      <main>
        <Routes>
          {/* ===== Halaman pelanggan ===== */}
          <Route path="/" element={<Beranda />} />
          <Route path="/tentang-bioflok" element={<TentangBioflok />} />
          <Route path="/kemitraan" element={<Kemitraan />} />
          <Route path="/produk" element={<Produk />} />
          <Route path="/produk/:slug" element={<DetailProduk />} />
          <Route path="/keranjang" element={<Keranjang />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/lacak-pesanan" element={<LacakPesanan />} />
          <Route path="/masuk" element={<Masuk />} />
          <Route path="/daftar" element={<Daftar />} />
          <Route path="/riwayat" element={<Riwayat />} />

          {/* ===== Halaman admin ===== */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route element={<WajibAdmin />}>
            <Route element={<AdminLayout />}>
              <Route path="/admin" element={<Dashboard />} />
              <Route path="/admin/pesanan" element={<DaftarPesanan />} />
              <Route path="/admin/pesanan/:kode" element={<DetailPesanan />} />
              <Route path="/admin/produk" element={<KelolaProduk />} />
              <Route path="/admin/laporan" element={<Laporan />} />
              <Route path="/admin/alert" element={<AlertMitra />} />
              <Route path="/admin/faq" element={<KelolaFaq />} />
            </Route>
          </Route>
        </Routes>
      </main>
      {!halamanAdmin && <Footer />}
      {!halamanAdmin && <ChatCS />}
    </>
  )
}
