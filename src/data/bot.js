import { daftarProduk } from './produk'
import { rupiah } from '../utils/format'
import { BATAS_GRATIS_KM, BATAS_BERAT_MOTOR, TARIF_MOTOR, TARIF_MOBIL } from './pengiriman'

export const menuBot = [
  { no: 1, label: 'Produk & Harga', emoji: '🐟' },
  { no: 2, label: 'Cara Pesan & Pembayaran', emoji: '🧾' },
  { no: 3, label: 'Pengiriman & Jadwal Panen', emoji: '🚚' },
  { no: 4, label: 'Lacak Pesanan', emoji: '📦' },
  { no: 5, label: 'Kemitraan & Grosir', emoji: '🤝' },
  { no: 6, label: 'Tentang Sistem Bioflok', emoji: '🌊' },
  { no: 7, label: 'Minta Dihubungi Admin', emoji: '💬' },
]

// Pesan pertama saat panel dibuka
export const pesanAwal = {
  teks: 'Halo! 👋 Selamat datang di Ratna Farm. Saya asisten otomatis.\n\nBalas dengan angka (atau ketuk menu) kapan saja untuk mendapatkan informasi:',
  menu: true,
}

// Jawaban untuk tiap nomor menu. Dibuat lewat fungsi supaya data produk dan
// ongkir selalu mengikuti file data yang sebenarnya.
function jawaban(no) {
  switch (no) {
    case 1: {
      const daftar = daftarProduk
        .filter((p) => !p.dihapus)
        .map((p) =>
          p.status === 'tersedia'
            ? `• ${p.nama}: ${rupiah(p.harga)} ${p.satuan}`
            : `• ${p.nama}: stok sedang habis`,
        )
        .join('\n')
      return {
        teks: `Produk Ratna Farm saat ini:\n\n${daftar}`,
        tautan: [{ label: 'Buka Katalog Produk', to: '/produk' }],
        topik: 'Produk & Harga',
        tindakLanjut: true,
      }
    }
      case 2:
      return {
        teks: `Cara memesan:\n1. Pilih produk di katalog, tentukan berat, lalu tambahkan ke keranjang.\n2. Isi data penerima di halaman checkout (tanpa registrasi akun), lalu tekan Buat Pesanan.\n3. Bayar lewat QRIS. Status pembayaran terverifikasi otomatis.`,
        tautan: [{ label: 'Mulai Pesan', to: '/produk' }],
        topik: 'Cara Pesan & Pembayaran',
        tindakLanjut: true,
      }
    case 3:
      return {
        teks: `Pengiriman & jadwal panen:\n• Diantar (khusus Jabodetabek): ongkos kirim dihitung dari jarak. Di bawah ${BATAS_GRATIS_KM} km gratis. Mulai ${BATAS_GRATIS_KM} km: berat sampai ${BATAS_BERAT_MOTOR} kg ${rupiah(TARIF_MOTOR)} per km (motor), di atas ${BATAS_BERAT_MOTOR} kg ${rupiah(TARIF_MOBIL)} per km (mobil).\n• Ambil sendiri di kolam: gratis (Sentra Agribisnis Terpadu).\n• Jadwal panen: Pagi 07:00 - 09:00 WIB dan Siang 14:00 - 16:00 WIB.`,
        topik: 'Pengiriman & Jadwal Panen',
        tindakLanjut: true,
      }
    case 4:
      return {
        teks: `Untuk melacak pesanan, masukkan kode pesanan Anda (contoh: #RF-88921) di halaman Lacak Pesanan. Anda bisa melihat status persiapan panen, penimbangan, dan kurir berpendingin.`,
        tautan: [{ label: 'Buka Lacak Pesanan', to: '/lacak-pesanan' }],
        topik: 'Lacak Pesanan',
        tindakLanjut: true,
      }
    case 5:
      return {
        teks: `Kemitraan & grosir untuk restoran, katering, dan agen:\n• Harga khusus grosir (skema B2B untuk pemesanan rutin atau di atas 100 KG)\n• Kontrak pasokan terjamin\n• Pengiriman tepat waktu\n• MOQ fleksibel mulai 25 KG / kirim`,
        tautan: [{ label: 'Lihat Peluang Kemitraan', to: '/kemitraan' }],
        topik: 'Kemitraan & Grosir',
        tindakLanjut: true,
      }
    case 6:
      return {
        teks: `Ikan nila Ratna Farm dibudidayakan di 7 kolam bioflok terpal bundar dengan aerasi mikro 24/7 dan probiotik alami. Tanpa dasar lumpur, sehingga daging tebal, gurih, dan bebas bau tanah. Panen dilakukan rutin setiap minggu.`,
        tautan: [{ label: 'Pelajari Sistem Bioflok', to: '/tentang-bioflok' }],
        topik: 'Tentang Sistem Bioflok',
        tindakLanjut: true,
      }
    default:
      // Menu 7: calon mitra minta dihubungi admin -> diteruskan ke admin
      return { teruskan: 'minta' }
  }
}

