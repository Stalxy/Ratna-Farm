import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { ShoppingBag, MessageCircle, ChevronLeft, ChevronRight } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { usePesanan } from '../context/PesananContext'
import { cariProduk } from '../data/produk'
import { WA_LINK } from '../data/kontak'
import RingkasanRiwayat from '../components/Riwayat/RingkasanRiwayat'
import FilterRiwayat from '../components/Riwayat/FilterRiwayat'
import KartuPesanan from '../components/Riwayat/KartuPesanan'

const UKURAN = 3 // jumlah pesanan per halaman

// Lima status pesanan dari analisis, plus "Semua"
const CHIP = [
  ['semua', 'Semua'],
  ['baru', 'Baru'],
  ['proses', 'Diproses'],
  ['pengiriman', 'Dikirim / Siap Diambil'],
  ['selesai', 'Selesai'],
  ['dibatalkan', 'Dibatalkan'],
]

export default function Riwayat() {
  const { pengguna } = useAuth()
  const { semua } = usePesanan()
  const [q, setQ] = useState('')
  const [status, setStatus] = useState('semua')
  const [urut, setUrut] = useState('terbaru')
  const [halaman, setHalaman] = useState(1)

  // Riwayat hanya untuk pelanggan yang login
  if (!pengguna) return <Navigate to="/masuk" state={{ dari: '/riwayat' }} replace />

  const milik = semua.filter((p) => p.pemilik === pengguna.email)
  const hitung = (s) => (s === 'semua' ? milik.length : milik.filter((p) => p.status === s).length)

  const aktif = milik.filter((p) => ['baru', 'proses', 'pengiriman'].includes(p.status)).length
  const selesai = hitung('selesai')
  // Total pembelian hanya menghitung pesanan yang sudah dibayar
  const totalKg = milik
    .filter((p) => p.statusBayar === 'terbayar' && p.status !== 'dibatalkan')
    .reduce((jumlah, p) => jumlah + p.items.reduce((k, i) => k + i.kg, 0), 0)

  const kata = q.trim().toLowerCase().replace('#', '')
  const tersaring = milik
    .filter((p) => status === 'semua' || p.status === status)
    .filter(
      (p) =>
        !kata ||
        p.kode.toLowerCase().includes(kata) ||
        p.items.some((i) => cariProduk(i.slug)?.nama.toLowerCase().includes(kata)),
    )
  const urutan = [...tersaring].sort((a, b) =>
    urut === 'terbaru' ? new Date(b.dibuat) - new Date(a.dibuat) : new Date(a.dibuat) - new Date(b.dibuat),
  )

  const totalHalaman = Math.max(1, Math.ceil(urutan.length / UKURAN))
  const hal = Math.min(halaman, totalHalaman)
  const awal = (hal - 1) * UKURAN
  const tampil = urutan.slice(awal, awal + UKURAN)

  // Mengganti pencarian, filter, atau urutan selalu kembali ke halaman 1
  const ganti = (fungsi) => (nilai) => {
    fungsi(nilai)
    setHalaman(1)
  }

  return (
    <div className="bg-zumthor">
      <div className="mx-auto max-w-5xl px-4 py-8 md:px-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-jakarta text-3xl font-extrabold text-zodiac md:text-4xl">
              Riwayat Transaksi &amp; Pesanan Saya
            </h1>
            <p className="mt-2 max-w-lg font-inter text-sm leading-relaxed text-mako">
              Pantau status pengiriman logistik berpendingin, riwayat pembayaran, dan lihat ulang
              rincian transaksi.
            </p>
          </div>
          <Link
            to="/produk"
            className="flex items-center gap-2 rounded-lg bg-zodiac px-4 py-2.5 font-jakarta text-xs font-bold text-white hover:brightness-125"
          >
            <ShoppingBag size={14} />
            Belanja Ikan Lagi
          </Link>
        </div>

        <div className="mt-6">
          <RingkasanRiwayat aktif={aktif} selesai={selesai} totalKg={totalKg} />
        </div>

        <div className="mt-5">
          <FilterRiwayat
            q={q}
            onQ={ganti(setQ)}
            status={status}
            onStatus={ganti(setStatus)}
            chips={CHIP}
            hitung={hitung}
            urut={urut}
            onUrut={ganti(setUrut)}
          />
        </div>

        <div className="mt-5 space-y-5">
          {tampil.length === 0 ? (
            <p className="rounded-2xl bg-white p-8 text-center font-inter text-sm text-mako shadow-sm">
              {milik.length === 0
                ? 'Belum ada pesanan di akun ini. Pesanan yang Anda buat saat sudah login akan muncul di sini.'
                : 'Tidak ada pesanan yang cocok dengan pencarian atau filter.'}
            </p>
          ) : (
            tampil.map((p) => <KartuPesanan key={p.kode} pesanan={p} />)
          )}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <p className="font-inter text-xs text-mako">
            {urutan.length === 0
              ? 'Menampilkan 0 transaksi'
              : `Menampilkan ${awal + 1}-${awal + tampil.length} dari ${urutan.length} transaksi`}
          </p>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-label="Halaman sebelumnya"
              disabled={hal === 1}
              onClick={() => setHalaman(hal - 1)}
              className="flex h-8 w-8 items-center justify-center rounded-md bg-white text-zodiac shadow-sm disabled:opacity-40"
            >
              <ChevronLeft size={15} />
            </button>
            {Array.from({ length: totalHalaman }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setHalaman(n)}
                className={`h-8 w-8 rounded-md font-jakarta text-xs font-bold shadow-sm ${
                  n === hal ? 'bg-zodiac text-white' : 'bg-white text-zodiac hover:bg-pelorous/20'
                }`}
              >
                {n}
              </button>
            ))}
            <button
              type="button"
              aria-label="Halaman berikutnya"
              disabled={hal === totalHalaman}
              onClick={() => setHalaman(hal + 1)}
              className="flex h-8 w-8 items-center justify-center rounded-md bg-white text-zodiac shadow-sm disabled:opacity-40"
            >
              <ChevronRight size={15} />
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white p-4 shadow-sm">
          <div>
            <p className="font-jakarta text-sm font-bold text-zodiac">Butuh bantuan dengan pesanan Anda?</p>
            <p className="mt-0.5 font-inter text-xs text-mako">
              Tim Layanan Pelanggan Ratna Farm siap membantu via WhatsApp.
            </p>
          </div>
          <a
            href={WA_LINK}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-lg bg-chateau px-4 py-2.5 font-jakarta text-xs font-bold text-white hover:brightness-110"
          >
            <MessageCircle size={14} />
            Hubungi CS Sekarang
          </a>
        </div>
      </div>
    </div>
  )
}