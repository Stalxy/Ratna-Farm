import { LAMA_PO_HARI } from '../data/stok'
import { tanggalJam } from './format'
import { teksEstimasi } from './statusPesanan'

// Teks estimasi saat pesanan baru dibuat (belum lunas)
export function estimasiAwal(isPreorder) {
  return isPreorder
    ? `Pre-Order: estimasi siap ${LAMA_PO_HARI} hari setelah pembayaran lunas`
    : 'Menunggu pembayaran'
}

// Dipanggil saat pembayaran diterima (di sistem nyata: otomatis dari notifikasi Midtrans).
// Menyimpan waktu lunas dan menghitung estimasi siap.
// Pre-Order: estimasi siap = waktu lunas + 1 hari.
export function dataSetelahLunas({ isPreorder, metodeTerima }) {
  const sekarang = new Date()
  const lunasPada = sekarang.toISOString()

  if (isPreorder) {
    const siap = new Date(sekarang.getTime() + LAMA_PO_HARI * 24 * 60 * 60 * 1000).toISOString()
    return {
      statusBayar: 'terbayar',
      lunasPada,
      estimasiSiap: siap,
      estimasi: `Estimasi siap ${tanggalJam(siap)}`,
    }
  }

  return {
    statusBayar: 'terbayar',
    lunasPada,
    estimasiSiap: null,
    estimasi: teksEstimasi(metodeTerima),
  }
}