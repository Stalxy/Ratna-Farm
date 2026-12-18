import { useMemo, useState } from 'react'
import { Wallet, ShoppingBag, Receipt } from 'lucide-react'
import { useAdmin } from '../../context/AdminContext'
import { susunLaporan } from '../../utils/laporan'
import { rupiah } from '../../utils/format'
import { JudulHalaman, Kartu, KartuAngka, Kosong, WadahTabel, th, td } from '../../components/Admin/ui'

const singkat = (n) => (n >= 1_000_000 ? `${(n / 1_000_000).toFixed(n % 1_000_000 ? 1 : 0)} jt` : n >= 1000 ? `${Math.round(n / 1000)} rb` : String(n))

// Grafik batang + garis tren, digambar dengan SVG (tanpa library tambahan)
function GrafikTren({ deret }) {
  const L = 640, T = 210, kiri = 44, bawah = 28, atas = 12
  const tinggi = T - bawah - atas
  const lebar = L - kiri - 8
  const maks = Math.max(...deret.map((d) => d.total), 1)
  const skala = Math.ceil(maks / 4 / 10000) * 10000 * 4 || 1
  const langkah = lebar / deret.length
  const y = (v) => atas + tinggi - (v / skala) * tinggi
  const titik = deret.map((d, i) => `${kiri + langkah * i + langkah / 2},${y(d.total)}`).join(' ')

  return (
    <svg viewBox={`0 0 ${L} ${T}`} role="img" aria-label="Grafik tren penjualan" className="w-full">
      {[0, 1, 2, 3, 4].map((n) => {
        const nilai = (skala / 4) * n
        return (
          <g key={n}>
            <line x1={kiri} x2={L - 8} y1={y(nilai)} y2={y(nilai)} stroke="#e5eeff" />
            <text x={kiri - 6} y={y(nilai) + 3} textAnchor="end" fontSize="9" fill="#44474f">{singkat(nilai)}</text>
          </g>
        )
      })}
      {deret.map((d, i) => {
        const x = kiri + langkah * i + langkah * 0.2
        const w = langkah * 0.6
        return (
          <g key={d.kunci}>
            <rect x={x} y={y(d.total)} width={w} height={Math.max(0, atas + tinggi - y(d.total))} rx="3" fill="#102d5a" opacity="0.85">
              <title>{`${d.label}: ${rupiah(d.total)} (${d.jumlah} pesanan)`}</title>
            </rect>
            <text x={x + w / 2} y={T - 10} textAnchor="middle" fontSize="9" fill="#44474f">{d.label}</text>
          </g>
        )
      })}
      <polyline points={titik} fill="none" stroke="#3caabd" strokeWidth="2" strokeLinejoin="round" />
      {deret.map((d, i) => (
        <circle key={d.kunci} cx={kiri + langkah * i + langkah / 2} cy={y(d.total)} r="3" fill="#3caabd" />
      ))}
    </svg>
  )
}

export default function Laporan() {
  const { pesanan } = useAdmin()
  const [periode, setPeriode] = useState('harian')
  const laporan = useMemo(() => susunLaporan(pesanan, periode), [pesanan, periode])

  const keterangan = periode === 'harian' ? '14 hari terakhir' : '6 bulan terakhir'

  return (
    <>
      <JudulHalaman
        judul="Laporan Penjualan"
        deskripsi="Hanya pesanan berstatus Terbayar (dan tidak dibatalkan) yang dihitung ke rekap penjualan."
        aksi={
          <div className="flex rounded-xl bg-white p-1 shadow-sm" role="tablist" aria-label="Periode laporan">
            {[['harian', 'Harian'], ['bulanan', 'Bulanan']].map(([id, label]) => (
              <button
                key={id}
                role="tab"
                aria-selected={periode === id}
                onClick={() => setPeriode(id)}
                className={`rounded-lg px-4 py-1.5 font-jakarta text-xs font-bold transition ${
                  periode === id ? 'bg-zodiac text-white' : 'text-zodiac hover:bg-zumthor'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        }
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <KartuAngka ikon={Wallet} label="Total pendapatan" nilai={rupiah(laporan.totalPendapatan)} catatan={keterangan} warna="bg-chateau" />
        <KartuAngka ikon={ShoppingBag} label="Jumlah pesanan" nilai={laporan.jumlahPesanan} catatan={keterangan} warna="bg-pelorous" />
        <KartuAngka ikon={Receipt} label="Rata-rata per pesanan" nilai={rupiah(laporan.rataRata)} />
      </div>

      <Kartu judul={`Tren Pendapatan (${keterangan})`} className="mt-6">
        {laporan.jumlahPesanan === 0 ? <Kosong teks="Belum ada penjualan pada periode ini." /> : <GrafikTren deret={laporan.deret} />}
      </Kartu>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-2">
        <Kartu judul="Produk Terlaris">
          {laporan.terlaris.length === 0 ? (
            <Kosong teks="Belum ada data." />
          ) : (
            <WadahTabel>
              <thead>
                <tr className="border-b border-zumthor">
                  <th className={th}>Produk</th>
                  <th className={`${th} text-right`}>Terjual</th>
                  <th className={`${th} text-right`}>Nilai</th>
                </tr>
              </thead>
              <tbody>
                {laporan.terlaris.map((t) => (
                  <tr key={t.nama} className="border-b border-zumthor/60 last:border-0">
                    <td className={td}>{t.nama}</td>
                    <td className={`${td} text-right`}>{t.kg} kg</td>
                    <td className={`${td} text-right font-bold`}>{rupiah(t.nilai)}</td>
                  </tr>
                ))}
              </tbody>
            </WadahTabel>
          )}
        </Kartu>

        <Kartu judul={periode === 'harian' ? 'Rekap per Hari' : 'Rekap per Bulan'}>
          <WadahTabel>
            <thead>
              <tr className="border-b border-zumthor">
                <th className={th}>{periode === 'harian' ? 'Tanggal' : 'Bulan'}</th>
                <th className={`${th} text-right`}>Pesanan</th>
                <th className={`${th} text-right`}>Pendapatan</th>
              </tr>
            </thead>
            <tbody>
              {[...laporan.deret].reverse().map((d) => (
                <tr key={d.kunci} className="border-b border-zumthor/60 last:border-0">
                  <td className={td}>{d.label}</td>
                  <td className={`${td} text-right`}>{d.jumlah}</td>
                  <td className={`${td} text-right font-bold`}>{rupiah(d.total)}</td>
                </tr>
              ))}
            </tbody>
          </WadahTabel>
        </Kartu>
      </div>
    </>
  )
}
