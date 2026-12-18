import { cariProduk } from './produk'
import { bulat2 } from '../utils/format'

// Lama Pre-Order untuk varian marinasi (hari, dihitung setelah LUNAS)
export const LAMA_PO_HARI = 1

// Batas jumlah pesanan per produk (kg). Boleh desimal, mis. 2,5 kg.
export const MIN_KG = 1
export const MAKS_KG = 500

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

export const sumberStok = (slug) => SUMBER[slug] ?? slug

// Mengisi sisa stok dari backend (dipanggil di main.jsx setelah GET /api/produk)
export function aturStok(slug, kg) {
  if (kg != null && !Number.isNaN(Number(kg))) STOK_DUMMY[sumberStok(slug)] = Number(kg)
}
export const isMarinasi = (slug) => cariProduk(slug)?.kategori === 'marinasi'
export const adaPreorder = (items) => items.some((i) => isMarinasi(i.slug))

// items: [{ slug, kg }]. Berat dijumlahkan per sumber stok,
// jadi nila segar + nila marinasi dihitung dari satu stok yang sama.
export function cekStok(items) {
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
  return Math.max(MIN_KG, bulat2((STOK_DUMMY[s] ?? 0) - dipakai))
}