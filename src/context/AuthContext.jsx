import { createContext, useContext, useEffect, useState } from 'react'

const KUNCI_AKUN = 'ratna-farm-akun'
const KUNCI_SESI = 'ratna-farm-sesi'

// SIMULASI. Akun demo + akun yang didaftarkan di browser ini.
// Di sistem sungguhan: POST /api/auth/registrasi dan /api/auth/login ke backend,
// dan password disimpan sebagai hash di server (tidak pernah di browser).
const AKUN_DEMO = [
  { id: 1, nama: 'User 1', email: 'user1@gmail.com', noWhatsapp: '+6281234567890', password: 'user12345' },
]

function baca(kunci, awal) {
  try {
    const tersimpan = JSON.parse(localStorage.getItem(kunci))
    return tersimpan ?? awal
  } catch {
    return awal
  }
}

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [akun, setAkun] = useState(() => {
    const t = baca(KUNCI_AKUN, [])
    return Array.isArray(t) ? t : []
  })
  const [sesi, setSesi] = useState(() => baca(KUNCI_SESI, null)) // email yang sedang login

  useEffect(() => {
    localStorage.setItem(KUNCI_AKUN, JSON.stringify(akun))
  }, [akun])
  useEffect(() => {
    if (sesi) localStorage.setItem(KUNCI_SESI, JSON.stringify(sesi))
    else localStorage.removeItem(KUNCI_SESI)
  }, [sesi])

  const semuaAkun = [...AKUN_DEMO, ...akun]

  // Data pengguna yang sedang login (tanpa password), atau null
  const ditemukan = semuaAkun.find((a) => a.email === sesi)
  const pengguna = ditemukan
    ? { id: ditemukan.id, nama: ditemukan.nama, email: ditemukan.email, noWhatsapp: ditemukan.noWhatsapp }
    : null

  function daftar({ nama, email, noWhatsapp, password }) {
    const em = email.trim().toLowerCase()
    if (semuaAkun.some((a) => a.email === em)) {
      return { ok: false, galat: 'Email sudah terdaftar. Silakan masuk.' }
    }
    setAkun((lama) => [...lama, { id: Date.now(), nama: nama.trim(), email: em, noWhatsapp, password }])
    setSesi(em) // setelah mendaftar langsung masuk
    return { ok: true }
  }

  function masuk(email, password) {
    const em = email.trim().toLowerCase()
    const cocok = semuaAkun.find((a) => a.email === em && a.password === password)
    if (!cocok) return { ok: false, galat: 'Email atau password salah.' }
    setSesi(em)
    return { ok: true }
  }

  function keluar() {
    setSesi(null)
  }

  return (
    <AuthContext.Provider value={{ pengguna, daftar, masuk, keluar }}>{children}</AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}