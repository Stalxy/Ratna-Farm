import { Link } from 'react-router-dom'
import { ArrowRight, Info, CircleCheck, MessageCircle } from 'lucide-react'
import { useKeranjang } from '../../context/KeranjangContext'
import { adaPreorder } from '../../data/stok'
import { rupiah } from '../../utils/format'
import { WA_LINK } from '../../data/kontak'
import CatatanPreorder from './CatatanPreorder'

const jaminan = ['Tanpa Wajib Bikin Akun', 'Bebas Bau Tanah', 'Panen Langsung']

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

        <ul className="mt-4 flex flex-wrap justify-center gap-x-4 gap-y-1">
          {jaminan.map((j) => (
            <li key={j} className="flex items-center gap-1 font-inter text-[9px] font-medium text-zodiac">
              <CircleCheck size={11} className="text-pelorous" />
              {j}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-chateau text-white">
          <MessageCircle size={16} />
        </span>
        <div className="flex-1">
          <p className="font-jakarta text-xs font-bold text-zodiac">Pesan Skala Besar &gt;50 KG?</p>
          <p className="font-inter text-[10px] text-mako">Dapatkan diskon mitra / resto</p>
        </div>
        <a
          href={WA_LINK}
          target="_blank"
          rel="noreferrer"
          className="rounded-lg bg-chateau px-3 py-1.5 font-jakarta text-[10px] font-bold text-white hover:brightness-110"
        >
          WhatsApp
        </a>
      </div>
    </aside>
  )
}