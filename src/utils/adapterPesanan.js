import { cariProduk } from '../data/produk'
import { totalPesanan } from '../data/pesanan'

// Bentuk pesanan untuk halaman admin mengikuti class diagram / ERD:
// {
//   id_pesanan, tanggal, nama_penerima, no_kontak,
//   metode_terima: 'DIANTAR' | 'AMBIL_SENDIRI',
//   items: [{ slug, nama, varian, harga_satuan, jumlah_kg, subtotal }],
//   biaya_ongkir, total,
//   status_pesanan: 'BARU' | 'DIPROSES' | 'DIKIRIM_SIAP_DIAMBIL' | 'SELESAI' | 'DIBATALKAN',
//   status_bayar: 'BELUM_DIBAYAR' | 'TERBAYAR' | 'GAGAL' | 'DIKEMBALIKAN',
//   metode_bayar, waktu_bayar, is_preorder, estimasi_siap,
//   alamat: { alamat_lengkap, kota_kabupaten } | null, catatan,
//   riwayat: [{ status_lama, status_baru, waktu_ubah, id_admin_pengubah, catatan }]
// }

export const ALUR_STATUS = ['BARU', 'DIPROSES', 'DIKIRIM_SIAP_DIAMBIL', 'SELESAI']

export function tambahWaktu(iso, { menit = 0, hari = 0 }) {
  const d = new Date(iso)
  d.setMinutes(d.getMinutes() + menit)
  d.setDate(d.getDate() + hari)
  return d.toISOString()
}

// Riwayat status dari BARU sampai status akhir (dipakai untuk data contoh)
export function bangunRiwayat(tanggal, statusAkhir) {
  const urutan = statusAkhir === 'DIBATALKAN' ? ['BARU', 'DIBATALKAN'] : ALUR_STATUS.slice(0, ALUR_STATUS.indexOf(statusAkhir) + 1)
  return urutan.map((status, i) => ({
    status_lama: i === 0 ? null : urutan[i - 1],
    status_baru: status,
    waktu_ubah: tambahWaktu(tanggal, { menit: i * 90 }),
    id_admin_pengubah: i === 0 ? null : 1,
    catatan: '',
  }))
}

// Mengubah pesanan buatan halaman Checkout (data/pesanan.js) ke bentuk di atas.
// Status lama -> baru: proses = BARU, pengiriman = DIKIRIM_SIAP_DIAMBIL, selesai = SELESAI.
export function adaptasiPesanan(p) {
  const items = p.items.map((i) => ({
    slug: i.slug,
    nama: cariProduk(i.slug)?.nama ?? i.slug,
    varian: i.varian,
    harga_satuan: i.hargaPerKg,
    jumlah_kg: i.kg,
    subtotal: i.hargaPerKg * i.kg,
  }))
  // Disesuaikan dengan data pesanan versi terbaru (statusBayar 'terbayar', status 'baru', dst.)
  const status_bayar =
    { terbayar: 'TERBAYAR', lunas: 'TERBAYAR', gagal: 'GAGAL', dikembalikan: 'DIKEMBALIKAN' }[p.statusBayar] ?? 'BELUM_DIBAYAR'
  const status_pesanan =
    { baru: 'BARU', proses: 'DIPROSES', diproses: 'DIPROSES', pengiriman: 'DIKIRIM_SIAP_DIAMBIL', selesai: 'SELESAI', dibatalkan: 'DIBATALKAN' }[p.status] ?? 'BARU'
  const is_preorder = p.isPreorder ?? p.items.some((i) => i.slug.includes('marinasi'))
  // Waktu lunas asli. Data contoh tidak menyimpannya, jadi diperkirakan 2 menit setelah dibuat.
  const waktu_bayar =
    status_bayar === 'TERBAYAR' ? (p.lunasPada ?? tambahWaktu(p.dibuat, { menit: 2 })) : null

  return {
    id_pesanan: p.kode,
    tanggal: p.dibuat,
    nama_penerima: p.penerima.nama,
    no_kontak: p.penerima.whatsapp,
    metode_terima: p.metodeTerima === 'diantar' ? 'DIANTAR' : 'AMBIL_SENDIRI',
    items,
    biaya_ongkir: p.ongkir,
    total: totalPesanan(p),
    status_pesanan,
    status_bayar,
    metode_bayar: p.metodeBayar,
    waktu_bayar,
    is_preorder,
    estimasi_siap: is_preorder && waktu_bayar ? tambahWaktu(waktu_bayar, { hari: 1 }) : null,
    alamat: p.metodeTerima === 'diantar' ? { alamat_lengkap: p.penerima.alamat, kota_kabupaten: p.lokasi?.kota ?? '' } : null,
    catatan: p.penerima.catatan ?? '',
    riwayat: bangunRiwayat(p.dibuat, status_pesanan),
  }
}
