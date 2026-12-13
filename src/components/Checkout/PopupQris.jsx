import { useEffect, useRef, useState } from 'react'
import { X, QrCode, RefreshCw, Download, MessageCircle, ShieldCheck, Info } from 'lucide-react'
import Modal from './Modal'
import { QRIS, SIMULASI_PEMBAYARAN } from '../../data/pembayaran'
import { WA_LINK, WA_TAMPIL } from '../../data/kontak'
import { rupiah } from '../../utils/format'

const dompet = ['BCA', "Mandiri Livin'", 'BRImo', 'GoPay', 'OVO', 'ShopeePay', 'Dana', 'LinkAja']
const cara = [
  'Buka aplikasi m-banking atau e-wallet pilihan Anda.',
  'Pilih menu Scan QR / Bayar QRIS.',
  `Pastikan nama merchant: ${QRIS.merchant} & nominal sesuai tagihan.`,
  'Masukkan PIN Anda dan selesaikan pembayaran.',
]

// onBerhasil / onGagal / onBayarUlang memberi tahu halaman Checkout supaya
// status bayar pesanan diperbarui. onTutup = keluar tanpa menunggu pembayaran.
export default function PopupQris({ kode, total, onTutup, onBerhasil, onGagal, onBayarUlang }) {
  const [status, setStatus] = useState('menunggu') // 'menunggu' | 'memeriksa' | 'gagal'
  const [hasil, setHasil] = useState('terbayar') // hasil simulasi
  const [percobaan, setPercobaan] = useState(1)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  // DUMMY: nanti diganti pengecekan status transaksi ke backend (notifikasi Midtrans).
  function cekStatus() {
    setStatus('memeriksa')
    timer.current = setTimeout(() => {
      if (hasil === 'terbayar') {
        onBerhasil()
      } else {
        setStatus('gagal')
        onGagal()
      }
    }, 1500)
  }

  // Pembayaran ulang = membuat transaksi QRIS baru untuk pesanan yang sama
  function bayarUlang() {
    setPercobaan((n) => n + 1)
    setStatus('menunggu')
    onBayarUlang()
  }

  const gagal = status === 'gagal'

  return (
    // onTutup kosong: klik di luar kotak tidak menutup, supaya tidak keluar tanpa sengaja
    <Modal onTutup={() => {}}>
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
          {/* Placeholder kode QR. Nanti diganti kode QR dari Midtrans */}
          <div
            className={`mx-auto mt-2 flex h-36 w-36 items-center justify-center rounded-lg bg-zumthor text-zodiac transition-opacity ${
              gagal ? 'opacity-30' : ''
            }`}
          >
            <QrCode size={96} strokeWidth={1.2} />
          </div>
          <p className="mt-2 font-jakarta text-[10px] font-bold text-zodiac">{QRIS.merchant}</p>
          <p className="font-inter text-[8px] text-mako">
            NMID: {QRIS.nmid} • Transaksi ke-{percobaan}
          </p>
        </div>

        {gagal ? (
          <div className="flex items-start gap-2 rounded-xl bg-thunderbird/10 p-3 text-thunderbird">
            <Info size={14} className="mt-0.5 shrink-0" />
            <p className="font-inter text-[10px] leading-relaxed">
              <span className="font-bold">Pembayaran gagal atau kedaluwarsa.</span> Pesanan Anda
              tetap tersimpan. Silakan buat pembayaran ulang.
            </p>
          </div>
        ) : (
          <p className="flex items-center justify-center gap-1.5 font-inter text-[9px] font-medium text-pelorous">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-pelorous" />
            Menunggu Verifikasi Pembayaran Realtime
          </p>
        )}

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

        {SIMULASI_PEMBAYARAN && !gagal && (
          <div className="rounded-xl border border-dashed border-pelorous p-3">
            <p className="font-jakarta text-[8px] font-bold uppercase text-pelorous">
              Mode simulasi (hapus saat Midtrans terhubung)
            </p>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {[
                ['terbayar', 'Hasil: Berhasil'],
                ['gagal', 'Hasil: Gagal'],
              ].map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  disabled={status === 'memeriksa'}
                  onClick={() => setHasil(id)}
                  className={`rounded-md py-1.5 font-jakarta text-[10px] font-bold ${
                    hasil === id ? 'bg-zodiac text-white' : 'bg-zumthor text-zodiac'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        )}

        {gagal ? (
          <button
            onClick={bayarUlang}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-zodiac px-4 py-2.5 font-jakarta text-xs font-bold text-white hover:brightness-125"
          >
            <RefreshCw size={13} />
            Bayar Ulang
          </button>
        ) : (
          <button
            onClick={cekStatus}
            disabled={status === 'memeriksa'}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-zodiac px-4 py-2.5 font-jakarta text-xs font-bold text-white hover:brightness-125 disabled:opacity-70"
          >
            <RefreshCw size={13} className={status === 'memeriksa' ? 'animate-spin' : ''} />
            {status === 'memeriksa' ? 'Memeriksa Pembayaran...' : 'Cek Status Pembayaran Otomatis'}
          </button>
        )}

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
        <p className="text-center font-inter text-[9px] text-mako">
          Menutup jendela ini tidak membatalkan pesanan. Anda dapat membayar nanti.
        </p>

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