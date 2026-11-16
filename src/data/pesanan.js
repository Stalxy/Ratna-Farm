// Label untuk tampilan
export const STATUS_LABEL = {
  proses: 'Diproses di Kolam',
  pengiriman: 'Dalam Pengiriman',
  selesai: 'Selesai Diterima',
}
export const BAYAR_LABEL = { qris: 'QRIS', transfer: 'Transfer Bank', tunai: 'Bayar di Tempat' }
export const STATUS_BAYAR_LABEL = {
  lunas: 'Terbayar',
  menunggu: 'Menunggu Verifikasi',
  tunai: 'Bayar di Kolam',
}

export function totalPesanan(p) {
  const subtotal = p.items.reduce((jumlah, i) => jumlah + i.hargaPerKg * i.kg, 0)
  return subtotal + p.ongkir
}

// Data contoh (diambil dari desain Riwayat). Nanti diganti data dari backend.
// tahap: nomor langkah linimasa yang sedang aktif (0 = langkah 1, 4 = semuanya selesai)
export const pesananContoh = [
  {
    kode: 'RF-88921',
    dibuat: '2026-10-24T06:45:00',
    items: [
      { slug: 'nila-merah-fresh', varian: 'Bersih Sisik, Insang & Isi Perut', hargaPerKg: 35000, kg: 5 },
      { slug: 'nila-marinasi-original', varian: 'Ready to Cook / Bersih Bumbu Alami', hargaPerKg: 45000, kg: 2 },
    ],
    ongkir: 15000,
    metodeBayar: 'qris',
    statusBayar: 'lunas',
    metodeTerima: 'diantar',
    waktuPanen: 'pagi',
    status: 'pengiriman',
    tahap: 2,
    jam: ['08:00 WIB', '09:30 WIB'],
    estimasi: 'Estimasi Tiba Hari Ini, 14:30 WIB',
    estimasiJam: '14:30 WIB',
    penerima: {
      nama: 'Budi Santoso (RM Barokah Bahari)',
      whatsapp: '0812-9843-2210',
      alamat: 'Jl. Maxwi No. 12, Kebayoran Baru, Jakarta Selatan',
    },
  },
  {
    kode: 'RF-87540',
    dibuat: '2026-10-15T09:30:00',
    items: [
      { slug: 'nila-merah-fresh', varian: 'Sortir Grade A (Bobot 400-500g per ekor)', hargaPerKg: 33000, kg: 10 },
    ],
    ongkir: 0,
    metodeBayar: 'transfer',
    statusBayar: 'lunas',
    metodeTerima: 'ambil',
    waktuPanen: 'pagi',
    status: 'selesai',
    tahap: 4,
    jam: [],
    estimasi: 'Selesai, diambil di kolam',
    penerima: {
      nama: 'Budi Santoso (RM Barokah Bahari)',
      whatsapp: '0812-9843-2210',
      alamat: 'Ambil Mandiri di Kolam (Farm Gate), Sentra Agribisnis Bioflok Bekasi',
    },
  },
  {
    kode: 'RF-88910',
    dibuat: '2026-10-26T20:15:00',
    items: [
      { slug: 'nila-marinasi-pedas-gurih', varian: 'Ready to Cook / Balado Pedas Gurih', hargaPerKg: 45000, kg: 3 },
    ],
    ongkir: 0,
    metodeBayar: 'transfer',
    statusBayar: 'menunggu',
    metodeTerima: 'ambil',
    waktuPanen: 'pagi',
    status: 'proses',
    tahap: 0,
    jam: [],
    estimasi: 'Menunggu verifikasi pembayaran',
    penerima: {
      nama: 'Budi Santoso (RM Barokah Bahari)',
      whatsapp: '0812-9843-2210',
      alamat: 'Ambil Mandiri di Kolam (Farm Gate), Sentra Agribisnis Bioflok Bekasi',
    },
  },
]