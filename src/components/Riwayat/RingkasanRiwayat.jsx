import { fmtKg } from '../../utils/format'

export default function RingkasanRiwayat({ aktif, selesai, totalKg }) {
  const kartu = [
    { judul: 'Pesanan Aktif', nilai: aktif, catatan: 'Live Track' },
    { judul: 'Total Transaksi Selesai', nilai: selesai, catatan: 'Pesanan Diterima' },
    { judul: 'Total Pembelian Komoditas', nilai: `${fmtKg(totalKg)} KG`, catatan: 'Nila Bioflok' },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {kartu.map((k) => (
        <div key={k.judul} className="rounded-2xl bg-white p-4 shadow-sm">
          <p className="font-jakarta text-[10px] font-bold uppercase tracking-wide text-mako">{k.judul}</p>
          <p className="mt-2 flex items-end gap-2">
            <span className="font-jakarta text-4xl font-extrabold text-zodiac">{k.nilai}</span>
            <span className="mb-1.5 rounded bg-pelorous/15 px-1.5 py-0.5 font-jakarta text-[9px] font-bold text-pelorous">
              {k.catatan}
            </span>
          </p>
        </div>
      ))}
    </div>
  )
}