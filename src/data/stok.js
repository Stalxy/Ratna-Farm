import { cariProduk } from './produk'
import { bulat2 } from '../utils/format'

// Lama Pre-Order untuk varian marinasi (hari, dihitung setelah LUNAS)
export const LAMA_PO_HARI = 1

// Batas jumlah pesanan per produk (kg). Boleh desimal, mis. 2,5 kg.
export const MIN_KG = 1
export const MAKS_KG = 500
export const KELIPATAN_KG = 0.5 // berat di keranjang selalu kelipatan 0,5 kg

// DUMMY: sisa stok ikan (kg) per sumber stok. Nanti dari API (stokTersediaKg).
// Ubah angka nila untuk mencoba pop-up stok.
export const STOK_DUMMY = { nila: 40, gurame: 0, lele: 0 }

// Marinasi tidak punya stok sendiri: stoknya diambil dari ikan segar yang sama (nila).
const SUMBER = {
  'nila-merah-fresh': 'nila',
  'nila-marinasi-original': 'nila',
  'nila-marinasi-pedas-gurih': 'nila',
  'gurame-fresh': 'gurame',
  'lele-fresh': 'lele',
}

// sumber diisi dari panel admin (utils/sinkronAdmin.js); tanpa itu memakai daftar di atas
export const sumberStok = (slug) => cariProduk(slug)?.sumber ?? SUMBER[slug] ?? slug

// Mengisi sisa stok dari backend (dipanggil di main.jsx setelah GET /api/produk)
export function aturStok(slug, kg) {
  if (kg != null && !Number.isNaN(Number(kg))) STOK_DUMMY[sumberStok(slug)] = Number(kg)
}
export function isMarinasi(slug) {
  const produk = cariProduk(slug)
  return produk?.varian ? produk.varian === 'MARINASI' : produk?.kategori === 'marinasi'
}
export const adaPreorder = (items) => items.some((i) => isMarinasi(i.slug))

// items: [{ slug, kg }]. Berat dijumlahkan per sumber stok,
// jadi nila segar + nila marinasi dihitung dari satu stok yang sama.
export function cekStok(items) {
  // Produk berstatus Habis atau sudah dihapus admin tidak dapat dipesan
  for (const i of items) {
    const produk = cariProduk(i.slug)
    if (!produk || produk.dihapus || produk.status !== 'tersedia') {
      const nama = produk?.nama ?? 'Produk ini'
      return { valid: false, masalah: [{ sumber: i.slug, diminta: i.kg, sisaKg: 0, produkHabis: nama }] }
    }
  }

  const perSumber = {}
  for (const i of items) {
    const s = sumberStok(i.slug)
    perSumber[s] = bulat2((perSumber[s] ?? 0) + i.kg)
  }
  const masalah = Object.entries(perSumber)
    .filter(([s, kg]) => kg > (STOK_DUMMY[s] ?? 0))
    .map(([s, kg]) => ({ sumber: s, diminta: kg, sisaKg: STOK_DUMMY[s] ?? 0 }))
  return { valid: masalah.length === 0, masalah }
}

// Berat maksimal yang masih bisa dipilih untuk satu produk,
// setelah dikurangi item lain di keranjang yang memakai stok yang sama.
export function kgMaksimal(slug, itemsLain) {
  const s = sumberStok(slug)
  const dipakai = itemsLain
    .filter((i) => sumberStok(i.slug) === s)
    .reduce((jumlah, i) => jumlah + i.kg, 0)
  const sisa = bulat2((STOK_DUMMY[s] ?? 0) - dipakai)
  return Math.max(MIN_KG, Math.floor(sisa / KELIPATAN_KG) * KELIPATAN_KG)
}