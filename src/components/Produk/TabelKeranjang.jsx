import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Trash2, ArrowLeft, ShieldCheck, Clock } from 'lucide-react'
import { useKeranjang } from '../../context/KeranjangContext'
import { cariProduk } from '../../data/produk'
import { cekStok, kgMaksimal, isMarinasi, LAMA_PO_HARI, KELIPATAN_KG } from '../../data/stok'
import { rupiah } from '../../utils/format'
import InputJumlah from './InputJumlah'
import PopupStok from './PopupStok'

// Lima kolom: produk | harga | jumlah | subtotal | tombol hapus
const kolom = 'md:grid-cols-[minmax(0,2.4fr)_1fr_1.2fr_1fr_auto]'

export default function TabelKeranjang() {
  const { items, ubahKg, hapus } = useKeranjang()
  const [masalahStok, setMasalahStok] = useState(null)

  // Mengubah berat satu item. Stok dicek bersama item lain (segar + marinasi satu stok).
  // Kalau melebihi stok: tampilkan pop-up dan berat dibatasi ke jumlah maksimal.
  function ubah(item, n) {
    const lain = items.filter((i) => i.id !== item.id).map(({ slug, kg }) => ({ slug, kg }))
    const hasil = cekStok([...lain, { slug: item.slug, kg: n }])
    if (hasil.valid) {
      ubahKg(item.id, n)
      return
    }
    setMasalahStok(hasil.masalah)
    if (!hasil.masalah[0].produkHabis) ubahKg(item.id, kgMaksimal(item.slug, lain))
  }

  return (
    <div className="rounded-2xl bg-white shadow-sm">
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
        if (!produk) return null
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
                {isMarinasi(item.slug) && (
                  <span className="mt-1 inline-flex items-center gap-1 rounded bg-pelorous/15 px-1.5 py-0.5 font-jakarta text-[9px] font-bold text-pelorous">
                    <Clock size={10} />
                    Pre-Order {LAMA_PO_HARI} Hari
                  </span>
                )}
              </div>
            </div>

            <p className="font-jakarta text-xs font-bold text-zodiac md:text-center">
              {rupiah(item.hargaPerKg)}
              <span className="block font-inter text-[9px] font-normal text-mako">per KG</span>
            </p>

            <div className="w-fit rounded-full bg-zumthor px-2 py-1 md:mx-auto">
              <InputJumlah
                nilai={item.kg}
                onUbah={(n) => ubah(item, n)}
                satuan="KG"
                kecil
                desimal
                langkah={KELIPATAN_KG}
                max={500}
                label={`berat ${produk.nama}`}
              />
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

      {masalahStok && <PopupStok masalah={masalahStok} onTutup={() => setMasalahStok(null)} />}
    </div>
  )
}