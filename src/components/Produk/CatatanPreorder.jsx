import { Clock } from 'lucide-react'
import { LAMA_PO_HARI } from '../../data/stok'

// Catatan aturan Pre-Order, dipakai di Keranjang, Checkout, dan Lacak
export default function CatatanPreorder({ className = '' }) {
  return (
    <div className={`flex items-start gap-2 rounded-xl bg-pelorous/10 p-3 ${className}`}>
      <Clock size={15} className="mt-0.5 shrink-0 text-pelorous" />
      <p className="font-inter text-[12px] leading-relaxed text-zodiac">
        <span className="font-bold">Pesanan Pre-Order.</span> Varian marinasi wajib PO {LAMA_PO_HARI}{' '}
        hari setelah pembayaran lunas. Seluruh item dalam pesanan ini, termasuk ikan segar, dikirim
        bersamaan. Estimasi siap = {LAMA_PO_HARI} hari setelah lunas.
      </p>
    </div>
  )
}