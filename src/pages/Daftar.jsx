import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { Info, UserPlus, CircleCheck } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import Field, { inputClass } from '../components/Checkout/Field'

export default function Daftar() {
  const { pengguna, daftar } = useAuth()
  const lokasi = useLocation()
  const navigate = useNavigate()
  const tujuan = lokasi.state?.dari ?? '/'
  const [form, setForm] = useState({ nama: '', email: '', whatsapp: '', password: '', ulang: '' })
  const [galat, setGalat] = useState('')
  const [berhasil, setBerhasil] = useState(false)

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
    if (!hasil.ok) {
      setGalat(hasil.galat)
      return
    }
    setBerhasil(true)
    setTimeout(() => {
      navigate('/masuk', {
        replace: true,
        state: { ...lokasi.state, baruDaftar: true, email: form.email.trim().toLowerCase() },
      })
    }, 1500)
  }

  return (
    <div className="bg-zumthor px-4 py-14 md:px-8">
      <div className="mx-auto max-w-md rounded-3xl bg-white p-6 shadow-xl md:p-8">
            <div className="text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-zodiac text-white shadow-lg">
            <UserPlus size={24} />
          </span>
          <h1 className="mt-4 font-jakarta text-2xl font-extrabold text-zodiac">Daftar Akun</h1>
          <p className="mt-1.5 font-inter text-xs leading-relaxed text-mako">
            Simpan semua pesanan Anda di Riwayat Pesanan. Tidak wajib untuk belanja.
          </p>
        </div>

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
              placeholder="Nama@gmail.com"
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

                    {berhasil && (
            <p className="flex items-center gap-2 rounded-xl bg-chateau/10 px-3 py-2.5 font-inter text-xs font-semibold text-chateau">
              <CircleCheck size={15} className="shrink-0" />
              Daftar akun berhasil! Mengarahkan ke halaman Masuk...
            </p>
          )}

          <button
            type="submit"
            disabled={berhasil}
            className="w-full rounded-xl bg-zodiac px-4 py-3 font-jakarta text-xs font-bold text-white hover:brightness-125 disabled:cursor-wait disabled:opacity-60"
          >
            {berhasil ? 'Mendaftarkan...' : 'Daftar'}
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