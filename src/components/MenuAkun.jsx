import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { User, LogOut } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function MenuAkun() {
  const [buka, setBuka] = useState(false)
  const wadah = useRef(null) // pembungkus tombol + popup
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { pengguna, keluar } = useAuth()

  // Pindah halaman -> popup menutup sendiri
  useEffect(() => {
    setBuka(false)
  }, [pathname])

  // Selama popup terbuka: klik di luar atau tekan Esc menutupnya
  useEffect(() => {
    if (!buka) return

    function klikLuar(e) {
      if (wadah.current && !wadah.current.contains(e.target)) setBuka(false)
    }
    function tekanTombol(e) {
      if (e.key === 'Escape') setBuka(false)
    }

    document.addEventListener('mousedown', klikLuar)
    document.addEventListener('keydown', tekanTombol)
    return () => {
      document.removeEventListener('mousedown', klikLuar)
      document.removeEventListener('keydown', tekanTombol)
    }
  }, [buka])

  function logout() {
    keluar()
    setBuka(false)
    navigate('/')
  }

  return (
    <div ref={wadah} className="relative">
      <button
        aria-label="Akun"
        aria-haspopup="dialog"
        aria-expanded={buka}
        onClick={() => setBuka(!buka)}
        className="flex items-center gap-2 active:scale-95"
      >
        {pengguna && (
          <span className="hidden font-jakarta text-xs font-bold text-zodiac lg:inline">
            {pengguna.nama}
          </span>
        )}
        <span
          className={`flex h-9 w-9 items-center justify-center rounded-full bg-zodiac text-white transition hover:brightness-125 ${
            buka ? 'ring-2 ring-pelorous ring-offset-2' : ''
          }`}
        >
          <User size={16} />
        </span>
      </button>

      {buka && (
        <div
          role="dialog"
          aria-label="Menu akun"
          className="absolute right-0 top-full z-50 mt-3 w-64 overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-zumthor"
        >
          <div className="flex flex-col items-center px-6 pb-5 pt-6">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-zodiac text-white">
              <User size={26} />
            </span>
            {pengguna ? (
              <>
                <p className="mt-4 font-jakarta text-xl font-extrabold text-zodiac">{pengguna.nama}</p>
                <p className="mt-0.5 font-jakarta text-xs font-semibold text-mako">{pengguna.email}</p>
              </>
            ) : (
              <>
                <p className="mt-4 font-jakarta text-lg font-extrabold text-zodiac">Belum Masuk</p>
                <p className="mt-1 text-center font-inter text-[11px] leading-relaxed text-mako">
                  Login bersifat opsional. Anda tetap bisa memesan tanpa akun.
                </p>
              </>
            )}
          </div>

          <div className="border-t border-zumthor px-6 py-4">
            {pengguna ? (
              <button
                onClick={logout}
                className="mx-auto flex items-center gap-2 rounded-xl bg-zodiac px-6 py-2.5 font-jakarta text-sm font-semibold text-white shadow-lg hover:brightness-125 active:scale-95"
              >
                <LogOut size={18} className="text-thunderbird" />
                Keluar
              </button>
            ) : (
              <div className="grid gap-2">
                <Link
                  to="/masuk"
                  className="rounded-xl bg-zodiac px-6 py-2.5 text-center font-jakarta text-sm font-semibold text-white hover:brightness-125"
                >
                  Masuk
                </Link>
                <Link
                  to="/daftar"
                  className="rounded-xl bg-zumthor px-6 py-2.5 text-center font-jakarta text-sm font-semibold text-zodiac hover:bg-pelorous/20"
                >
                  Daftar
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}