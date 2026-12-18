import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'

export const inputAuth =
  'w-full rounded-xl bg-white px-4 py-3 font-inter text-sm text-zodiac shadow-sm outline-none ring-1 ring-zumthor placeholder:text-mako/60 focus:ring-2 focus:ring-pelorous'

// Pembungkus halaman login / registrasi (dipakai pelanggan dan admin)
export function AuthKartu({ ikon: Ikon, judul, subjudul, gelap = false, children, bawah }) {
  return (
    <div className={`flex min-h-[80vh] items-center justify-center px-4 py-10 ${gelap ? 'bg-zodiac' : 'bg-zumthor'}`}>
      <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl md:p-9">
        <div className="flex flex-col items-center text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-zodiac text-white">
            <Ikon size={24} />
          </span>
          <h1 className="mt-4 font-jakarta text-2xl font-extrabold text-zodiac">{judul}</h1>
          <p className="mt-1.5 font-inter text-xs leading-relaxed text-mako">{subjudul}</p>
        </div>
        <div className="mt-6">{children}</div>
        {bawah && <div className="mt-6 border-t border-zumthor pt-5 text-center">{bawah}</div>}
      </div>
    </div>
  )
}

export function Isian({ label, galat, children }) {
  return (
    <label className="block">
      <span className="font-jakarta text-[11px] font-bold text-zodiac">{label}</span>
      <div className="mt-1.5">{children}</div>
      {galat && <p className="mt-1 font-inter text-[11px] font-medium text-thunderbird">{galat}</p>}
    </label>
  )
}

// Kolom kata sandi dengan tombol tampil/sembunyikan
export function KolomSandi({ nilai, onUbah, placeholder = 'Kata sandi', name = 'password', autoComplete }) {
  const [lihat, setLihat] = useState(false)
  return (
    <div className="relative">
      <input
        type={lihat ? 'text' : 'password'}
        name={name}
        value={nilai}
        onChange={onUbah}
        placeholder={placeholder}
        autoComplete={autoComplete}
        required
        className={`${inputAuth} pr-11`}
      />
      <button
        type="button"
        aria-label={lihat ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
        onClick={() => setLihat(!lihat)}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-mako hover:text-zodiac"
      >
        {lihat ? <EyeOff size={18} /> : <Eye size={18} />}
      </button>
    </div>
  )
}

export function PesanGalat({ children }) {
  if (!children) return null
  return (
    <p role="alert" className="rounded-xl bg-thunderbird/10 px-4 py-2.5 font-inter text-xs font-medium text-thunderbird">
      {children}
    </p>
  )
}

export const tombolUtama =
  'flex w-full items-center justify-center gap-2 rounded-xl bg-zodiac px-5 py-3 font-jakarta text-sm font-bold text-white shadow-lg hover:brightness-125 active:scale-[0.99] disabled:opacity-60'