// Kata kunci per menu. Urutannya penting: yang lebih khusus ditaruh di atas
// (mis. "lacak pesanan" harus ke menu 4, bukan menu 2 karena ada kata "pesan").
const kataKunci = [
  [4, ['lacak', 'status', 'resi', 'kode pesanan']],
  [7, ['admin', 'whatsapp', 'wa', 'cs', 'operator', 'manusia']],
  [5, ['mitra', 'kemitraan', 'grosir', 'resto', 'katering', 'agen']],
  [3, ['kirim', 'pengiriman', 'antar', 'ongkir', 'jadwal', 'panen', 'ambil']],
  [2, ['bayar', 'pembayaran', 'pesan', 'qris', 'transfer', 'checkout', 'beli']],
  [1, ['produk', 'harga', 'nila', 'ikan', 'marinasi', 'katalog']],
  [6, ['bioflok', 'kolam', 'tentang', 'bau']],
]
const salam = ['halo', 'hai', 'hi', 'hello', 'menu', 'mulai', 'selamat', 'p']

// Kata pendek (maks. 3 huruf) harus cocok sebagai kata utuh, supaya "wa"
// tidak ikut cocok di dalam kata seperti "kawan".
function cocok(teks, kata) {
  if (kata.length <= 3) return teks.split(/[^a-z0-9]+/).includes(kata)
  return teks.includes(kata)
}

// Pertanyaan kemitraan yang detail (modal, syarat, kontrak, dll.) belum ada jawabannya
// di bot, jadi diteruskan ke admin, bukan dijawab dengan info umum kemitraan.
const kataDetailMitra = [
  'modal', 'biaya', 'syarat', 'kontrak', 'investasi', 'bagi hasil', 'keuntungan',
  'untung', 'bep', 'survei', 'survey', 'perjanjian', 'legal',
]

const kataMenu = new Set(kataKunci.flatMap(([, kata]) => kata))

// Mencari jawaban dari FAQ yang diatur admin (menu FAQ Chatbot), hanya yang aktif.
// Yang dipilih: FAQ dengan kata kunci cocok paling banyak. Satu kata umum saja (mis. "harga")
// belum cukup, karena sudah dijawab oleh menu.
// wajib: bila diisi, FAQ harus punya salah satu kata ini sebagai kata kunci.
function cariFaq(teks, faq, wajib = []) {
  let terbaik = null
  let skorTerbaik = 0
  for (const f of faq) {
    if (!f.aktif) continue
    const kunci = f.kata_kunci.toLowerCase().split(',').map((k) => k.trim()).filter(Boolean)
    const kena = kunci.filter((k) => cocok(teks, k))
    if (wajib.length > 0 && !kena.some((k) => wajib.some((w) => k.includes(w)))) continue
    const samaPersis = f.pertanyaan.toLowerCase().trim() === teks
    const cukup = samaPersis || kena.length >= 2 || kena.some((k) => k.length >= 3 && !kataMenu.has(k))
    const skor = samaPersis ? Infinity : kena.length
    if (cukup && skor > skorTerbaik) {
      terbaik = f
      skorTerbaik = skor
    }
  }
  return terbaik && { teks: terbaik.jawaban, topik: terbaik.pertanyaan, tindakLanjut: true }
}

