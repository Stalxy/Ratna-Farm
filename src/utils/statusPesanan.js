// Nama status pesanan mengikuti analisis: Baru, Diproses, Dikirim / Siap diambil,
// Selesai, Dibatalkan. Untuk "Ambil Sendiri", tahap pengiriman disebut "Siap Diambil".
export function labelStatus(status, metodeTerima) {
  const peta = {
    baru: 'Baru',
    proses: 'Diproses',
    pengiriman: metodeTerima === 'ambil' ? 'Siap Diambil' : 'Dalam Pengiriman',
    selesai: 'Selesai',
    dibatalkan: 'Dibatalkan',
  }
  return peta[status] ?? status
}

// Tahap linimasa ditentukan dari status pesanan (bukan disimpan terpisah).
// 0 = langkah 1 aktif ... 4 = semua langkah selesai.
export function tahapDariStatus(status) {
  const peta = { baru: 0, proses: 1, pengiriman: 2, selesai: 4 }
  return peta[status] ?? 0
}

// Empat langkah linimasa. Teks langkah 1 mengikuti status pembayaran.
export function daftarTahap(metodeTerima, statusBayar) {
  const ambil = metodeTerima === 'ambil'
  const descAwal = {
    terbayar: 'Pembayaran diterima. Pesanan menunggu diproses oleh admin.',
    gagal: 'Pembayaran gagal. Silakan bayar ulang agar pesanan dapat diproses.',
    dikembalikan: 'Dana pesanan telah dikembalikan.',
  }
  return [
    {
      judul: 'Pesanan Diterima',
      desc: descAwal[statusBayar] ?? 'Pesanan tercatat. Pesanan diproses setelah pembayaran lunas.',
    },
    {
      judul: 'Diproses',
      desc: 'Ikan dipanen segar dari kolam biofloc, melalui pencucian higienis dan quality control ketat.',
    },
    ambil
      ? { judul: 'Siap Diambil', desc: 'Pesanan siap. Silakan ambil di Kolam Ratna Farm sesuai jadwal panen.' }
      : { judul: 'Dalam Pengiriman', desc: 'Armada khusus dalam perjalanan menuju lokasi Anda.' },
    ambil
      ? { judul: 'Selesai', desc: 'Pesanan sudah diambil oleh penerima.' }
      : { judul: 'Tiba di Lokasi / Selesai', desc: 'Serah terima pesanan kepada penerima dengan verifikasi kode unik.' },
  ]
}

// Tampilan lencana status pembayaran (4 status dari analisis)
export const GAYA_BAYAR = {
  belum_dibayar: { label: 'Belum Dibayar', kelas: 'bg-mako/15 text-mako' },
  terbayar: { label: 'Terbayar', kelas: 'bg-chateau text-white' },
  gagal: { label: 'Gagal', kelas: 'bg-thunderbird text-white' },
  dikembalikan: { label: 'Dikembalikan', kelas: 'bg-pelorous/20 text-zodiac' },
}

// Tampilan lencana status pesanan
export function kelasStatus(status) {
  if (status === 'dibatalkan') return 'bg-thunderbird text-white'
  if (status === 'selesai') return 'bg-chateau text-white'
  return 'bg-zodiac text-white'
}

export const JADWAL_PANEN = {
  pagi: 'Panen Pagi (07:00 - 09:00 WIB)',
  siang: 'Panen Siang (14:00 - 16:00 WIB)',
}

// Teks estimasi setelah pembayaran lunas
export function teksEstimasi(metodeTerima) {
  return metodeTerima === 'diantar'
    ? 'Estimasi 60 - 90 Menit Setelah Panen'
    : 'Ambil di kolam sesuai jadwal panen'
}