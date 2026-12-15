import { Clock, Info } from 'lucide-react'

// Tampil bila pesanan belum dibayar atau pembayarannya gagal
export default function BannerBayar({ statusBayar, onBayar }) {
  const gagal = statusBayar === 'gagal'

  return (
    <div
      className={`mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl p-4 ${
        gagal ? 'bg-thunderbird/10' : 'bg-pelorous/10'
      }`}
    >
      <div className="flex items-start gap-2.5">
        {gagal ? (
          <Info size={16} className="mt-0.5 shrink-0 text-thunderbird" />
        ) : (
          <Clock size={16} className="mt-0.5 shrink-0 text-pelorous" />
        )}
        <div>
          <p className="font-jakarta text-xs font-bold text-zodiac">
            {gagal ? 'Pembayaran gagal atau kedaluwarsa' : 'Menunggu pembayaran'}
          </p>
          <p className="mt-0.5 font-inter text-[10px] leading-relaxed text-mako">
            Pesanan baru diproses setelah pembayaran lunas.
          </p>
        </div>
      </div>
      <button
        onClick={onBayar}
        className="rounded-lg bg-zodiac px-5 py-2.5 font-jakarta text-xs font-bold text-white hover:brightness-125"
      >
        {gagal ? 'Bayar Ulang' : 'Bayar Sekarang'}
      </button>
    </div>
  )
}