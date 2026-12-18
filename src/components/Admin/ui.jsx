import { useEffect } from 'react'
import { X, Inbox } from 'lucide-react'

// Komponen kecil yang dipakai berulang di semua halaman admin.

export const inputAdmin =
  'w-full rounded-lg bg-white px-3 py-2 font-inter text-sm text-zodiac outline-none ring-1 ring-zumthor placeholder:text-mako/60 focus:ring-2 focus:ring-pelorous disabled:bg-zumthor/60 disabled:text-mako'

export function JudulHalaman({ judul, deskripsi, aksi }) {
  return (
    <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
      <div>
        <h1 className="font-jakarta text-2xl font-extrabold text-zodiac md:text-3xl">{judul}</h1>
        {deskripsi && <p className="mt-1 max-w-2xl font-inter text-sm text-mako">{deskripsi}</p>}
      </div>
      {aksi}
    </div>
  )
}

export function Kartu({ judul, aksi, children, className = '' }) {
  return (
    <section className={`rounded-2xl bg-white p-5 shadow-sm ${className}`}>
      {(judul || aksi) && (
        <div className="mb-4 flex items-center justify-between gap-3">
          {judul && <h2 className="font-jakarta text-base font-extrabold text-zodiac">{judul}</h2>}
          {aksi}
        </div>
      )}
      {children}
    </section>
  )
}

const nada = {
  biru: 'bg-pelorous/15 text-pelorous',
  toska: 'bg-cyan-100 text-cyan-700',
  hijau: 'bg-chateau/15 text-chateau',
  merah: 'bg-thunderbird/10 text-thunderbird',
  kuning: 'bg-amber-100 text-amber-700',
  abu: 'bg-zumthor text-mako',
}

export function Lencana({ tone = 'abu', children }) {
  return (
    <span className={`inline-block whitespace-nowrap rounded-full px-2.5 py-1 font-jakarta text-[10px] font-bold ${nada[tone]}`}>
      {children}
    </span>
  )
}

const gayaTombol = {
  utama: 'bg-zodiac text-white hover:brightness-125',
  garis: 'bg-white text-zodiac ring-1 ring-zodiac/20 hover:bg-zumthor',
  bahaya: 'bg-thunderbird text-white hover:brightness-110',
  pelan: 'bg-zumthor text-zodiac hover:brightness-95',
}

export function Tombol({ varian = 'utama', className = '', ...sisa }) {
  return (
    <button
      type="button"
      {...sisa}
      className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-4 py-2 font-jakarta text-xs font-bold transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 ${gayaTombol[varian]} ${className}`}
    />
  )
}

export function Isian({ label, bantuan, children, className = '' }) {
  return (
    <label className={`block ${className}`}>
      <span className="font-jakarta text-[11px] font-bold text-zodiac">{label}</span>
      <div className="mt-1">{children}</div>
      {bantuan && <p className="mt-1 font-inter text-[11px] text-mako">{bantuan}</p>}
    </label>
  )
}

export function Modal({ judul, onTutup, children, lebar = 'max-w-xl' }) {
  useEffect(() => {
    const tekan = (e) => e.key === 'Escape' && onTutup()
    document.addEventListener('keydown', tekan)
    return () => document.removeEventListener('keydown', tekan)
  }, [onTutup])

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center bg-zodiac/60 p-0 sm:items-center sm:p-4" onMouseDown={onTutup}>
      <div
        role="dialog"
        aria-label={judul}
        onMouseDown={(e) => e.stopPropagation()}
        className={`max-h-[92vh] w-full overflow-y-auto rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-3xl sm:p-7 ${lebar}`}
      >
        <div className="mb-5 flex items-center justify-between">
          <h2 className="font-jakarta text-lg font-extrabold text-zodiac">{judul}</h2>
          <button aria-label="Tutup" onClick={onTutup} className="text-mako hover:text-zodiac">
            <X size={20} />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}

export function Kosong({ teks = 'Belum ada data.' }) {
  return (
    <div className="flex flex-col items-center py-10 text-center">
      <Inbox size={30} className="text-pelorous" />
      <p className="mt-2 font-inter text-sm text-mako">{teks}</p>
    </div>
  )
}

export function KartuAngka({ ikon: Ikon, label, nilai, catatan, warna = 'bg-zodiac' }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm">
      <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-white ${warna}`}>
        <Ikon size={22} />
      </span>
      <div className="min-w-0">
        <p className="font-inter text-[11px] font-medium text-mako">{label}</p>
        <p className="truncate font-jakarta text-xl font-extrabold text-zodiac">{nilai}</p>
        {catatan && <p className="font-inter text-[11px] text-mako">{catatan}</p>}
      </div>
    </div>
  )
}

// Pembungkus tabel supaya bisa digeser di layar kecil
export function WadahTabel({ children }) {
  return <div className="overflow-x-auto"><table className="w-full min-w-[640px] text-left">{children}</table></div>
}
export const th = 'px-3 py-2.5 font-jakarta text-[10px] font-bold uppercase tracking-wide text-mako'
export const td = 'px-3 py-3 font-inter text-xs text-zodiac'
