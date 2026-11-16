import { createContext, useContext, useEffect, useState } from 'react'

const KeranjangContext = createContext(null)
const KUNCI = 'ratna-farm-keranjang'
const ONGKIR = 15000 // dummy: tarif kurir tetap

function bacaAwal() {
  try {
    return JSON.parse(localStorage.getItem(KUNCI)) ?? []
  } catch {
    return []
  }
}

export function KeranjangProvider({ children }) {
  const [items, setItems] = useState(bacaAwal)

  useEffect(() => {
    localStorage.setItem(KUNCI, JSON.stringify(items))
  }, [items])

  function tambah(item) {
    setItems((lama) => {
      const ada = lama.find((i) => i.id === item.id)
      if (ada) return lama.map((i) => (i.id === item.id ? { ...i, kg: i.kg + item.kg } : i))
      return [...lama, item]
    })
  }

  function ubahKg(id, kg) {
    setItems((lama) => lama.map((i) => (i.id === id ? { ...i, kg: Math.max(1, kg) } : i)))
  }

  function hapus(id) {
    setItems((lama) => lama.filter((i) => i.id !== id))
  }

  function kosongkan() {
    setItems([])
  }

  const subtotal = items.reduce((jumlah, i) => jumlah + i.hargaPerKg * i.kg, 0)
  const ongkir = items.length > 0 ? ONGKIR : 0
  const total = subtotal + ongkir

  return (
    <KeranjangContext.Provider
      value={{ items, tambah, ubahKg, hapus, kosongkan, subtotal, ongkir, total }}
    >
      {children}
    </KeranjangContext.Provider>
  )
}

export function useKeranjang() {
  return useContext(KeranjangContext)
}