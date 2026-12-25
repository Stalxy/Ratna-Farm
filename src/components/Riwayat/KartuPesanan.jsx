import { Link, useNavigate } from 'react-router-dom'
import { MessageCircle, Clock, RotateCcw, Radar, CreditCard } from 'lucide-react'
import { useKeranjang } from '../../context/KeranjangContext'
import { cariProduk } from '../../data/produk'
import { totalPesanan } from '../../data/pesanan'
import { WA_LINK } from '../../data/kontak'
import { rupiah, fmtKg, tanggalJam } from '../../utils/format'
import { GAYA_BAYAR, labelStatus } from '../../utils/statusPesanan'

export default function KartuPesanan({ pesanan }) {
  const navigate = useNavigate()
  const { tambah } = useKeranjang()
  const { kode, dibuat, status, statusBayar, metodeTerima, items, ongkir, isPreorder } = pesanan

  const total = totalPesanan(pesanan)
  const subtotal = total - ongkir
  const bayar = GAYA_BAYAR[statusBayar] ?? { label: statusBayar, kelas: 'bg-white/20 text-white' }
  const perluBayar = status !== 'dibatalkan' && (statusBayar === 'belum_dibayar' || statusBayar === 'gagal')

  // Beli Lagi: semua item dimasukkan ke keranjang dengan harga terbaru, lalu buka Keranjang.
  // Stok dicek ulang saat Buat Pesanan.
  function beliLagi() {
    items.forEach((i) => {
      const produk = cariProduk(i.slug)
      if (!produk) return // produk sudah dihapus
      tambah({ id: i.slug, slug: i.slug, varian: i.varian, hargaPerKg: produk.harga, kg: i.kg })
    })
    navigate('/keranjang')
  }

  const linkWa = `${WA_LINK}?text=${encodeURIComponent(`Halo Ratna Farm, saya ingin bertanya tentang pesanan ${kode}.`)}`

  return (
    <article className="overflow-hidden rounded-2xl bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 bg-zodiac px-5 py-3 text-white">
        <div>
          <p className="font-jakarta text-lg font-extrabold tracking-wide">#{kode}</p>
          <p className="font-inter text-[11px] text-white/80">{tanggalJam(dibuat)}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {isPreorder === true && (
            <span className="inline-flex items-center gap-1 rounded bg-pelorous px-2 py-1 font-jakarta text-[10px] font-bold text-white">
              <Clock size={10} />
              Pre-Order
            </span>
          )}
          <span className={`rounded px-2 py-1 font-jakarta text-[10px] font-bold ${bayar.kelas}`}>
            QRIS - {bayar.label}
          </span>
          <span className="rounded bg-white px-2 py-1 font-jakarta text-[10px] font-bold text-zodiac">
            {labelStatus(status, metodeTerima)}
          </span>
        </div>
      </div>

      <div className="grid gap-5 p-5 md:grid-cols-[minmax(0,1fr)_240px]">
        <div className="space-y-3">
          {items.map((item) => {
            const produk = cariProduk(item.slug)
            if (!produk) return null
            return (
              <div key={`${item.slug}-${item.varian}`} className="flex items-center gap-3">
                <img src={produk.image} alt="" className="h-14 w-14 shrink-0 rounded-lg object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="font-jakarta text-sm font-bold text-zodiac">
                    {fmtKg(item.kg)} KG {produk.nama}
                  </p>
                  <p className="font-inter text-[11px] text-mako">
                    {fmtKg(item.kg)} x {rupiah(item.hargaPerKg)} / KG
                  </p>
                  <p className="font-inter text-[10px] text-pelorous">{item.varian}</p>
                </div>
                <p className="font-jakarta text-sm font-bold text-zodiac">
                  {rupiah(item.hargaPerKg * item.kg)}
                </p>
              </div>
            )
          })}
        </div>

        <div className="rounded-xl bg-zumthor/60 p-4">
          <dl className="space-y-1.5 font-inter text-[11px] text-mako">
            <div className="flex justify-between">
              <dt>Subtotal Produk</dt>
              <dd className="font-jakarta font-bold text-zodiac">{rupiah(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt>Ongkos Kirim</dt>
              <dd className="font-jakarta font-bold text-zodiac">
                {metodeTerima === 'ambil' ? 'Gratis' : rupiah(ongkir)}
              </dd>
            </div>
          </dl>
          <p className="mt-2 font-jakarta text-[9px] font-bold uppercase text-mako">Total Pembayaran</p>
          <p className="font-jakarta text-2xl font-extrabold text-zodiac">{rupiah(total)}</p>

          <div className="mt-3 grid gap-2">
            <Link
              to={`/lacak-pesanan?kode=${kode}`}
              className="flex items-center justify-center gap-2 rounded-lg bg-zodiac px-3 py-2 font-jakarta text-[11px] font-bold text-white hover:brightness-125"
            >
              <Radar size={13} />
              Lacak Pesanan
            </Link>
            {perluBayar && (
              <Link
                to={`/lacak-pesanan?kode=${kode}`}
                className="flex items-center justify-center gap-2 rounded-lg bg-pelorous px-3 py-2 font-jakarta text-[11px] font-bold text-white hover:brightness-110"
              >
                <CreditCard size={13} />
                {statusBayar === 'gagal' ? 'Bayar Ulang' : 'Bayar Sekarang'}
              </Link>
            )}
            <a
              href={linkWa}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 rounded-lg bg-chateau px-3 py-2 font-jakarta text-[11px] font-bold text-white hover:brightness-110"
            >
              <MessageCircle size={13} />
              Chat WA Admin
            </a>
            {status === 'selesai' && (
              <button
                type="button"
                onClick={beliLagi}
                className="flex items-center justify-center gap-2 rounded-lg bg-white px-3 py-2 font-jakarta text-[11px] font-bold text-zodiac ring-1 ring-zumthor hover:bg-pelorous/10"
              >
                <RotateCcw size={13} />
                Beli Lagi
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}