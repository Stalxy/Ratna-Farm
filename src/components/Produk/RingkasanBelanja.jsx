import { Link } from 'react-router-dom'
import { ArrowRight, Info } from 'lucide-react'
import { useKeranjang } from '../../context/KeranjangContext'
import { adaPreorder } from '../../data/stok'
import { rupiah } from '../../utils/format'
import CatatanPreorder from './CatatanPreorder'

export default function RingkasanBelanja() {
  const { items, subtotal } = useKeranjang()
  const kosong = items.length === 0

  return (
    <aside className="space-y-4">
      <div className="rounded-2xl bg-white p-5 shadow-sm">
        <h2 className="font-jakarta text-lg font-extrabold text-zodiac">Ringkasan Belanja</h2>

        <dl className="mt-5 space-y-3 font-inter text-xs text-mako">
          <div className="flex justify-between">
            <dt>Subtotal Produk Nila</dt>
            <dd className="font-jakarta font-bold text-zodiac">{rupiah(subtotal)}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="flex items-center gap-1">
              Ongkos Kirim
              <Info size={12} className="text-pelorous" />
            </dt>
            <dd className="text-right text-[11px] text-mako">Dihitung saat checkout (sesuai jarak)</dd>
          </div>
        </dl>

        <div className="mt-5 flex items-end justify-between gap-3 border-t border-zumthor pt-5">
          <span className="font-jakarta text-xs font-bold text-zodiac">Estimasi Total</span>
          <span className="font-jakarta text-3xl font-extrabold text-zodiac">{rupiah(subtotal)}</span>
        </div>
        <p className="mt-1 text-right font-inter text-[10px] text-mako">Belum termasuk ongkos kirim</p>

        {adaPreorder(items) && <CatatanPreorder className="mt-4" />}

        {kosong ? (
          <span className="mt-5 flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-zumthor px-4 py-3 font-jakarta text-xs font-bold text-mako">
            Lanjut ke Checkout Pesanan
          </span>
        ) : (
          <Link
            to="/checkout"
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-zodiac px-4 py-3 font-jakarta text-xs font-bold text-white hover:brightness-125"
          >
            Lanjut ke Checkout Pesanan
            <ArrowRight size={14} />
          </Link>
        )}
      </div>
    </aside>
  )
}