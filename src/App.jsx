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

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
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
        </Routes>
      </main>
      <Footer />
      <ChatCS />
    </>
  )
}