import { useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import { Info } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import Field, { inputClass } from '../components/Checkout/Field'

export default function Masuk() {
  const { pengguna, masuk } = useAuth()
  const lokasi = useLocation()
  const tujuan = lokasi.state?.dari ?? '/' // kembali ke halaman asal setelah masuk
  const [form, setForm] = useState({ email: '', password: '' })
  const [galat, setGalat] = useState('')

  // Sudah login: tidak perlu melihat halaman ini
  if (pengguna) return <Navigate to={tujuan} replace />

  function ubah(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
    setGalat('')
  }

  function kirim(e) {
    e.preventDefault()
    const hasil = masuk(form.email, form.password)
    if (!hasil.ok) setGalat(hasil.galat)
  }

  return (
    <div className="bg-zumthor px-4 py-14 md:px-8">
      <div className="mx-auto max-w-md rounded-3xl bg-white p-6 shadow-xl md:p-8">
        <h1 className="font-jakarta text-2xl font-extrabold text-zodiac">Masuk ke Akun</h1>
        <p className="mt-2 font-inter text-xs leading-relaxed text-mako">
          Login bersifat opsional. Anda tetap bisa memesan tanpa akun. Dengan akun, pesanan Anda
          tersimpan di Riwayat Pesanan.
        </p>

        <form onSubmit={kirim} className="mt-6 space-y-4">
          <Field label="Email *">
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={ubah}
              required
              autoComplete="email"
              placeholder="nama@email.com"
              className={inputClass}
            />
          </Field>
          <Field label="Password *">
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={ubah}
              required
              autoComplete="current-password"
              placeholder="Password Anda"
              className={inputClass}
            />
          </Field>

          {galat && (
            <p className="flex items-center gap-1.5 font-inter text-[12px] font-semibold text-thunderbird">
              <Info size={13} className="shrink-0" />
              {galat}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-xl bg-zodiac px-4 py-3 font-jakarta text-xs font-bold text-white hover:brightness-125"
          >
            Masuk
          </button>
        </form>

        <p className="mt-5 text-center font-inter text-xs text-mako">
          Belum punya akun?{' '}
          <Link to="/daftar" state={lokasi.state} className="font-bold text-pelorous hover:underline">
            Daftar
          </Link>
        </p>
        <p className="mt-2 text-center font-inter text-xs text-mako">
          <Link to="/produk" className="font-semibold text-zodiac hover:underline">
            Lanjut belanja tanpa login
          </Link>
        </p>

        <div className="mt-6 rounded-xl border border-dashed border-pelorous p-3">
          <p className="font-jakarta text-[10px] font-bold uppercase text-pelorous">
            Akun demo (hapus saat backend terhubung)
          </p>
          <p className="mt-1 font-inter text-[11px] text-mako">
            Email: <span className="font-semibold text-zodiac">user1@gmail.com</span>
            <br />
            Password: <span className="font-semibold text-zodiac">user12345</span>
          </p>
        </div>
      </div>
    </div>
  )
}