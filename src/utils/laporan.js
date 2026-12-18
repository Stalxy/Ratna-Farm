// Menghitung laporan penjualan dari daftar pesanan (bentuk admin).
// Yang dihitung hanya pesanan TERBAYAR dan tidak dibatalkan,
// sesuai alur: "masukkan transaksi terbayar ke rekap penjualan".

export const hitungPenjualan = (pesanan) =>
  pesanan.filter((p) => p.status_bayar === 'TERBAYAR' && p.status_pesanan !== 'DIBATALKAN')

const kunciHari = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
const kunciBulan = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`

export const awalHari = (d = new Date()) => new Date(d.getFullYear(), d.getMonth(), d.getDate())

// periode: 'harian' (14 hari terakhir) | 'bulanan' (6 bulan terakhir)
export function susunLaporan(pesanan, periode) {
  const terjual = hitungPenjualan(pesanan)
  const sekarang = new Date()
  const wadah = []

  if (periode === 'harian') {
    for (let i = 13; i >= 0; i--) {
      const d = new Date(sekarang.getFullYear(), sekarang.getMonth(), sekarang.getDate() - i)
      wadah.push({
        kunci: kunciHari(d),
        label: d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }),
        total: 0,
        jumlah: 0,
      })
    }
  } else {
    for (let i = 5; i >= 0; i--) {
      const d = new Date(sekarang.getFullYear(), sekarang.getMonth() - i, 1)
      wadah.push({
        kunci: kunciBulan(d),
        label: d.toLocaleDateString('id-ID', { month: 'short', year: '2-digit' }),
        total: 0,
        jumlah: 0,
      })
    }
  }

  const rentang = new Map(wadah.map((w) => [w.kunci, w]))
  const dalamPeriode = []
  for (const p of terjual) {
    const d = new Date(p.tanggal)
    const w = rentang.get(periode === 'harian' ? kunciHari(d) : kunciBulan(d))
    if (!w) continue
    w.total += p.total
    w.jumlah += 1
    dalamPeriode.push(p)
  }

  // Produk terlaris (berdasarkan kg dan nilai)
  const perProduk = new Map()
  for (const p of dalamPeriode) {
    for (const it of p.items) {
      const baris = perProduk.get(it.nama) ?? { nama: it.nama, kg: 0, nilai: 0 }
      baris.kg += it.jumlah_kg
      baris.nilai += it.subtotal
      perProduk.set(it.nama, baris)
    }
  }

  const totalPendapatan = wadah.reduce((j, w) => j + w.total, 0)
  const jumlahPesanan = wadah.reduce((j, w) => j + w.jumlah, 0)
  return {
    deret: wadah,
    totalPendapatan,
    jumlahPesanan,
    rataRata: jumlahPesanan ? Math.round(totalPendapatan / jumlahPesanan) : 0,
    terlaris: [...perProduk.values()].sort((a, b) => b.nilai - a.nilai),
  }
}
