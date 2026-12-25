import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Info, Copy, Check } from 'lucide-react'
import { usePesanan } from '../../context/PesananContext'
import { cariProduk } from '../../data/produk'
import { totalPesanan } from '../../data/pesanan'
import { rupiah, tanggalPanjang, fmtKg } from '../../utils/format'
import { daftarTahap, tahapDariStatus } from '../../utils/statusPesanan'
import Linimasa from './Linimasa'
import StatusGanda from './StatusGanda'
import BannerBayar from './BannerBayar'
import PembayaranQris from '../Checkout/PembayaranQris'
import CatatanPreorder from '../Produk/CatatanPreorder'

export default function HasilPelacakan({ pesanan }) {
  const navigate = useNavigate()
  const { perbaruiPesanan } = usePesanan()
  const [bayar, setBayar] = useState(false)
  const [tersalin, setTersalin] = useState(false)

  const {
    kode, dibuat, status, statusBayar, metodeTerima, isPreorder,
    estimasi, estimasiJam, items, ongkir, jam, penerima,
  } = pesanan

  const total = totalPesanan(pesanan)
  const subtotal = total - ongkir
  const batal = status === 'dibatalkan'
  const perluBayar = !batal && (statusBayar === 'belum_dibayar' || statusBayar === 'gagal')

  function salinId() {
    navigator.clipboard?.writeText(kode)
    setTersalin(true)
    setTimeout(() => setTersalin(false), 1500)
  }

  return (
    <section className="rounded-2xl bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-jakarta text-[11px] font-bold uppercase tracking-wide text-mako">
            ID Pesanan
          </p>
          <h2 className="flex flex-wrap items-center gap-3 font-jakarta text-3xl font-extrabold tracking-wide text-zodiac">
            {kode}
            <button
              type="button"
              onClick={salinId}
              className="flex items-center gap-1.5 rounded-md bg-zumthor px-2.5 py-1 font-jakarta text-[11px] font-bold tracking-normal text-zodiac hover:bg-pelorous/20"
            >
              {tersalin ? <Check size={12} /> : <Copy size={12} />}
              {tersalin ? 'Tersalin' : 'Salin ID'}
            </button>
          </h2>
          <p className="mt-1 font-inter text-[11px] text-mako">
            Dibuat pada {tanggalPanjang(dibuat)} • {batal ? 'Pesanan dibatalkan' : estimasi}
          </p>
        </div>
        <div className="text-right">
          <p className="font-inter text-[10px] text-mako">Total</p>
          <p className="font-jakarta text-xl font-extrabold text-zodiac">{rupiah(total)}</p>
        </div>
      </div>

      <StatusGanda status={status} metodeTerima={metodeTerima} statusBayar={statusBayar} />

      {isPreorder === true && <CatatanPreorder className="mt-4" />}

      {perluBayar && <BannerBayar statusBayar={statusBayar} onBayar={() => setBayar(true)} />}

      <p className="mt-6 font-jakarta text-[9px] font-bold uppercase tracking-wide text-mako">
        Detail Hasil Panen (Logistik Berpendingin)
      </p>
      <div className="mt-2 space-y-2">
        {items.map((item) => {
          const produk = cariProduk(item.slug)
          return (
            <div key={`${item.slug}-${item.varian}`} className="flex items-center gap-3 rounded-xl bg-zumthor/70 p-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white font-jakarta text-[10px] font-extrabold text-zodiac">
                {fmtKg(item.kg)}kg
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-jakarta text-xs font-bold text-zodiac">{produk?.nama ?? item.slug}</p>
                <p className="font-inter text-[9px] text-mako">{item.varian}</p>
              </div>
              <p className="font-jakarta text-xs font-bold text-zodiac">{rupiah(item.hargaPerKg * item.kg)}</p>
            </div>
          )
        })}
      </div>

      <dl className="mt-3 space-y-1.5 rounded-xl bg-zumthor/70 p-3 font-inter text-[10px] text-mako">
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
        <div className="flex justify-between border-t border-white pt-1.5">
          <dt className="font-jakarta font-bold text-zodiac">Total</dt>
          <dd className="font-jakarta font-extrabold text-zodiac">{rupiah(total)}</dd>
        </div>
      </dl>

      <p className="mt-6 font-jakarta text-[9px] font-bold uppercase tracking-wide text-mako">
        Informasi Penerimaan
      </p>
      <dl className="mt-2 space-y-1.5 font-inter text-[10px] text-mako">
        <div className="flex gap-2">
          <dt className="w-24 shrink-0">Metode</dt>
          <dd className="font-semibold text-zodiac">
            {metodeTerima === 'diantar' ? 'Diantar' : 'Ambil Sendiri di Tambak'}
          </dd>
        </div>
        <div className="flex gap-2">
          <dt className="w-24 shrink-0">Penerima</dt>
          <dd className="font-semibold text-zodiac">{penerima.nama}</dd>
        </div>
        <div className="flex gap-2">
          <dt className="w-24 shrink-0">Tujuan</dt>
          <dd className="font-semibold text-zodiac">{penerima.alamat}</dd>
        </div>
      </dl>

      <p className="mt-6 font-jakarta text-[9px] font-bold uppercase tracking-wide text-mako">
        Linimasa Pelacakan Real-Time
      </p>
      <div className="mt-3">
        {batal ? (
          <div className="flex items-start gap-2.5 rounded-xl bg-thunderbird/10 p-4">
            <Info size={16} className="mt-0.5 shrink-0 text-thunderbird" />
            <div>
              <p className="font-jakarta text-xs font-bold text-thunderbird">Pesanan dibatalkan</p>
              <p className="mt-0.5 font-inter text-[10px] leading-relaxed text-mako">
                Pesanan ini tidak diproses lebih lanjut. Hubungi pusat bantuan bila ada pertanyaan.
              </p>
            </div>
          </div>
        ) : (
          <Linimasa
            langkah={daftarTahap(metodeTerima, statusBayar)}
            tahap={tahapDariStatus(status)}
            jam={jam}
            estimasiJam={estimasiJam}
          />
        )}
      </div>

      {bayar && (
        <PembayaranQris
          kode={kode}
          total={total}
          isPreorder={isPreorder === true}
          metodeTerima={metodeTerima}
          onLunas={(dataLunas) => perbaruiPesanan(kode, dataLunas)}
          onGagal={() => perbaruiPesanan(kode, { statusBayar: 'gagal' })}
          onPantau={() => setBayar(false)}
          onTutup={() => setBayar(false)}
          onBatal={() => navigate('/produk')}
        />
      )}
    </section>
  )
}