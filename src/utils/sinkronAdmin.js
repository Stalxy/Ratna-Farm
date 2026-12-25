import { daftarProduk, cariProduk } from '../data/produk'
import { aturStok } from '../data/stok'
import { Package } from 'lucide-react'
import logo from '../assets/logo.png'

// Menerapkan data menu "Produk & Stok" admin ke katalog pelanggan.
// SEMENTARA: dipakai selama backend belum ada, data dibaca dari browser yang sama.
// Setelah backend tersambung, katalog memakai GET /api/produk dan file ini tidak dipakai.
export const KUNCI_PRODUK_ADMIN = 'ratna-farm-admin-produk'

// "Nila Asap", 6 -> "nila-asap-6"
export const buatSlug = (nama, id) =>
  `${nama.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}-${id}`

const slugProduk = (p) => p.slug || buatSlug(p.nama, p.id_produk)

export function terapkanProdukAdmin(daftarAdmin) {
  for (const p of daftarAdmin) {
    const slug = slugProduk(p)
    const marinasi = p.varian === 'MARINASI'
    const sumber = marinasi ? daftarAdmin.find((x) => x.id_produk === p.id_produk_sumber) : p

    let lokal = cariProduk(slug)
    if (!lokal) {
      lokal = {
        slug,
        image: logo,
        meta: { ikon: Package, teks: 'Dijual per kg' },
        highlight: [],
        hargaLabel: 'Harga per kg',
        satuan: '/ kg',
        varianKeranjang: marinasi ? 'Marinasi' : 'Ikan Segar',
      }
      daftarProduk.push(lokal)
    }

    lokal.imageAsli ??= lokal.image
    Object.assign(lokal, {
      nama: p.nama,
      kategori: p.kategori,
      varian: p.varian,
      harga: p.harga_per_kg,
      deskripsi: p.deskripsi,
      image: p.foto_url || lokal.imageAsli,
      status: p.status === 'AKTIF' ? 'tersedia' : 'restock',
      sumber: sumber ? slugProduk(sumber) : slug, // marinasi memakai stok produk segarnya
      dihapus: false,
    })
    if (lokal.detail) {
      lokal.detail.eceran = lokal.detail.eceran.map(({ kg }) => ({ kg, harga: kg * p.harga_per_kg }))
    }
    if (!marinasi) aturStok(slug, p.stok_kg ?? 0)
  }

  // Produk yang dihapus admin disembunyikan dari katalog, tetapi datanya tetap ada
  // supaya nama dan fotonya masih tampil di pesanan lama.
  const slugAdmin = new Set(daftarAdmin.map(slugProduk))
  for (const p of daftarProduk) if (!slugAdmin.has(p.slug)) p.dihapus = true
}

// Dipanggil di main.jsx sebelum website ditampilkan
export function muatProdukAdmin() {
  try {
    const daftar = JSON.parse(localStorage.getItem(KUNCI_PRODUK_ADMIN))
    if (Array.isArray(daftar)) terapkanProdukAdmin(daftar)
  } catch {
    // Data tersimpan tidak terbaca: katalog memakai data contoh
  }
}
