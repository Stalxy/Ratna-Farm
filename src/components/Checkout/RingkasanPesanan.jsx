import { useState } from 'react'
import {
  Copy, Check, Info, QrCode, Landmark, Banknote,
  MessageCircle, ArrowRight, Lock, ShieldCheck, Scale,
} from 'lucide-react'
import { cariProduk } from '../../data/produk'
import { BANK } from '../../data/pembayaran'
import { rupiah } from '../../utils/format'

const metodeBayarList = [
  {
    id: 'qris',
    judul: 'QRIS / Instant Payment',
    badge: 'Otomatis 1 Menit',
    badgeKelas: 'bg-chateau text-white',
    teks: 'BCA, Mandiri, GoPay, OVO, ShopeePay',
    icon: QrCode,
  },
  {
    id: 'transfer',
    judul: 'Transfer Rekening Bank',
    badge: 'Manual Verif',
    badgeKelas: 'bg-zumthor text-zodiac',
    teks: `BCA ${BANK[0].rekening} a/n Ratna Farm`,
    icon: Landmark,
  },
  {
    id: 'tunai',
    judul: 'Bayar di Tempat (Tunai / EDC)',
    teks: 'Khusus ambil ke kolam',
    icon: Banknote,
  },
]

export default function RingkasanPesanan({
  kode, items, kgTotal, subtotal, ongkir, total, bayar, onBayar, bolehTunai,
}) {
  const [tersalin, setTersalin] = useState(false)

  function salinKode() {
    navigator.clipboard?.writeText(`#${kode}`)
    setTersalin(true)
    setTimeout(() => setTersalin(false), 1500)
  }

  return (
    <aside className="rounded-2xl bg-white p-5 shadow-sm lg:sticky lg:top-24">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-jakarta text-[9px] font-bold uppercase tracking-wide text-mako">
            Faktur Instan
          </p>
          <h2 className="font-jakarta text-lg font-extrabold text-zodiac">Ringkasan Pesanan</h2>
        </div>
        <button
          type="button"
          onClick={salinKode}
          className="flex items-center gap-1.5 rounded-md bg-zumthor px-2 py-1 font-jakarta text-[9px] font-bold text-zodiac"
        >
          ID: #{kode}
          {tersalin ? <Check size={11} /> : <Copy size={11} />}
        </button>
      </div>

      <div className="mt-4 space-y-2">
        {items.map((item) => {
          const produk = cariProduk(item.slug)
          return (
            <div key={item.id} className="flex items-center gap-3 rounded-xl bg-zumthor/70 p-2.5">
              <img src={produk.image} alt="" className="h-10 w-10 shrink-0 rounded-md object-cover" />
              <div className="min-w-0 flex-1">
                <p className="truncate font-jakarta text-[11px] font-bold text-zodiac">{produk.nama}</p>
                <p className="font-inter text-[9px] text-mako">
                  {item.kg.toFixed(1)} KG @ {rupiah(item.hargaPerKg)}
                </p>
                <p className="truncate font-inter text-[9px] text-pelorous">✓ {item.varian}</p>
              </div>
              <p className="font-jakarta text-[11px] font-bold text-zodiac">
                {rupiah(item.hargaPerKg * item.kg)}
              </p>
            </div>
          )
        })}
      </div>

      <dl className="mt-4 space-y-2 rounded-xl bg-zumthor/70 p-3 font-inter text-[10px] text-mako">
        <div className="flex justify-between">
          <dt>Subtotal Produk ({kgTotal.toFixed(1)} KG)</dt>
          <dd className="font-jakarta font-bold text-zodiac">{rupiah(subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="flex items-center gap-1">
            Ongkos Kirim <Info size={11} className="text-pelorous" />
          </dt>
          <dd className="font-jakarta font-bold text-zodiac">{rupiah(ongkir)}</dd>
        </div>
        <div className="flex items-end justify-between border-t border-white pt-2">
          <div>
            <dt className="font-jakarta text-[8px] font-bold uppercase text-mako">Total Tagihan Akhir</dt>
            <dd className="font-jakarta text-2xl font-extrabold text-zodiac">{rupiah(total)}</dd>
          </div>
          <span className="text-[8px]">Sudah Termasuk PPN</span>
        </div>
      </dl>

      <p className="mt-5 flex items-center gap-2 font-jakarta text-xs font-bold text-zodiac">
        <span className="rounded-full bg-zodiac px-2 py-0.5 text-[8px] font-bold uppercase text-white">
          Langkah 3
        </span>
        Pilih Metode Pembayaran:
      </p>

      <div className="mt-3 space-y-2">
        {metodeBayarList.map((m) => {
          const nonaktif = m.id === 'tunai' && !bolehTunai
          const aktif = bayar === m.id
          return (
            <label
              key={m.id}
              className={`flex items-center gap-3 rounded-xl p-3 ring-1 ${
                nonaktif ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'
              } ${aktif ? 'bg-zumthor ring-pelorous' : 'bg-white ring-zumthor'}`}
            >
              <input
                type="radio"
                name="bayar"
                checked={aktif}
                disabled={nonaktif}
                onChange={() => onBayar(m.id)}
                className="accent-zodiac"
              />
              <span className="block flex-1">
                <span className="flex flex-wrap items-center gap-2">
                  <span className="font-jakarta text-[11px] font-bold text-zodiac">{m.judul}</span>
                  {m.badge && (
                    <span className={`rounded px-1.5 py-0.5 font-jakarta text-[8px] font-bold ${m.badgeKelas}`}>
                      {m.badge}
                    </span>
                  )}
                </span>
                <span className="block font-inter text-[9px] text-mako">{m.teks}</span>
              </span>
              <m.icon size={18} className="shrink-0 text-pelorous" />
            </label>
          )
        })}
      </div>

      <button
        type="submit"
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-zodiac px-4 py-3 font-jakarta text-xs font-bold text-white shadow-lg hover:brightness-125"
      >
        <MessageCircle size={15} />
        Konfirmasi Pesanan via WhatsApp
        <ArrowRight size={14} />
      </button>
      <p className="mt-3 flex items-center justify-center gap-1.5 font-inter text-[9px] text-mako">
        <Lock size={10} />
        Pesanan diproses instan oleh Admin dalam 5 menit.
      </p>
      <div className="mt-3 flex justify-center gap-5 font-inter text-[9px] font-medium text-zodiac">
        <span className="flex items-center gap-1">
          <ShieldCheck size={11} className="text-pelorous" />
          100% Bebas Bau Lumpur
        </span>
        <span className="flex items-center gap-1">
          <Scale size={11} className="text-pelorous" />
          Jaminan Timbang Akurat
        </span>
      </div>
    </aside>
  )
}