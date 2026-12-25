import { useState } from 'react'
import { X, QrCode, Check, Copy, Info, RefreshCw, ArrowRight } from 'lucide-react'
import Modal from './Modal'
import { SIMULASI_PEMBAYARAN } from '../../data/pembayaran'
import { dataSetelahLunas } from '../../utils/preorder'
import { rupiah } from '../../utils/format'

// ID pesanan dibuat besar supaya mudah dibaca pelanggan, lengkap dengan tombol salin.
function IdPesanan({ kode }) {
  const [tersalin, setTersalin] = useState(false)

  function salin() {
    navigator.clipboard?.writeText(kode)
    setTersalin(true)
    setTimeout(() => setTersalin(false), 1500)
  }

  return (
    <div className="rounded-xl bg-zumthor px-4 py-3 text-center">
      <p className="font-jakarta text-[11px] font-bold uppercase tracking-wide text-mako">
        ID Pesanan
      </p>
      <p className="mt-1 select-all font-jakarta text-3xl font-extrabold tracking-wider text-zodiac">
        {kode}
      </p>
      <button
        type="button"
        onClick={salin}
        className="mt-1.5 inline-flex items-center gap-1.5 rounded-md bg-white px-2.5 py-1 font-jakarta text-[11px] font-bold text-zodiac hover:bg-pelorous/20"
      >
        {tersalin ? <Check size={12} /> : <Copy size={12} />}
        {tersalin ? 'ID Tersalin' : 'Salin ID'}
      </button>
      <p className="mt-1.5 font-inter text-[11px] text-mako">
        Simpan ID ini untuk memantau pesanan Anda.
      </p>
    </div>
  )
}

