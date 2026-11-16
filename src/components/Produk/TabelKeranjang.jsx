import { Link } from 'react-router-dom'
import { Minus, Plus, Trash2, ArrowLeft, ShieldCheck } from 'lucide-react'
import { useKeranjang } from '../../context/KeranjangContext'
import { cariProduk } from '../../data/produk'
import { rupiah } from '../../utils/format'

const kolom = 'md:grid-cols-[minmax(0,2.4fr)_1fr_1.2fr_1fr_auto]'

const tombolStepper =
  'flex h-6 w-6 items-center justify-center rounded-full text-zodiac hover:bg-white'

export default function TabelKeranjang() {
  const { items, ubahKg, hapus } = useKeranjang()

  return (
    <div className="rounded-2xl bg-white shadow-sm">
      {/* Judul kolom (hanya tampil di layar lebar) */}
      <div
        className={`hidden gap-4 border-b border-zumthor px-5 py-3 font-jakarta text-[10px] font-bold text-mako md:grid ${kolom}`}
      >
        <span>Item Produk Nila</span>
        <span className="text-center">Harga / KG</span>
        <span className="text-center">Jumlah Berat</span>
        <span className="text-right">Subtotal</span>
        <span className="w-7" />
      </div>

      {items.length === 0 && (
        <p className="px-5 py-10 text-center font-inter text-sm text-mako">
          Keranjang Anda masih kosong.
        </p>
      )}

      {items.map((item) => {
        const produk = cariProduk(item.slug)
        return (
          <div
            key={item.id}
            className={`grid items-center gap-4 border-b border-zumthor px-5 py-4 ${kolom}`}
          >
            <div className="flex items-center gap-3">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg">
                <img src={produk.image} alt={produk.nama} className="h-full w-full object-cover" />
                {produk.kategori === 'fresh' && (
                  <span className="absolute bottom-0 left-0 rounded-tr bg-zodiac px-1.5 py-0.5 font-jakarta text-[8px] font-bold text-white">
                    Fresh
                  </span>
                )}
              </div>
              <div>
                <p className="font-jakarta text-sm font-bold text-zodiac">{produk.nama}</p>
                <p className="font-inter text-[10px] text-mako">Varian: {item.varian}</p>
              </div>
            </div>

            <p className="font-jakarta text-xs font-bold text-zodiac md:text-center">
              {rupiah(item.hargaPerKg)}
              <span className="block font-inter text-[9px] font-normal text-mako">per KG</span>
            </p>

            <div className="flex items-center gap-2 rounded-full bg-zumthor px-2 py-1 md:mx-auto">
              <button
                aria-label="Kurangi berat"
                onClick={() => ubahKg(item.id, item.kg - 1)}
                className={tombolStepper}
              >
                <Minus size={12} />
              </button>
              <span className="min-w-8 text-center font-jakarta text-xs font-bold text-zodiac">
                {item.kg} KG
              </span>
              <button
                aria-label="Tambah berat"
                onClick={() => ubahKg(item.id, item.kg + 1)}
                className={tombolStepper}
              >
                <Plus size={12} />
              </button>
            </div>

            <p className="font-jakarta text-sm font-extrabold text-zodiac md:text-right">
              {rupiah(item.hargaPerKg * item.kg)}
            </p>

            <button
              aria-label="Hapus dari keranjang"
              onClick={() => hapus(item.id)}
              className="flex h-7 w-7 items-center justify-center rounded-md bg-thunderbird/10 text-thunderbird hover:bg-thunderbird/20"
            >
              <Trash2 size={13} />
            </button>
          </div>
        )
      })}

      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3">
        <Link
          to="/produk"
          className="flex items-center gap-1.5 font-jakarta text-[11px] font-bold text-pelorous hover:underline"
        >
          <ArrowLeft size={13} />
          Tambah Varian Nila Lain
        </Link>
        <span className="flex items-center gap-1.5 font-inter text-[10px] font-medium text-mako">
          <ShieldCheck size={13} className="text-chateau" />
          Bobot Ditimbang Tepat Sebelum Dikirim
        </span>
      </div>
    </div>
  )
}