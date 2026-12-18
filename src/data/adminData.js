import { daftarProduk } from './produk'
import { bangunRiwayat, tambahWaktu } from '../utils/adapterPesanan'

// ===== Label & warna status (mengikuti enum di class diagram) =====
export const STATUS_PESANAN_LABEL = {
  BARU: 'Baru',
  DIPROSES: 'Diproses',
  DIKIRIM_SIAP_DIAMBIL: 'Dikirim / Siap Diambil',
  SELESAI: 'Selesai',
  DIBATALKAN: 'Dibatalkan',
}
export const STATUS_BAYAR_LABEL = {
  BELUM_DIBAYAR: 'Belum Dibayar',
  TERBAYAR: 'Terbayar',
  GAGAL: 'Gagal',
  DIKEMBALIKAN: 'Dikembalikan',
}
export const METODE_TERIMA_LABEL = { DIANTAR: 'Diantar', AMBIL_SENDIRI: 'Ambil Sendiri' }
export const ALASAN_ALERT_LABEL = { TIDAK_TERJAWAB: 'Pertanyaan tidak terjawab', MINTA_DIHUBUNGI: 'Minta dihubungi admin' }

// tone dipakai komponen Lencana
export const NADA_STATUS_PESANAN = {
  BARU: 'biru',
  DIPROSES: 'kuning',
  DIKIRIM_SIAP_DIAMBIL: 'toska',
  SELESAI: 'hijau',
  DIBATALKAN: 'merah',
}
export const NADA_STATUS_BAYAR = {
  BELUM_DIBAYAR: 'kuning',
  TERBAYAR: 'hijau',
  GAGAL: 'merah',
  DIKEMBALIKAN: 'abu',
}

// Ambang stok menipis (kg) untuk peringatan di dashboard
export const STOK_MENIPIS_KG = 20

// ===== Produk awal (diambil dari katalog yang sudah ada, tanpa mengubahnya) =====
// Produk marinasi tidak punya stok sendiri: id_produk_sumber menunjuk produk segar.
export function produkAwal() {
  const stokAwal = { 'nila-merah-fresh': 120, 'gurame-fresh': 0, 'lele-fresh': 0 }
  const idNila = daftarProduk.findIndex((p) => p.slug === 'nila-merah-fresh') + 1
  return daftarProduk.map((p, i) => {
    const marinasi = p.kategori === 'marinasi'
    return {
      id_produk: i + 1,
      slug: p.slug,
      nama: p.nama,
      kategori: p.kategori,
      varian: marinasi ? 'MARINASI' : 'SEGAR',
      harga_per_kg: p.harga,
      foto_url: '', // kosong = pakai foto bawaan katalog (lihat fotoProduk)
      deskripsi: p.deskripsi,
      status: p.status === 'tersedia' ? 'AKTIF' : 'HABIS',
      stok_kg: marinasi ? null : (stokAwal[p.slug] ?? 0),
      lama_po_hari: marinasi ? 1 : 0,
      id_produk_sumber: marinasi ? idNila : null,
    }
  })
}

// Foto: pakai URL buatan admin kalau ada, kalau tidak pakai foto bawaan katalog
export function fotoProduk(produk) {
  if (produk.foto_url) return produk.foto_url
  return daftarProduk.find((p) => p.slug === produk.slug)?.image ?? ''
}

// ===== Riwayat pesanan contoh (supaya laporan & dashboard ada isinya) =====
const NAMA = ['Budi Santoso', 'Siti Rahmawati', 'Agus Pratama', 'Dewi Lestari', 'Rizky Maulana', 'Maya Anggraini', 'Hendra Wijaya', 'Putri Ayu']
const KOTA = ['Jakarta Selatan', 'Bekasi', 'Depok', 'Tangerang', 'Bogor']
const BARANG = [
  { slug: 'nila-merah-fresh', nama: 'Ikan Nila Merah Fresh', varian: 'Bersih Sisik, Insang & Isi Perut', harga: 35000 },
  { slug: 'nila-marinasi-original', nama: 'Ikan Nila Marinasi - Varian Original', varian: 'Ready to Cook / Bersih Bumbu Alami', harga: 45000 },
  { slug: 'nila-marinasi-pedas-gurih', nama: 'Ikan Nila Marinasi - Pedas Gurih', varian: 'Ready to Cook / Balado Pedas Gurih', harga: 45000 },
]

