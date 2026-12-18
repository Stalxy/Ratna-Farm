import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, ChevronLeft, ChevronRight, Clock } from 'lucide-react'
import { useAdmin } from '../../context/AdminContext'
import { rupiah, tanggalPanjang } from '../../utils/format'
import {
  STATUS_PESANAN_LABEL, STATUS_BAYAR_LABEL, NADA_STATUS_PESANAN, NADA_STATUS_BAYAR, METODE_TERIMA_LABEL,
} from '../../data/adminData'
import { JudulHalaman, Kartu, Lencana, Kosong, WadahTabel, inputAdmin, th, td } from '../../components/Admin/ui'

const PER_HALAMAN = 12

export default function DaftarPesanan() {
  const { pesanan } = useAdmin()
  const [cari, setCari] = useState('')
  const [status, setStatus] = useState('')
  const [bayar, setBayar] = useState('')
  const [halaman, setHalaman] = useState(1)

  const hasil = useMemo(() => {
    const kata = cari.trim().toLowerCase()
    return pesanan.filter(
      (p) =>
        (!kata || p.id_pesanan.toLowerCase().includes(kata) || p.nama_penerima.toLowerCase().includes(kata)) &&
        (!status || p.status_pesanan === status) &&
        (!bayar || p.status_bayar === bayar),
    )
  }, [pesanan, cari, status, bayar])

  const totalHalaman = Math.max(1, Math.ceil(hasil.length / PER_HALAMAN))
  const aktif = Math.min(halaman, totalHalaman)
  const tampil = hasil.slice((aktif - 1) * PER_HALAMAN, aktif * PER_HALAMAN)

  // Setiap filter berubah, kembali ke halaman 1
  const dengan = (setter) => (e) => {
    setter(e.target.value)
    setHalaman(1)
  }

  return (
    <>
      <JudulHalaman
        judul="Daftar Pesanan"
        deskripsi="Pesanan hanya bisa diproses bila status bayar Terbayar. Status bayar terisi otomatis dari Midtrans."
      />

      <Kartu>
        <div className="mb-4 grid gap-3 md:grid-cols-[minmax(0,1fr)_200px_200px]">
          <div className="relative">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-mako" />
            <input
              value={cari}
              onChange={dengan(setCari)}
              placeholder="Cari ID pesanan atau nama penerima"
              className={`${inputAdmin} pl-9`}
            />
          </div>
          <select value={status} onChange={dengan(setStatus)} className={inputAdmin} aria-label="Filter status pesanan">
            <option value="">Semua status pesanan</option>
            {Object.entries(STATUS_PESANAN_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
          <select value={bayar} onChange={dengan(setBayar)} className={inputAdmin} aria-label="Filter status bayar">
            <option value="">Semua status bayar</option>
            {Object.entries(STATUS_BAYAR_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
        </div>

        {tampil.length === 0 ? (
          <Kosong teks="Tidak ada pesanan yang cocok dengan filter." />
        ) : (
          <WadahTabel>
            <thead>
              <tr className="border-b border-zumthor">
                <th className={th}>ID / Tanggal</th>
                <th className={th}>Penerima</th>
                <th className={th}>Terima</th>
                <th className={th}>Total</th>
                <th className={th}>Bayar</th>
                <th className={th}>Status</th>
              </tr>
            </thead>
            <tbody>
              {tampil.map((p) => (
                <tr key={p.id_pesanan} className="border-b border-zumthor/60 last:border-0 hover:bg-zumthor/40">
                  <td className={td}>
                    <Link to={`/admin/pesanan/${p.id_pesanan}`} className="font-bold text-pelorous hover:underline">
                      #{p.id_pesanan}
                    </Link>
                    <p className="text-[10px] text-mako">{tanggalPanjang(p.tanggal)}</p>
                  </td>
                  <td className={td}>{p.nama_penerima}</td>
                  <td className={td}>{METODE_TERIMA_LABEL[p.metode_terima]}</td>
                  <td className={`${td} font-bold`}>{rupiah(p.total)}</td>
                  <td className={td}>
                    <Lencana tone={NADA_STATUS_BAYAR[p.status_bayar]}>{STATUS_BAYAR_LABEL[p.status_bayar]}</Lencana>
                  </td>
                  <td className={td}>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <Lencana tone={NADA_STATUS_PESANAN[p.status_pesanan]}>{STATUS_PESANAN_LABEL[p.status_pesanan]}</Lencana>
                      {p.is_preorder && (
                        <span title="Mengandung varian marinasi (Pre-Order 1 hari)" className="text-pelorous">
                          <Clock size={13} />
                        </span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </WadahTabel>
        )}

        <div className="mt-4 flex items-center justify-between font-inter text-xs text-mako">
          <p>{hasil.length} pesanan</p>
          <div className="flex items-center gap-2">
            <button
              aria-label="Halaman sebelumnya"
              disabled={aktif === 1}
              onClick={() => setHalaman(aktif - 1)}
              className="rounded-lg p-1.5 text-zodiac hover:bg-zumthor disabled:opacity-40"
            >
              <ChevronLeft size={16} />
            </button>
            <span>Halaman {aktif} / {totalHalaman}</span>
            <button
              aria-label="Halaman berikutnya"
              disabled={aktif === totalHalaman}
              onClick={() => setHalaman(aktif + 1)}
              className="rounded-lg p-1.5 text-zodiac hover:bg-zumthor disabled:opacity-40"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </Kartu>
    </>
  )
}
