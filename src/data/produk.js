import { Ruler, Package, Wheat, Droplets } from 'lucide-react'
import nilaSegar from '../assets/produk/produk-nila-segar.jpg'
import marinasiOriginal from '../assets/produk/produk-marinasi-original.jpg'
import marinasiPedas from '../assets/produk/produk-marinasi-pedas.jpg'
import gurame from '../assets/produk/produk-gurame.jpg'
import lele from '../assets/produk/produk-lele.jpg'
import detail1 from '../assets/produk/detail-nila-segar.jpg'
import detail2 from '../assets/produk/detail-marinasi-pedas.jpg'
import detail3 from '../assets/produk/detail-marinasi-original.jpg'


const HARGA_NILA = 35000

// status: 'tersedia' | 'musiman' | 'restock'
// kategori: 'fresh' | 'marinasi' | 'lainnya'
// Produk yang punya field "detail" membuka halaman Detail; yang tidak punya
// langsung masuk keranjang saat tombol Pesan diklik.
export const daftarProduk = [
  {
    slug: 'nila-merah-fresh',
    nama: 'Ikan Nila Merah Fresh',
    kategori: 'fresh',
    image: nilaSegar,
    status: 'tersedia',
    label: 'Paling Laris',
    meta: { ikon: Ruler, teks: 'Min. Pemesanan 1 KG • Kaliber 3-4 ekor / KG' },
    deskripsi:
      'Ikan nila segar utuh dipanen langsung dari kolam Bioflok. Daging tebal, kenyal, manis alami, dan bebas bau tanah.',
    highlight: ['Gratis Pembersihan: Sisik, Jeroan & Insang Dibuang Bersih'],
    kuantitas: ['1 KG', '5 KG +', '10 KG', 'Grosir'],
    hargaLabel: 'Harga',
    harga: HARGA_NILA,
    satuan: '/ kg',
    detail: {
      pembuka:
        'Dipanen langsung dari kolam biofloc bersirkulasi a erasi 24 jam begitu pesanan Anda dikonfirmasi. Daging tebal, berserat padat, manis alami, dan ',
      sorot: 'dijamin tanpa endapan lumpur empang',
      penutup: ' berkat sistem filtrasi biologis bertingkat. Berat 1 kg berisi 3-4 ekor ikan.',
      galeri: [detail1, detail2, detail3],
      keunggulan: [
        {
          ikon: Wheat,
          judul: 'Daging Padat & Manis',
          teks: 'Pemberian pakan pelet protein 32%+ & probiotik alami.',
        },
        {
          ikon: Droplets,
          judul: 'Pembersihan Higienis',
          teks: 'Gratis cuci bersih, buang sisik & isi perut tanpa sisa kotoran.',
        },
      ],
      eceran: [1, 2, 3, 4, 5, 7, 8, 10].map((kg) => ({ kg, harga: kg * HARGA_NILA })),
      grosir: [
        { kg: 20, harga: 660000 },
        { kg: 30, harga: 945000 },
        { kg: 50, harga: 1550000 },
        { kg: 100, harga: 3000000 },
      ],
      populer: 5,
      varian: 'Ikan Segar (Utuh / Bersih)',
    },
  },
  {
    slug: 'nila-marinasi-original',
    nama: 'Ikan Nila Marinasi - Varian Original',
    kategori: 'marinasi',
    image: marinasiOriginal,
    status: 'tersedia',
    label: 'Siap Masak',
    meta: { ikon: Package, teks: 'Dijual per kg • Kunyit & Ketumbar Asli' },
    deskripsi:
      'Ikan nila bersih siap goreng atau bakar berbumbu rempah alami original racikan tradisional tanpa pengawet sintetik.',
    highlight: ['Tinggal Goreng / Panggang Tanpa Repot'],
    hargaLabel: 'Harga per kg',
    harga: 45000,
    satuan: '/ kg',
    varianKeranjang: 'Ready to Cook / Bersih Bumbu Alami',
  },
  {
    slug: 'nila-marinasi-pedas-gurih',
    nama: 'Ikan Nila Marinasi - Pedas Gurih',
    kategori: 'marinasi',
    image: marinasiPedas,
    status: 'tersedia',
    label: 'Siap Masak',
    meta: { ikon: Package, teks: 'Dijual per kg • Balado Rempah Alami' },
    deskripsi:
      'Ikan nila segar dibumbui balado pedas gurih kaya rempah Nusantara dengan aroma daun jeruk dan cabai segar terpilih.',
    highlight: [
      'Vacuum Seal Kedap Udara & Higienis',
      'Sangat Cocok untuk Nila Bakar Padang / Panggang',
    ],
    hargaLabel: 'Harga per kg',
    harga: 45000,
    satuan: '/ kg',
    varianKeranjang: 'Ready to Cook / Balado Pedas Gurih',
  },
  {
    slug: 'gurame-fresh',
    nama: 'Ikan Gurame Fresh',
    kategori: 'lainnya',
    image: gurame,
    status: 'musiman',
    meta: { ikon: Ruler, teks: 'Bobot 500g - 800g per ekor • Daging Halus Lembut' },
    deskripsi:
      'Hasil panen berkala kolam air tawar alami. Karakter daging gurih dengan tekstur lembut khas gurame segar pilihan.',
    highlight: [],
    hargaLabel: 'Estimasi harga',
    harga: 65000,
    satuan: '/ kg',
  },
  {
    slug: 'lele-fresh',
    nama: 'Ikan Lele Fresh',
    kategori: 'lainnya',
    image: lele,
    status: 'restock',
    meta: { ikon: Ruler, teks: 'Ukuran Konsumsi 6-8 ekor / KG • Daging Kesat' },
    deskripsi:
      'Ikan lele dibudidayakan dalam sirkulasi bioflok air bersih oksigen tinggi. Daging padat, higienis, dan bebas bau lumpur.',
    highlight: [],
    hargaLabel: 'Harga terakhir',
    harga: 28000,
    satuan: '/ kg',
  },
]

export function cariProduk(slug) {
  return daftarProduk.find((p) => p.slug === slug)
}
// Menimpa data contoh di atas dengan data dari backend (GET /api/produk).
// Data tampilan yang tidak dikirim backend (ikon, galeri, teks detail) tetap memakai
// data contoh. Produk baru dari backend yang belum ada di sini ditambahkan dengan tampilan dasar.
// Dipanggil sekali di main.jsx sebelum website ditampilkan.
export function terapkanDataApi(daftarApi) {
  for (const api of daftarApi) {
    const isi = Object.fromEntries(Object.entries(api).filter(([, v]) => v !== undefined && v !== null))
    delete isi.stokKg
    delete isi.grosir
    const lokal = cariProduk(api.slug)

    if (lokal) {
      Object.assign(lokal, isi)
      // Tabel harga eceran di halaman Detail ikut harga terbaru
      if (lokal.detail && api.harga != null) {
        lokal.detail.eceran = lokal.detail.eceran.map(({ kg }) => ({ kg, harga: kg * api.harga }))
      }
      if (lokal.detail && Array.isArray(api.grosir) && api.grosir.length > 0) {
        lokal.detail.grosir = api.grosir
      }
    } else {
      daftarProduk.push({
        kategori: 'lainnya',
        status: 'tersedia',
        meta: { ikon: Package, teks: 'Dijual per kg' },
        deskripsi: '',
        highlight: [],
        hargaLabel: 'Harga',
        satuan: '/ kg',
        ...isi,
      })
    }
  }
}
