import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ShoppingBag, CircleCheck } from 'lucide-react'
import { useKeranjang } from '../../context/KeranjangContext'
import { cekStok, isMarinasi } from '../../data/stok'
import PopupStok from './PopupStok'

const statusInfo = {
  tersedia: { label: 'Tersedia', warna: 'bg-chateau', tombol: null },
  musiman: { label: 'Musiman / Habis', warna: 'bg-thunderbird', tombol: 'Stok Musiman Habis' },
  restock: { label: 'Sedang Restocking', warna: 'bg-thunderbird', tombol: 'Stok Habis' },
}

const tombolPesan =
  'flex items-center gap-2 rounded-lg bg-zodiac px-5 py-2.5 font-jakarta text-xs font-bold text-white hover:brightness-125'

export default function KartuProduk({ produk }) {
  const {
    slug, nama, image, status, label, meta, deskripsi,
    highlight = [], kuantitas, hargaLabel, harga, satuan,
  } = produk

  const tersedia = status === 'tersedia'
  const MetaIkon = meta.ikon
  const [dipilih, setDipilih] = useState(kuantitas?.[0])
  const [masalahStok, setMasalahStok] = useState(null)

  // Produk marinasi yang tersedia ditandai "Pre-Order" (menggantikan lencana "Tersedia")
  const preorder = tersedia && isMarinasi(slug)
  const info = preorder ? { label: 'Pre-Order', warna: 'bg-pelorous' } : statusInfo[status]

  const navigate = useNavigate()
  const { items, tambah } = useKeranjang()

  // Produk tanpa halaman Detail: cek stok, lalu masukkan 1 KG ke keranjang
  function pesanLangsung() {
    const hasil = cekStok([
      ...items.map(({ slug: s, kg }) => ({ slug: s, kg })),
      { slug, kg: 1 },
    ])
    if (!hasil.valid) {
      setMasalahStok(hasil.masalah)
      return
    }
    tambah({ id: slug, slug, varian: produk.varianKeranjang, hargaPerKg: harga, kg: 1 })
    navigate('/keranjang')
  }

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm">
      <div className="relative">
        <img
          src={image}
          alt={nama}
          className={`h-44 w-full object-cover ${tersedia ? '' : 'grayscale'}`}
        />
                {/* Bayangan gelap tipis di atas foto supaya label mudah dibaca */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-linear-to-b from-black/45 to-transparent" />
        <span
          className={`absolute left-3 top-3 rounded-full px-3 py-1 font-jakarta text-xs font-extrabold text-white shadow-lg ring-2 ring-white ${info.warna}`}
        >
          {info.label}
        </span>
        {label && (
          <span className="absolute right-3 top-3 rounded-full bg-zodiac px-3 py-1 font-jakarta text-xs font-extrabold text-white shadow-lg ring-2 ring-white">            {label}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-jakarta text-base font-extrabold text-zodiac">{nama}</h3>

        <p className="mt-1.5 flex items-center gap-1.5 font-inter text-[11px] font-medium text-zodiac">
          <MetaIkon size={13} className="shrink-0 text-pelorous" />
          {meta.teks}
        </p>

        <p className="mt-2 line-clamp-3 font-inter text-xs leading-relaxed text-mako">
          {deskripsi}
        </p>

        {highlight.length > 0 && (
          <div className="mt-3 space-y-1.5">
            {highlight.map((teks) => (
              <p
                key={teks}
                className="flex items-start gap-2 rounded-lg bg-zumthor/70 px-3 py-2 font-jakarta text-[11px] font-semibold text-zodiac"
              >
                <CircleCheck size={13} className="mt-0.5 shrink-0 text-pelorous" />
                {teks}
              </p>
            ))}
          </div>
        )}

        {kuantitas && (
          <div className="mt-3">
            <p className="font-jakarta text-[9px] font-bold uppercase tracking-wide text-mako">
              Pilih Kuantitas Cepat:
            </p>
            <div className="mt-1.5 grid grid-cols-4 gap-1.5">
              {kuantitas.map((k) => (
                <button
                  key={k}
                  onClick={() => setDipilih(k)}
                  className={`rounded-md py-1.5 font-jakarta text-[10px] font-bold ${
                    k === dipilih ? 'bg-zodiac text-white' : 'bg-zumthor text-zodiac'
                  }`}
                >
                  {k}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <div>
            <p className="font-jakarta text-[9px] font-bold uppercase tracking-wide text-mako">
              {hargaLabel}
            </p>
            <p>
              <span className="font-jakarta text-xl font-extrabold text-zodiac">
                Rp {harga.toLocaleString('id-ID')}
              </span>{' '}
              <span className="font-inter text-[10px] text-mako">{satuan}</span>
            </p>
          </div>

          {!tersedia ? (
            <button
              disabled
              className="cursor-not-allowed rounded-lg bg-zumthor px-4 py-2.5 font-jakarta text-[11px] font-bold text-mako"
            >
              {statusInfo[status].tombol}
            </button>
          ) : produk.detail ? (
            <Link to={`/produk/${slug}`} className={tombolPesan}>
              <ShoppingBag size={14} />
              Pesan
            </Link>
          ) : (
            <button onClick={pesanLangsung} className={tombolPesan}>
              <ShoppingBag size={14} />
              Pesan
            </button>
          )}
        </div>
      </div>

      {masalahStok && <PopupStok masalah={masalahStok} onTutup={() => setMasalahStok(null)} />}
    </article>
  )
}