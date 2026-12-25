import { useState } from 'react'
import { LayoutGrid, Fish, ChefHat } from 'lucide-react'
import { daftarProduk } from '../../data/produk'
import FilterBar from './FilterBar'
import KartuProduk from './KartuProduk'

const kategoriDasar = [
  { id: 'semua', label: 'Semua Produk', icon: LayoutGrid },
  { id: 'fresh', label: 'Nila Fresh Segar', icon: Fish },
  { id: 'marinasi', label: 'Nila Marinasi', icon: ChefHat },
]

export default function KatalogProduk() {
  const [search, setSearch] = useState('')
  const [kategori, setKategori] = useState('semua')
  const [urutan, setUrutan] = useState('rekomendasi')

  // Produk yang dihapus admin tidak ditampilkan
  const katalog = daftarProduk.filter((p) => !p.dihapus)

  const kategoriList = kategoriDasar.map((k) => ({
    ...k,
    jumlah:
      k.id === 'semua'
        ? katalog.length
        : katalog.filter((p) => p.kategori === k.id).length,
  }))

  const tampil = katalog
    .filter((p) => kategori === 'semua' || p.kategori === kategori)
    .filter((p) => `${p.nama} ${p.deskripsi}`.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (urutan === 'termurah') return a.harga - b.harga
      if (urutan === 'termahal') return b.harga - a.harga
      return 0
    })

  return (
    <section className="px-4 pb-10 md:px-8">
      <div className="mx-auto max-w-7xl">
        <FilterBar
          search={search}
          onSearch={setSearch}
          kategoriList={kategoriList}
          kategori={kategori}
          onKategori={setKategori}
          urutan={urutan}
          onUrutan={setUrutan}
          jumlah={tampil.length}
        />

        {tampil.length > 0 ? (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {tampil.map((p) => (
              <KartuProduk key={p.slug} produk={p} />
            ))}
          </div>
        ) : (
          <p className="mt-10 text-center font-inter text-sm text-mako">
            Produk yang dicari tidak ditemukan.
          </p>
        )}
      </div>
    </section>
  )
}