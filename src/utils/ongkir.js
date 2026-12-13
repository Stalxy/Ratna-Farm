import {
  BATAS_GRATIS_KM, BATAS_BERAT_MOTOR, TARIF_MOTOR, TARIF_MOBIL, WILAYAH_JABODETABEK,
} from '../data/pengiriman'
import { rupiah } from './format'

// 12.3 -> "12,3"
export const fmtKm = (km) => km.toLocaleString('id-ID', { maximumFractionDigits: 1 })

// Jarak garis lurus antara dua titik (rumus haversine), dibulatkan 0,1 km.
// Catatan: Maps API memberi jarak lewat jalan, jadi angkanya bisa lebih besar.
export function hitungJarakKm(a, b) {
  const R = 6371
  const rad = (d) => (d * Math.PI) / 180
  const dLat = rad(b.lat - a.lat)
  const dLng = rad(b.lng - a.lng)
  const h =
    Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2
  return Math.round(2 * R * Math.asin(Math.sqrt(h)) * 10) / 10
}

export function dalamJabodetabek({ lat, lng }) {
  const w = WILAYAH_JABODETABEK
  return lat >= w.latMin && lat <= w.latMax && lng >= w.lngMin && lng <= w.lngMax
}

// Ongkir hanya untuk Diantar. Ambil sendiri = Rp0.
// jarak < 4 km gratis. Jarak >= 4 km: berat <= 5 kg = jarak x Rp2.000 (motor),
// berat > 5 kg = jarak x Rp3.000 (mobil). Berat = total berat semua item.
// Mengembalikan { ongkir (angka, atau null kalau titik belum dipilih), keterangan }
export function hitungOngkir({ jarakKm, beratKg, metode }) {
  if (metode !== 'diantar') return { ongkir: 0, keterangan: 'Ambil sendiri, gratis' }
  if (jarakKm == null) return { ongkir: null, keterangan: 'Tandai titik lokasi di peta' }
  if (jarakKm < BATAS_GRATIS_KM) {
    return { ongkir: 0, keterangan: `${fmtKm(jarakKm)} km (di bawah ${BATAS_GRATIS_KM} km: gratis)` }
  }
  const motor = beratKg <= BATAS_BERAT_MOTOR
  const tarif = motor ? TARIF_MOTOR : TARIF_MOBIL
  return {
    ongkir: Math.round(jarakKm * tarif),
    keterangan: `${fmtKm(jarakKm)} km x ${rupiah(tarif)} (${motor ? 'motor' : 'mobil'})`,
  }
}