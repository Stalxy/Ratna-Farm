import { createContext, useContext, useEffect, useState } from 'react'
import { pesananContoh } from '../data/pesanan'

const PesananContext = createContext(null)
const KUNCI = 'ratna-farm-pesanan'

function bacaAwal() {
  try {
    const tersimpan = JSON.parse(localStorage.getItem(KUNCI))
    return Array.isArray(tersimpan) ? tersimpan : []
  } catch {
    return []
  }
}

export function PesananProvider({ children }) {
  // Pesanan yang dibuat pengunjung lewat Checkout (disimpan di browser)
  const [baru, setBaru] = useState(bacaAwal)

  useEffect(() => {
    localStorage.setItem(KUNCI, JSON.stringify(baru))
  }, [baru])

  // Pesanan terbaru ada di atas, lalu data contoh
  const semua = [...baru, ...pesananContoh]

  function tambahPesanan(pesanan) {
    setBaru((lama) => [pesanan, ...lama])
  }

  // Mengubah sebagian isi pesanan, mis. status bayar setelah Midtrans memberi kabar.
  function perbaruiPesanan(kode, perubahan) {
    setBaru((lama) => lama.map((p) => (p.kode === kode ? { ...p, ...perubahan } : p)))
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