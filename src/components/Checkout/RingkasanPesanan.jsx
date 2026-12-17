import { Info, QrCode, ShoppingBag, ArrowRight, Lock, Clock } from 'lucide-react'
import { cariProduk } from '../../data/produk'
import { isMarinasi, LAMA_PO_HARI } from '../../data/stok'
import { rupiah, fmtKg } from '../../utils/format'
import CatatanPreorder from '../Produk/CatatanPreorder'

export default function RingkasanPesanan({
  items, kgTotal, subtotal, ongkir, ketOngkir, total, sedangBuat, preorder,
}) {
  return (
    <aside className="rounded-2xl bg-white p-5 shadow-sm lg:sticky lg:top-24">
      <p className="font-jakarta text-[9px] font-bold uppercase tracking-wide text-mako">
        Faktur Instan
      </p>
      <h2 className="font-jakarta text-lg font-extrabold text-zodiac">Ringkasan Pesanan</h2>

      <div className="mt-4 space-y-2">
        {items.map((item) => {
          const produk = cariProduk(item.slug)
          return (
            <div key={item.id} className="flex items-center gap-3 rounded-xl bg-zumthor/70 p-2.5">
              <img src={produk.image} alt="" className="h-10 w-10 shrink-0 rounded-md object-cover" />
              <div className="min-w-0 flex-1">
                <p className="truncate font-jakarta text-[11px] font-bold text-zodiac">{produk.nama}</p>
                <p className="font-inter text-[10px] text-mako">
                  {fmtKg(item.kg)} KG @ {rupiah(item.hargaPerKg)}
                </p>
                <p className="truncate font-inter text-[10px] text-pelorous">✓ {item.varian}</p>
                {isMarinasi(item.slug) && (
                  <span className="mt-0.5 inline-flex items-center gap-1 rounded bg-pelorous/15 px-1.5 py-0.5 font-jakarta text-[9px] font-bold text-pelorous">
                    <Clock size={9} />
                    Pre-Order {LAMA_PO_HARI} Hari
                  </span>
                )}
              </div>
              <p className="font-jakarta text-[11px] font-bold text-zodiac">
                {rupiah(item.hargaPerKg * item.kg)}
              </p>
            </div>
          )
        })}
      </div>

      {preorder && <CatatanPreorder className="mt-3" />}

      <dl className="mt-4 space-y-2 rounded-xl bg-zumthor/70 p-3 font-inter text-[11px] text-mako">
        <div className="flex justify-between">
          <dt>Subtotal Produk ({fmtKg(kgTotal)} KG)</dt>
          <dd className="font-jakarta font-bold text-zodiac">{rupiah(subtotal)}</dd>
        </div>
        <div>
          <div className="flex justify-between">
            <dt className="flex items-center gap-1">
              Ongkos Kirim <Info size={11} className="text-pelorous" />
            </dt>
            <dd className="font-jakarta font-bold text-zodiac">
              {ongkir === null ? '-' : rupiah(ongkir)}
            </dd>
          </div>
          <p className="mt-0.5 text-[10px] text-mako">{ketOngkir}</p>
        </div>
        <div className="flex items-end justify-between border-t border-white pt-2">
          <div>
            <dt className="font-jakarta text-[9px] font-bold uppercase text-mako">Total Tagihan Akhir</dt>
            <dd className="font-jakarta text-2xl font-extrabold text-zodiac">{rupiah(total)}</dd>
          </div>
          <span className="text-right text-[9px]">
            {ongkir === null ? 'Belum termasuk ongkir' : 'Sudah Termasuk PPN'}
          </span>
        </div>
      </dl>

      <p className="mt-5 font-jakarta text-xs font-bold text-zodiac">Metode Pembayaran</p>

      <div className="mt-3 flex items-center gap-3 rounded-xl bg-zumthor p-3 ring-1 ring-pelorous">
        <span className="block flex-1">
          <span className="flex flex-wrap items-center gap-2">
            <span className="font-jakarta text-[11px] font-bold text-zodiac">QRIS / Instant Payment</span>
            <span className="rounded bg-chateau px-1.5 py-0.5 font-jakarta text-[8px] font-bold text-white">
              Otomatis 1 Menit
            </span>
          </span>
          <span className="block font-inter text-[10px] text-mako">BCA, Mandiri, GoPay, OVO, ShopeePay</span>
        </span>
        <QrCode size={18} className="shrink-0 text-pelorous" />
      </div>

      <button
        type="submit"
        disabled={sedangBuat}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-zodiac px-4 py-3 font-jakarta text-xs font-bold text-white shadow-lg hover:brightness-125 disabled:opacity-70"
      >
        <ShoppingBag size={15} />
        Buat Pesanan
        <ArrowRight size={14} />
      </button>
      <p className="mt-3 flex items-center justify-center gap-1.5 text-center font-inter text-[10px] text-mako">
        <Lock size={10} className="shrink-0" />
        Pesanan diproses setelah pembayaran terverifikasi otomatis.
      </p>
    </aside>
  )
}