// Alur (sama untuk pelanggan login maupun tanpa login):
// 1. Tampilkan kode QR QRIS. Pesanan sudah dicatat dengan status Belum Dibayar.
// 2. Lunas: onLunas menyimpan status Terbayar, ID pesanan ditampilkan.
//    Gagal: onGagal menyimpan status Gagal, tanpa ID, pelanggan bisa bayar ulang atau batalkan.
// 3. Pop-up ditutup sebelum lunas (onTutup): pesanan tidak diproses, pembayaran harus diulang.
export default function PembayaranQris({ kode, total, isPreorder, metodeTerima, onLunas, onGagal, onPantau, onTutup, onBatal }) {
  const [status, setStatus] = useState('menunggu') // 'menunggu' | 'berhasil' | 'gagal'
  const [estimasi, setEstimasi] = useState('')

  // SIMULASI notifikasi Midtrans: pembayaran diterima
  function terima() {
    const data = dataSetelahLunas({ isPreorder, metodeTerima })
    onLunas(data)
    setEstimasi(data.estimasi)
    setStatus('berhasil')
  }

  // SIMULASI notifikasi Midtrans: pembayaran ditolak atau kedaluwarsa
  function tolak() {
    onGagal()
    setStatus('gagal')
  }

  // Bayar ulang = membuat transaksi QRIS baru
  function bayarUlang() {
    setStatus('menunggu')
  }

  return (
    <>
      {/* Klik di luar kotak tidak menutup, supaya tidak keluar tanpa sengaja */}
      <Modal onTutup={() => {}} lebar={360}>
        {status === 'menunggu' && (
          <div className="p-5">
            <div className="flex items-center justify-between">
              <p className="font-jakarta text-sm font-extrabold text-zodiac">Bayar dengan QRIS</p>
              <button aria-label="Tutup" onClick={onTutup} className="text-mako hover:text-zodiac">
                <X size={18} />
              </button>
            </div>

            <div className="mt-4 text-center">
              <p className="font-jakarta text-[11px] font-bold uppercase tracking-wide text-mako">
                Total Tagihan
              </p>
              <p className="font-jakarta text-3xl font-extrabold text-zodiac">{rupiah(total)}</p>
            </div>

            <div className="mx-auto mt-4 flex h-52 w-52 items-center justify-center rounded-2xl bg-zumthor text-zodiac">
              <QrCode size={150} strokeWidth={1.2} />
            </div>

            <p className="mt-4 flex items-start gap-1.5 rounded-lg bg-zumthor px-3 py-2 font-inter text-[11px] leading-relaxed text-mako">
              <Info size={13} className="mt-0.5 shrink-0 text-pelorous" />
              Selesaikan pembayaran di sini. ID pesanan muncul setelah lunas. Jika pop-up ditutup
              sebelum membayar, pesanan tidak diproses dan pembayaran harus diulang.
            </p>
          </div>
        )}

        {status === 'berhasil' && (
          <div className="p-6 text-center">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-chateau text-white">
              <Check size={30} strokeWidth={3} />
            </span>
            <h3 className="mt-4 font-jakarta text-xl font-extrabold text-zodiac">Pembayaran Berhasil!</h3>

            <div className="mt-4">
              <IdPesanan kode={kode} />
            </div>

            <div className="mt-3 rounded-xl border border-pelorous/40 bg-pelorous/10 p-3">
              <p className="font-jakarta text-[11px] font-bold uppercase tracking-wide text-mako">
                Estimasi Siap
              </p>
              <p className="mt-0.5 font-jakarta text-sm font-bold text-zodiac">{estimasi}</p>
              {isPreorder && (
                <p className="mt-1 font-inter text-[11px] leading-relaxed text-mako">
                  Pesanan Pre-Order: seluruh item dikirim bersamaan.
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={onPantau}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-zodiac px-4 py-3 font-jakarta text-xs font-bold text-white hover:brightness-125"
            >
              Pantau Status Pesanan
              <ArrowRight size={14} />
            </button>
          </div>
        )}

        {status === 'gagal' && (
          <div className="p-6 text-center">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-thunderbird text-white">
              <Info size={28} />
            </span>
            <h3 className="mt-4 font-jakarta text-xl font-extrabold text-zodiac">Pembayaran Gagal</h3>
            <p className="mt-1.5 font-inter text-[13px] leading-relaxed text-mako">
              Pembayaran ditolak atau kedaluwarsa. Pesanan tidak diproses, silakan bayar ulang.
            </p>

            <button
              type="button"
              onClick={bayarUlang}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-zodiac px-4 py-3 font-jakarta text-xs font-bold text-white hover:brightness-125"
            >
              <RefreshCw size={14} />
              Bayar Ulang
            </button>
            <button
              type="button"
              onClick={onBatal}
              className="mt-2 w-full rounded-lg bg-zumthor px-4 py-2.5 font-jakarta text-xs font-bold text-zodiac hover:bg-pelorous/20"
            >
              Batalkan Pesanan
            </button>
          </div>
        )}
      </Modal>

      {/* Panel simulasi, hanya untuk demo tanpa Midtrans. Hapus saat terhubung. */}
      {status === 'menunggu' && SIMULASI_PEMBAYARAN && (
        <div
          style={{ position: 'fixed', left: '50%', bottom: 16, transform: 'translateX(-50%)', zIndex: 70 }}
          className="flex flex-wrap items-center justify-center gap-2 rounded-xl border border-dashed border-pelorous bg-white px-3 py-2 shadow-xl"
        >
          <span className="font-jakarta text-[10px] font-bold uppercase text-pelorous">
            Simulasi Midtrans
          </span>
          <button
            type="button"
            onClick={terima}
            className="rounded-md bg-chateau px-3 py-1.5 font-jakarta text-[11px] font-bold text-white hover:brightness-110"
          >
            Pembayaran Diterima
          </button>
          <button
            type="button"
            onClick={tolak}
            className="rounded-md bg-thunderbird px-3 py-1.5 font-jakarta text-[11px] font-bold text-white hover:brightness-110"
          >
            Pembayaran Gagal
          </button>
        </div>
      )}
    </>
  )
}