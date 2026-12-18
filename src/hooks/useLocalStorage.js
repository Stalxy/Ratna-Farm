import { useEffect, useState } from 'react'

// Seperti useState, tapi nilainya disimpan di localStorage browser.
// Dipakai sementara selama backend belum ada. Semua akses dibungkus try/catch
// supaya aplikasi tetap jalan walau localStorage diblokir.
export default function useLocalStorage(kunci, awal) {
  const [nilai, setNilai] = useState(() => {
    try {
      const tersimpan = localStorage.getItem(kunci)
      if (tersimpan !== null) return JSON.parse(tersimpan)
    } catch {
      // abaikan, pakai nilai awal
    }
    return typeof awal === 'function' ? awal() : awal
  })

  useEffect(() => {
    try {
      localStorage.setItem(kunci, JSON.stringify(nilai))
    } catch {
      // abaikan
    }
  }, [kunci, nilai])

  return [nilai, setNilai]
}
