import { cariProduk } from '../../data/produk'
import { STATUS_LABEL, totalPesanan } from '../../data/pesanan'
import { rupiah, tanggalPanjang } from '../../utils/format'
import Linimasa from './Linimasa'

export default function HasilPelacakan({ pesanan }) {
  const { kode, dibuat, status, estimasi, items, tahap, jam, estimasiJam } = pesanan

  return (
    <section className="rounded-2xl bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="flex flex-wrap items-center gap-2 font-jakarta text-xl font-extrabold text-zodiac">
            Pesanan #{kode}
            <span className="rounded bg-pelorous/15 px-2 py-0.5 font-jakarta text-[9px] font-bold text-pelorous">
              {STATUS_LABEL[status]}
            </span>
          </h2>
          <p className="mt-1 font-inter text-[10px] text-mako">
            Dibuat pada {tanggalPanjang(dibuat)} • {estimasi}
          </p>
        </div>
        <div className="text-right">
          <p className="font-inter text-[9px] text-mako">Total</p>
          <p className="font-jakarta text-lg font-extrabold text-zodiac">{rupiah(totalPesanan(pesanan))}</p>
        </div>
      </div>

      <p className="mt-6 font-jakarta text-[9px] font-bold uppercase tracking-wide text-mako">
        Detail Hasil Panen (Logistik Berpendingin)
      </p>
      <div className="mt-2 space-y-2">
        {items.map((item) => {
          const produk = cariProduk(item.slug)
          return (
            <div key={`${item.slug}-${item.varian}`} className="flex items-center gap-3 rounded-xl bg-zumthor/70 p-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white font-jakarta text-[10px] font-extrabold text-zodiac">
                {item.kg}kg
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-jakarta text-xs font-bold text-zodiac">{produk.nama}</p>
                <p className="font-inter text-[9px] text-mako">{item.varian}</p>
              </div>
              <p className="font-jakarta text-xs font-bold text-zodiac">{rupiah(item.hargaPerKg * item.kg)}</p>
            </div>
          )
        })}
      </div>

      <p className="mt-6 font-jakarta text-[9px] font-bold uppercase tracking-wide text-mako">
        Linimasa Pelacakan Real-Time
      </p>
      <div className="mt-3">
        <Linimasa tahap={tahap} jam={jam} estimasiJam={estimasiJam} />
      </div>
    </section>
  )
}