// Nilainya tetap (tidak acak) supaya tampilan konsisten tiap dibuka.
export function pesananContohAdmin() {
  const sekarang = new Date()
  const hasil = []
  for (let i = 0; i < 40; i++) {
    const hari = Math.floor(i * 1.6)
    const tgl = new Date(sekarang)
    tgl.setDate(tgl.getDate() - hari)
    tgl.setHours(7 + ((i * 3) % 12), (i * 7) % 60, 0, 0)
    const tanggal = tgl.toISOString()

    const barang = [BARANG[i % 3]]
    if (i % 4 === 0) barang.push(BARANG[(i + 1) % 3])
    const items = barang.map((b, n) => {
      const kg = 1 + ((i * 3 + n * 2) % 8)
      return { slug: b.slug, nama: b.nama, varian: b.varian, harga_satuan: b.harga, jumlah_kg: kg, subtotal: b.harga * kg }
    })
    const diantar = i % 3 !== 0
    const biaya_ongkir = diantar ? (3 + ((i * 5) % 14)) * 3000 : 0
    const subtotal = items.reduce((j, it) => j + it.subtotal, 0)

    let status_bayar = 'TERBAYAR'
    let status_pesanan
    if (i % 11 === 4 && hari <= 6) {
      status_bayar = 'BELUM_DIBAYAR'
      status_pesanan = 'BARU'
    } else if (i % 13 === 6) {
      status_bayar = 'GAGAL'
      status_pesanan = 'DIBATALKAN'
    } else if (hari === 0) status_pesanan = i % 2 ? 'BARU' : 'DIPROSES'
    else if (hari === 1) status_pesanan = 'DIKIRIM_SIAP_DIAMBIL'
    else status_pesanan = 'SELESAI'

    const is_preorder = items.some((it) => it.slug.includes('marinasi'))
    const waktu_bayar = status_bayar === 'TERBAYAR' ? tambahWaktu(tanggal, { menit: 3 }) : null
    hasil.push({
      id_pesanan: `RF-${71000 + i}`,
      tanggal,
      nama_penerima: NAMA[i % NAMA.length],
      no_kontak: `+62812${String(30000000 + i * 137)}`,
      metode_terima: diantar ? 'DIANTAR' : 'AMBIL_SENDIRI',
      items,
      biaya_ongkir,
      total: subtotal + biaya_ongkir,
      status_pesanan,
      status_bayar,
      metode_bayar: 'qris',
      waktu_bayar,
      is_preorder,
      estimasi_siap: is_preorder && waktu_bayar ? tambahWaktu(waktu_bayar, { hari: 1 }) : null,
      alamat: diantar
        ? { alamat_lengkap: `Jl. Contoh No. ${10 + i}, ${KOTA[i % KOTA.length]}`, kota_kabupaten: KOTA[i % KOTA.length] }
        : null,
      catatan: '',
      riwayat: bangunRiwayat(tanggal, status_pesanan),
    })
  }
  return hasil
}

// ===== Alert calon mitra contoh (dari chatbot) =====
export function alertAwal() {
  const sekarang = new Date()
  const lalu = (jam) => new Date(sekarang.getTime() - jam * 3600 * 1000).toISOString()
  return [
    {
      id_alert: 1,
      alasan: 'MINTA_DIHUBUNGI',
      ringkasan: 'Pemilik resto di Bekasi ingin pasokan rutin nila marinasi 30 kg per minggu.',
      nama_calon_mitra: 'Bu Ratih (Resto Dapur Ratih)',
      kontak_calon_mitra: '0813-2200-9911',
      kanal: 'WHATSAPP',
      waktu_kirim: lalu(2),
      status: 'TERKIRIM',
      id_admin_penindak: null,
      pesan: [
        { pengirim: 'CALON_MITRA', isi: 'Halo, saya mau tanya program pasokan resto rutin.', waktu: lalu(2.2) },
        { pengirim: 'CHATBOT', isi: 'Program Pasokan Resto Rutin tersedia dengan harga grosir mulai 20 kg.', waktu: lalu(2.2) },
        { pengirim: 'CALON_MITRA', isi: 'Saya butuh 30 kg per minggu, bisa dihubungi langsung?', waktu: lalu(2) },
      ],
    },
    {
      id_alert: 2,
      alasan: 'TIDAK_TERJAWAB',
      ringkasan: 'Menanyakan apakah ada kerja sama ekspor ikan nila beku ke luar negeri.',
      nama_calon_mitra: 'Pengunjung Website',
      kontak_calon_mitra: '0821-7788-4410',
      kanal: 'WEBSITE',
      waktu_kirim: lalu(9),
      status: 'TERKIRIM',
      id_admin_penindak: null,
      pesan: [
        { pengirim: 'CALON_MITRA', isi: 'Apakah Ratna Farm melayani ekspor nila beku?', waktu: lalu(9.1) },
        { pengirim: 'CHATBOT', isi: 'Maaf, pertanyaan ini akan diteruskan ke admin.', waktu: lalu(9) },
      ],
    },
    {
      id_alert: 3,
      alasan: 'MINTA_DIHUBUNGI',
      ringkasan: 'Tertarik program reseller frozen di Depok, minta dikirim proposal.',
      nama_calon_mitra: 'Andi Firmansyah',
      kontak_calon_mitra: '0857-1234-5566',
      kanal: 'WHATSAPP',
      waktu_kirim: lalu(52),
      status: 'DITINDAKLANJUTI',
      id_admin_penindak: 1,
      pesan: [
        { pengirim: 'CALON_MITRA', isi: 'Saya mau jadi reseller frozen di Depok.', waktu: lalu(52.2) },
        { pengirim: 'CALON_MITRA', isi: 'Tolong kirim proposalnya ya.', waktu: lalu(52) },
      ],
    },
  ]
}

// ===== Basis pengetahuan chatbot contoh =====
export function faqAwal() {
  return [
    {
      id_faq: 1,
      pertanyaan: 'Apa saja program kemitraan Ratna Farm?',
      kata_kunci: 'kemitraan, program, mitra',
      jawaban: 'Ratna Farm menyediakan program Pasokan Resto Rutin dan Reseller Frozen. Isi formulir pengajuan di halaman Kemitraan untuk mendapatkan proposal resmi.',
      aktif: true,
    },
    {
      id_faq: 2,
      pertanyaan: 'Berapa minimal pemesanan grosir?',
      kata_kunci: 'grosir, minimal, kg',
      jawaban: 'Harga grosir mulai dari pemesanan 20 kg ikan nila segar.',
      aktif: true,
    },
    {
      id_faq: 3,
      pertanyaan: 'Apakah pengiriman tersedia ke luar Jabodetabek?',
      kata_kunci: 'pengiriman, jabodetabek, luar kota',
      jawaban: 'Saat ini pengiriman hanya tersedia di wilayah Jabodetabek. Untuk luar wilayah, silakan hubungi admin.',
      aktif: true,
    },
  ]
}
