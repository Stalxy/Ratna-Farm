import { Link } from 'react-router-dom'
import { ClipboardCheck, Hourglass, Wallet, TrendingUp, TriangleAlert, BellRing } from 'lucide-react'
import { useAdmin } from '../../context/AdminContext'
import { useAdminAuth } from '../../context/AdminAuthContext'
import { hitungPenjualan, awalHari } from '../../utils/laporan'
import { rupiah, tanggalPanjang } from '../../utils/format'
import {
  STATUS_PESANAN_LABEL, STATUS_BAYAR_LABEL, NADA_STATUS_PESANAN, NADA_STATUS_BAYAR,
  ALASAN_ALERT_LABEL, STOK_MENIPIS_KG,
} from '../../data/adminData'
import { JudulHalaman, Kartu, KartuAngka, Lencana, Kosong, WadahTabel, th, td } from '../../components/Admin/ui'

export default function Dashboard() {
  const { admin } = useAdminAuth()
  const { pesanan, produk, stokTersedia, daftarAlert } = useAdmin()

  const hariIni = awalHari()
  const awalBulan = new Date(hariIni.getFullYear(), hariIni.getMonth(), 1)
  const terjual = hitungPenjualan(pesanan)
  const jumlahDi = (dari) => terjual.filter((p) => new Date(p.tanggal) >= dari).reduce((j, p) => j + p.total, 0)

  const siapDiproses = pesanan.filter((p) => p.status_pesanan === 'BARU' && p.status_bayar === 'TERBAYAR').length
  const menungguBayar = pesanan.filter((p) => p.status_bayar === 'BELUM_DIBAYAR' && p.status_pesanan !== 'DIBATALKAN').length

  // Hanya produk segar yang punya stok sendiri; marinasi ikut stok segar
  const stokBermasalah = produk
    .filter((p) => p.varian === 'SEGAR')
    .map((p) => ({ ...p, stok: stokTersedia(p) }))
    .filter((p) => p.stok <= STOK_MENIPIS_KG || p.status === 'HABIS')

  const alertBaru = daftarAlert.filter((a) => a.status === 'TERKIRIM')

  return (
    <>
      <JudulHalaman
        judul="Dashboard"
        deskripsi={`Selamat datang, ${admin?.nama}. Ringkasan operasional Ratna Farm hari ini.`}
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KartuAngka ikon={ClipboardCheck} label="Siap diproses" nilai={siapDiproses} catatan="Sudah terbayar, status Baru" warna="bg-pelorous" />
        <KartuAngka ikon={Hourglass} label="Menunggu pembayaran" nilai={menungguBayar} catatan="Otomatis dari Midtrans" warna="bg-amber-500" />
        <KartuAngka ikon={Wallet} label="Pendapatan hari ini" nilai={rupiah(jumlahDi(hariIni))} />
        <KartuAngka ikon={TrendingUp} label="Pendapatan bulan ini" nilai={rupiah(jumlahDi(awalBulan))} warna="bg-chateau" />
      </div>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <Kartu
          judul="Pesanan Terbaru"
          aksi={<Link to="/admin/pesanan" className="font-jakarta text-xs font-bold text-pelorous hover:underline">Lihat semua</Link>}
        >
          {pesanan.length === 0 ? (
            <Kosong teks="Belum ada pesanan." />
          ) : (
            <WadahTabel>
              <thead>
                <tr className="border-b border-zumthor">
                  <th className={th}>ID</th>
                  <th className={th}>Penerima</th>
                  <th className={th}>Total</th>
                  <th className={th}>Bayar</th>
                  <th className={th}>Status</th>
                </tr>
              </thead>
              <tbody>
                {pesanan.slice(0, 6).map((p) => (
                  <tr key={p.id_pesanan} className="border-b border-zumthor/60 last:border-0">
                    <td className={td}>
                      <Link to={`/admin/pesanan/${p.id_pesanan}`} className="font-bold text-pelorous hover:underline">
                        #{p.id_pesanan}
                      </Link>
                      <p className="text-[10px] text-mako">{tanggalPanjang(p.tanggal)}</p>
                    </td>
                    <td className={td}>{p.nama_penerima}</td>
                    <td className={`${td} font-bold`}>{rupiah(p.total)}</td>
                    <td className={td}><Lencana tone={NADA_STATUS_BAYAR[p.status_bayar]}>{STATUS_BAYAR_LABEL[p.status_bayar]}</Lencana></td>
                    <td className={td}><Lencana tone={NADA_STATUS_PESANAN[p.status_pesanan]}>{STATUS_PESANAN_LABEL[p.status_pesanan]}</Lencana></td>
                  </tr>
                ))}
              </tbody>
            </WadahTabel>
          )}
        </Kartu>

        <div className="space-y-6">
          <Kartu
            judul="Peringatan Stok"
            aksi={<Link to="/admin/produk" className="font-jakarta text-xs font-bold text-pelorous hover:underline">Kelola</Link>}
          >
            {stokBermasalah.length === 0 ? (
              <p className="font-inter text-xs text-mako">Semua stok aman.</p>
            ) : (
              <ul className="space-y-3">
                {stokBermasalah.map((p) => (
                  <li key={p.id_produk} className="flex items-center gap-3">
                    <TriangleAlert size={16} className={p.stok === 0 ? 'text-thunderbird' : 'text-amber-500'} />
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-jakarta text-xs font-bold text-zodiac">{p.nama}</p>
                      <p className="font-inter text-[11px] text-mako">
                        {p.stok === 0 ? 'Stok habis' : `Sisa ${p.stok} kg`}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </Kartu>

          <Kartu
            judul="Alert Calon Mitra"
            aksi={<Link to="/admin/alert" className="font-jakarta text-xs font-bold text-pelorous hover:underline">Buka</Link>}
          >
            {alertBaru.length === 0 ? (
              <p className="font-inter text-xs text-mako">Tidak ada alert yang perlu ditindaklanjuti.</p>
            ) : (
              <ul className="space-y-3">
                {alertBaru.slice(0, 3).map((a) => (
                  <li key={a.id_alert} className="flex gap-3">
                    <BellRing size={16} className="mt-0.5 shrink-0 text-pelorous" />
                    <div className="min-w-0">
                      <p className="font-jakarta text-xs font-bold text-zodiac">{a.nama_calon_mitra}</p>
                      <p className="font-inter text-[11px] text-mako">{ALASAN_ALERT_LABEL[a.alasan]}</p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </Kartu>
        </div>
      </div>
    </>
  )
}