// ---- Pesan-pesan alur "teruskan ke admin" ----
export const pesanLagi = {
  teks: 'Silakan tulis pertanyaan Anda, atau pilih menu:',
  menu: true,
}

export const pesanSelesai = {
  teks: 'Terima kasih sudah menghubungi Ratna Farm 🙏\nKetik apa saja kapan pun Anda ingin bertanya lagi.',
}

// alasan: 'tidak-terjawab' | 'minta'
export function pesanTeruskan(alasan) {
  const pembuka =
    alasan === 'minta'
      ? 'Baik, permintaan Anda akan diteruskan ke admin Ratna Farm.'
      : 'Maaf, pertanyaan ini belum bisa saya jawab otomatis. Pertanyaan Anda akan diteruskan ke admin Ratna Farm.'
  return {
    teks: `${pembuka}\n\nSupaya admin bisa menghubungi Anda lewat WhatsApp, boleh tahu nama Anda?\n(Ketik "batal" untuk membatalkan.)`,
  }
}

export function pesanMintaWa(nama) {
  return { teks: `Terima kasih, ${nama}. Nomor WhatsApp Anda yang bisa dihubungi admin? (contoh: 081234567890)` }
}

export const pesanWaSalah = {
  teks: 'Nomor WhatsApp sepertinya belum benar. Tulis nomor HP Anda, contoh: 081234567890.\n(Ketik "batal" untuk membatalkan.)',
}

export const pesanBatal = {
  teks: 'Baik, dibatalkan. Ada yang bisa saya bantu lagi?',
  menu: true,
}

export function pesanTerkirim({ nama, whatsapp, pertanyaan }) {
  return {
    teks: `✅ Pertanyaan Anda sudah diteruskan ke admin Ratna Farm.\n\nRingkasan:\n• Nama: ${nama}\n• WhatsApp: ${whatsapp}\n• Pertanyaan: ${pertanyaan}\n\nAdmin akan menghubungi Anda lewat WhatsApp untuk melanjutkan pembicaraan.`,
    tindakLanjut: 'tanpa-admin',
  }
}

// Menerima teks dari pengguna, mengembalikan isi pesan balasan bot.
// { teruskan: 'tidak-terjawab' | 'minta' } berarti pertanyaan harus diteruskan ke admin.
// Nanti, kalau bot dihubungkan ke backend, cukup fungsi ini yang diganti.
export function balasBot(masukan, faq = []) {
  const teks = masukan.toLowerCase().trim()

  const angka = teks.match(/^([1-7])[.)]?$/)
  if (angka) return jawaban(Number(angka[1]))

  // Pertanyaan detail seputar kemitraan -> admin, kecuali ada FAQ yang membahasnya
  const soalMitra = ['mitra', 'kemitraan', 'grosir', 'resto', 'katering', 'agen'].some((k) => cocok(teks, k))
  const detailMitra = soalMitra ? kataDetailMitra.filter((k) => cocok(teks, k)) : []

  const dariFaq = cariFaq(teks, faq, detailMitra)
  if (dariFaq) return dariFaq
  if (detailMitra.length > 0) return { teruskan: 'tidak-terjawab' }

  for (const [no, kata] of kataKunci) {
    if (kata.some((k) => cocok(teks, k))) return jawaban(no)
  }

  if (salam.some((k) => cocok(teks, k))) return pesanAwal

  // Ucapan terima kasih / penutup tidak perlu diteruskan ke admin
  if (['terima kasih', 'makasih', 'thanks', 'thank you', 'oke', 'ok', 'sip', 'siap'].some((k) => cocok(teks, k))) {
    return pesanSelesai
  }

  // Tidak ada jawaban yang cocok -> diteruskan ke admin
  return { teruskan: 'tidak-terjawab' }
}