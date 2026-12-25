import { createContext, useContext, useEffect, useState } from 'react'
import { MIN_KG } from '../data/stok'
import { cariProduk } from '../data/produk'
import { bulat2 } from '../utils/format'
import { useAuth } from './AuthContext'

const KeranjangContext = createContext(null)
const KUNCI = 'ratna-farm-keranjang'

// Tiap akun punya keranjang sendiri. Tamu (belum login) memakai kunci lama.
const kunciUntuk = (email) => (email ? `${KUNCI}:${email}` : KUNCI)

// Ambil isi keranjang yang tersimpan di browser (kalau ada)
function bacaAwal(kunci) {
  try {
    const tersimpan = JSON.parse(localStorage.getItem(kunci))
    // Produk yang sudah tidak ada sama sekali dibuang dari keranjang
    return Array.isArray(tersimpan) ? tersimpan.filter((i) => cariProduk(i.slug)) : []
  } catch {
    return []
  }
}

export function KeranjangProvider({ children }) {
  // item: { id, slug, varian, hargaPerKg, kg }. Berat kg boleh desimal (mis. 2.5).
  const { pengguna } = useAuth()
  const kunci = kunciUntuk(pengguna?.email)
  const [simpan, setSimpan] = useState(() => ({ kunci, items: bacaAwal(kunci) }))

  // Login / logout / ganti akun -> tampilkan keranjang milik akun itu
  if (simpan.kunci !== kunci) setSimpan({ kunci, items: bacaAwal(kunci) })
  const items = simpan.items
  const setItems = (ubah) => setSimpan((s) => ({ ...s, items: ubah(s.items) }))

  useEffect(() => {
    localStorage.setItem(simpan.kunci, JSON.stringify(simpan.items))
  }, [simpan])

  function tambah(item) {
    setItems((lama) => {
      const ada = lama.find((i) => i.id === item.id)
      // Produk yang sama digabung (satu produk satu baris), beratnya bertambah
      if (ada) return lama.map((i) => (i.id === item.id ? { ...i, kg: bulat2(i.kg + item.kg) } : i))
      return [...lama, item]
    })
  }

  function ubahKg(id, kg) {
    setItems((lama) => lama.map((i) => (i.id === id ? { ...i, kg: bulat2(Math.max(MIN_KG, kg)) } : i)))
  }

  function hapus(id) {
    setItems((lama) => lama.filter((i) => i.id !== id))
  }

  function kosongkan() {
    setItems(() => [])
  }

  const subtotal = Math.round(items.reduce((jumlah, i) => jumlah + i.hargaPerKg * i.kg, 0))

  return (
    <KeranjangContext.Provider value={{ items, tambah, ubahKg, hapus, kosongkan, subtotal }}>
      {children}
    </KeranjangContext.Provider>
  )
}

export function useKeranjang() {
  return useContext(KeranjangContext)
}