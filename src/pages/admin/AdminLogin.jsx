import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { ShieldCheck } from 'lucide-react'
import { useAdminAuth } from '../../context/AdminAuthContext'
import { AuthKartu, Isian, KolomSandi, PesanGalat, inputAuth, tombolUtama } from '../../components/Admin/FormLogin'

// Login admin: username + password. Halaman ini terpisah dari login pelanggan.
export default function AdminLogin() {
  const { admin, masukAdmin } = useAdminAuth()
  const navigate = useNavigate()
  const lokasi = useLocation()
  const tujuan = lokasi.state?.dari ?? '/admin'

  const [form, setForm] = useState({ username: '', password: '' })
  const [galat, setGalat] = useState('')
  const [proses, setProses] = useState(false)

  if (admin) return <Navigate to={tujuan} replace />

  function ubah(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function kirim(e) {
    e.preventDefault()
    setGalat('')
    setProses(true)
    const hasil = await masukAdmin(form.username, form.password)
    setProses(false)
    if (hasil.ok) navigate(tujuan, { replace: true })
    else setGalat('Login gagal. ' + hasil.pesan)
  }

  return (
    <AuthKartu
      gelap
      ikon={ShieldCheck}
      judul="Login Admin"
      subjudul="Khusus CEO dan staf marketing Ratna Farm."
      bawah={
        <Link to="/" className="font-inter text-xs font-semibold text-zodiac hover:underline">
          ← Kembali ke website
        </Link>
      }
    >
      <form onSubmit={kirim} className="space-y-4">
        <PesanGalat>{galat}</PesanGalat>
        <Isian label="Username">
          <input
            name="username"
            value={form.username}
            onChange={ubah}
            placeholder="Username"
            autoComplete="username"
            required
            className={inputAuth}
          />
        </Isian>
        <Isian label="Kata Sandi">
          <KolomSandi nilai={form.password} onUbah={ubah} autoComplete="current-password" />
        </Isian>
        <button type="submit" disabled={proses} className={tombolUtama}>
          {proses ? 'Memeriksa...' : 'Masuk'}
        </button>
        <p className="text-center font-inter text-[11px] text-mako/70">Akun contoh: admin / admin123</p>
      </form>
    </AuthKartu>
  )
}
