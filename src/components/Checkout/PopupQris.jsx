import { useEffect, useRef, useState } from 'react'
import { X, QrCode, RefreshCw, Download, MessageCircle, ShieldCheck } from 'lucide-react'
import Modal from './Modal'
import { QRIS } from '../../data/pembayaran'
import { WA_LINK, WA_TAMPIL } from '../../data/kontak'
import { rupiah } from '../../utils/format'

const dompet = ['BCA', "Mandiri Livin'", 'BRImo', 'GoPay', 'OVO', 'ShopeePay', 'Dana', 'LinkAja']
const cara = [
  'Buka aplikasi m-banking atau e-wallet pilihan Anda.',
  'Pilih menu Scan QR / Bayar QRIS.',
  `Pastikan nama merchant: ${QRIS.merchant} & nominal sesuai tagihan.`,
  'Masukkan PIN Anda dan selesaikan pembayaran.',
]

export default function PopupQris({ kode, total, onTutup, onBerhasil }) {
  const [memeriksa, setMemeriksa] = useState(false)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  // DUMMY: pengecekan "otomatis" selalu berhasil setelah 1,5 detik.
  // Nanti diganti pemanggilan ke backend/payment gateway.
  function cekStatus() {
    setMemeriksa(true)
    timer.current = setTimeout(onBerhasil, 1500)
  }

  return (
    <Modal onTutup={onTutup}>
      <div className="flex items-center justify-between bg-zumthor px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-zodiac text-white">
            <QrCode size={15} />
          </span>
          <div className="leading-tight">
            <p className="font-jakarta text-xs font-bold text-zodiac">QRIS Nasional</p>
            <p className="font-inter text-[8px] text-mako">Standar Pembayaran Nasional Bank Indonesia</p>
          </div>
        </div>
        <button aria-label="Tutup" onClick={onTutup} className="text-mako hover:text-zodiac">
          <X size={16} />
        </button>
      </div>

      <div className="space-y-3 p-4">
        <div className="text-center">
          <h3 className="font-jakarta text-base font-extrabold text-zodiac">Scan QRIS untuk Pembayaran</h3>
          <span className="mt-1 inline-block rounded bg-zumthor px-2 py-0.5 font-jakarta text-[9px] font-bold text-zodiac">
            ID: #{kode}
          </span>
        </div>

        <div className="rounded-xl bg-zumthor p-3 text-center">
          <p className="font-jakarta text-[8px] font-bold uppercase text-mako">Total Tagihan Pembayaran</p>
          <p className="font-jakarta text-2xl font-extrabold text-zodiac">{rupiah(total)}</p>
          <p className="font-inter text-[9px] text-pelorous">Termasuk PPN</p>
        </div>

        <div className="rounded-xl border border-zumthor p-3 text-center">
          <div className="flex items-center justify-between">
            <span className="font-jakarta text-xs font-extrabold text-zodiac">QRIS</span>
            <span className="rounded bg-zumthor px-1.5 py-0.5 font-jakarta text-[8px] font-bold text-zodiac">
              GPN
            </span>
          </div>
          {/* Placeholder kode QR. Ganti dengan <img src={...} /> bila gambar QR sudah ada */}
          <div className="mx-auto mt-2 flex h-36 w-36 items-center justify-center rounded-lg bg-zumthor text-zodiac">
            <QrCode size={96} strokeWidth={1.2} />
          </div>
          <p className="mt-2 font-jakarta text-[10px] font-bold text-zodiac">{QRIS.merchant}</p>
          <p className="font-inter text-[8px] text-mako">NMID: {QRIS.nmid}</p>
        </div>

        <p className="flex items-center justify-center gap-1.5 font-inter text-[9px] font-medium text-pelorous">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-pelorous" />
          Menunggu Verifikasi Pembayaran Realtime
        </p>

        <div>
          <p className="font-jakarta text-[8px] font-bold uppercase text-mako">
            Mendukung semua mobile banking & e-wallet:
          </p>
          <div className="mt-1.5 flex flex-wrap gap-1">
            {dompet.map((d) => (
              <span key={d} className="rounded bg-zumthor px-1.5 py-0.5 font-inter text-[8px] font-semibold text-zodiac">
                {d}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-xl bg-zumthor/70 p-3">
          <p className="flex items-center gap-1.5 font-jakarta text-[10px] font-bold text-zodiac">
            <ShieldCheck size={12} className="text-pelorous" />
            Cara Bayar Mudah
          </p>
          <ol className="mt-1.5 space-y-1 font-inter text-[9px] leading-relaxed text-mako">
            {cara.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ol>
        </div>

        <button
          onClick={cekStatus}
          disabled={memeriksa}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-zodiac px-4 py-2.5 font-jakarta text-xs font-bold text-white hover:brightness-125 disabled:opacity-70"
        >
          <RefreshCw size={13} className={memeriksa ? 'animate-spin' : ''} />
          {memeriksa ? 'Memeriksa Pembayaran...' : 'Cek Status Pembayaran Otomatis'}
        </button>

        <div className="grid grid-cols-[1fr_auto] gap-2">
          <button
            type="button"
            className="flex items-center justify-center gap-1.5 rounded-lg bg-zumthor px-4 py-2 font-jakarta text-[11px] font-bold text-zodiac"
          >
            <Download size={12} />
            Unduh QR Code
          </button>
          <button
            type="button"
            onClick={onTutup}
            className="rounded-lg bg-zumthor px-4 py-2 font-jakarta text-[11px] font-bold text-zodiac"
          >
            Tutup
          </button>
        </div>

        <a
          href={WA_LINK}
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-center gap-1.5 font-inter text-[9px] text-pelorous hover:underline"
        >
          <MessageCircle size={11} />
          Butuh Bantuan? Hubungi Admin WhatsApp Farm ({WA_TAMPIL})
        </a>
      </div>
    </Modal>
  )
}