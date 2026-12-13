import { ShoppingCart, CreditCard } from 'lucide-react'
import { rupiah } from '../../utils/format'
import InputJumlah from './InputJumlah'

export default function EstimasiTotal({
  total, perKg, ringkasan, jumlah, onJumlah, onTambah, onBeli,
}) {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm">
      <p className="font-jakarta text-[9px] font-bold uppercase tracking-wide text-mako">
        Estimasi Total Pembayaran
      </p>

      <div className="mt-1 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p>
            <span className="font-jakarta text-3xl font-extrabold text-zodiac">{rupiah(total)}</span>{' '}
            <span className="font-inter text-[11px] font-semibold text-pelorous">
              ({rupiah(perKg)} / kg)
            </span>
          </p>
          <p className="mt-1 font-inter text-[10px] text-mako">{ringkasan}</p>
        </div>

        <div className="flex items-center gap-3">
          <span className="font-jakarta text-[10px] font-bold text-zodiac">Jumlah Paket:</span>
          <InputJumlah nilai={jumlah} onUbah={onJumlah} max={99} label="jumlah paket" />
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <button
          onClick={onTambah}
          className="flex items-center justify-center gap-2 rounded-lg bg-zodiac px-4 py-3 font-jakarta text-xs font-bold text-white hover:brightness-125"
        >
          <ShoppingCart size={14} />
          Tambah Ke Keranjang
        </button>
        <button
          onClick={onBeli}
          className="flex items-center justify-center gap-2 rounded-lg bg-zodiac px-4 py-3 font-jakarta text-xs font-bold text-white hover:brightness-125"
        >
          <CreditCard size={14} />
          Beli Langsung / Checkout
        </button>
      </div>
    </div>
  )
}