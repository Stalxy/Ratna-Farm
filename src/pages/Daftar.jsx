import { useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import { Info } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import Field, { inputClass } from '../components/Checkout/Field'

export default function Daftar() {
  const { pengguna, daftar } = useAuth()
  const lokasi = useLocation()
  const tujuan = lokasi.state?.dari ?? '/'
  const [form, setForm] = useState({ nama: '', email: '', whatsapp: '', password: '', ulang: '' })
  const [galat, setGalat] = useState('')

  if (pengguna) return <Navigate to={tujuan} replace />

  function ubah(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
    setGalat('')
  }

  function kirim(e) {
    e.preventDefault()
    if (form.password !== form.ulang) {
      setGalat('Password dan konfirmasi password tidak sama.')
      return
    }
    const hasil = daftar({
      nama: form.nama,
      email: form.email,
      noWhatsapp: `+62${form.whatsapp.replace(/\D/g, '').replace(/^0/, '')}`,
      password: form.password,
    })
    if (!hasil.ok) setGalat(hasil.galat)
  }

  return (
    <div className="bg-zumthor px-4 py-14 md:px-8">
      <div className="mx-auto max-w-md rounded-3xl bg-white p-6 shadow-xl md:p-8">
        <h1 className="font-jakarta text-2xl font-extrabold text-zodiac">Daftar Akun</h1>
        <p className="mt-2 font-inter text-xs leading-relaxed text-mako">
          Pendaftaran bersifat opsional. Akun membuat pesanan Anda tersimpan di Riwayat Pesanan.
        </p>

        <form onSubmit={kirim} className="mt-6 space-y-4">
          <Field label="Nama Lengkap *">
            <input
              name="nama"
              value={form.nama}
              onChange={ubah}
              required
              placeholder="Contoh: Budi Santoso"
              className={inputClass}
            />
          </Field>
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
          <Field label="Nomor WhatsApp *">
            <span className="relative block">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 font-inter text-xs text-zodiac">+62</span>
              <input
                name="whatsapp"
                type="tel"
                inputMode="tel"
                value={form.whatsapp}
                onChange={ubah}
                required
                placeholder="81234567890"
                className={`${inputClass} pl-11`}
              />
            </span>
          </Field>
          <Field label="Password * (minimal 8 karakter)">
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={ubah}
              required
              minLength={8}
              autoComplete="new-password"
              placeholder="Minimal 8 karakter"
              className={inputClass}
            />
          </Field>
          <Field label="Ulangi Password *">
            <input
              name="ulang"
              type="password"
              value={form.ulang}
              onChange={ubah}
              required
              autoComplete="new-password"
              placeholder="Ketik ulang password"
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
            Daftar
          </button>
        </form>

        <p className="mt-5 text-center font-inter text-xs text-mako">
          Sudah punya akun?{' '}
          <Link to="/masuk" state={lokasi.state} className="font-bold text-pelorous hover:underline">
            Masuk
          </Link>
        </p>
      </div>
    </div>
  )
}