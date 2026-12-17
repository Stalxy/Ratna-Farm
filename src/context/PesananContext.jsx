import { createContext, useContext, useEffect, useState } from 'react'
import { pesananContoh } from '../data/pesanan'

const PesananContext = createContext(null)
const KUNCI = 'ratna-farm-pesanan'
const KUNCI_UBAH = 'ratna-farm-pesanan-ubah'

// Pesanan contoh dimiliki akun demo (user1@gmail.com), supaya muncul di Riwayat akun itu
const PEMILIK_CONTOH = 'user1@gmail.com'

function baca(kunci, awal, valid) {
  try {
    const tersimpan = JSON.parse(localStorage.getItem(kunci))
    return valid(tersimpan) ? tersimpan : awal
  } catch {
    return awal
  }
}

export function PesananProvider({ children }) {
  // Pesanan yang dibuat pengunjung lewat Checkout (disimpan di browser)
  const [baru, setBaru] = useState(() => baca(KUNCI, [], Array.isArray))
  // Perubahan per pesanan, mis. { 'RF-88910': { statusBayar: 'terbayar' } }
  const [ubah, setUbah] = useState(() =>
    baca(KUNCI_UBAH, {}, (v) => v && typeof v === 'object' && !Array.isArray(v)),
  )

  useEffect(() => {
    localStorage.setItem(KUNCI, JSON.stringify(baru))
  }, [baru])
  useEffect(() => {
    localStorage.setItem(KUNCI_UBAH, JSON.stringify(ubah))
  }, [ubah])

  // Pesanan terbaru ada di atas, lalu data contoh. Perubahan ditempelkan di atasnya.
  const semua = [...baru, ...pesananContoh.map((p) => ({ pemilik: PEMILIK_CONTOH, ...p }))].map((p) =>
    ubah[p.kode] ? { ...p, ...ubah[p.kode] } : p,
  )

  function tambahPesanan(pesanan) {
    setBaru((lama) => [pesanan, ...lama])
  }

  // Mengubah sebagian isi pesanan (pesanan buatan sendiri maupun contoh)
  function perbaruiPesanan(kode, perubahan) {
    setUbah((lama) => ({ ...lama, [kode]: { ...lama[kode], ...perubahan } }))
  }

  // Terima "#rf-88921", "RF-88921", dsb.
  function cariPesanan(kode) {
    const bersih = kode.trim().replace('#', '').toUpperCase()
    return semua.find((p) => p.kode === bersih)
  }

  return (
    <PesananContext.Provider value={{ semua, tambahPesanan, perbaruiPesanan, cariPesanan }}>
      {children}
    </PesananContext.Provider>
  )
}

export function usePesanan() {
  return useContext(PesananContext)
}