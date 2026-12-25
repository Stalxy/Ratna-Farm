import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, MapPin, Phone, Clock, Info, CircleCheck, CircleX, FlaskConical } from 'lucide-react'
import { useAdmin } from '../../context/AdminContext'
import { isMarinasi } from '../../data/stok'
import { ALUR_STATUS } from '../../utils/adapterPesanan'
import { rupiah, tanggalPanjang, jamWib } from '../../utils/format'
import {
  STATUS_PESANAN_LABEL, STATUS_BAYAR_LABEL, NADA_STATUS_PESANAN, NADA_STATUS_BAYAR, METODE_TERIMA_LABEL,
} from '../../data/adminData'
import { JudulHalaman, Kartu, Lencana, Tombol, Isian, inputAdmin } from '../../components/Admin/ui'

export default function DetailPesanan() {
  const { kode } = useParams()
  const { cariPesananAdmin, ubahStatusPesanan, simulasiNotifikasiMidtrans } = useAdmin()
  const p = cariPesananAdmin(kode)
  const [catatan, setCatatan] = useState('')
  const [pesan, setPesan] = useState(null) // { ok, teks }

  if (!p) {
    return (
      <div className="py-16 text-center">
        <p className="font-jakarta text-xl font-extrabold text-zodiac">Pesanan tidak ditemukan</p>
        <Link to="/admin/pesanan" className="mt-3 inline-block font-jakarta text-sm font-bold text-pelorous hover:underline">
          Kembali ke daftar pesanan
        </Link>
      </div>
    )
  }

  const lunas = p.status_bayar === 'TERBAYAR'
  const indeks = ALUR_STATUS.indexOf(p.status_pesanan)
  const berikutnya = indeks >= 0 && indeks < ALUR_STATUS.length - 1 ? ALUR_STATUS[indeks + 1] : null
  const bisaBatal = ['BARU', 'DIPROSES'].includes(p.status_pesanan)
  const subtotal = p.items.reduce((j, i) => j + i.subtotal, 0)
  const adaSegar = p.items.some((i) => !i.slug.includes('marinasi') && !isMarinasi(i.slug))

  function ubah(statusBaru) {
    const hasil = ubahStatusPesanan(p.id_pesanan, statusBaru, catatan)
    setPesan({ ok: hasil.ok, teks: hasil.ok ? `Status diubah menjadi "${STATUS_PESANAN_LABEL[statusBaru]}".` : hasil.pesan })
    if (hasil.ok) setCatatan('')
  }

  const labelAksi = {
    DIPROSES: 'Mulai Proses Pesanan',
    DIKIRIM_SIAP_DIAMBIL: p.metode_terima === 'DIANTAR' ? 'Tandai Dikirim' : 'Tandai Siap Diambil',
    SELESAI: 'Tandai Selesai',
  }

  return (
    <>
      <Link to="/admin/pesanan" className="mb-3 inline-flex items-center gap-1.5 font-jakarta text-xs font-bold text-zodiac hover:underline">
        <ArrowLeft size={14} /> Daftar pesanan
      </Link>
      <JudulHalaman
        judul={`Pesanan #${p.id_pesanan}`}
        deskripsi={`Dibuat ${tanggalPanjang(p.tanggal)}, ${jamWib(p.tanggal)}`}
        aksi={
          <div className="flex gap-2">
            <Lencana tone={NADA_STATUS_BAYAR[p.status_bayar]}>{STATUS_BAYAR_LABEL[p.status_bayar]}</Lencana>
            <Lencana tone={NADA_STATUS_PESANAN[p.status_pesanan]}>{STATUS_PESANAN_LABEL[p.status_pesanan]}</Lencana>
          </div>
        }
      />

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-6">
          <Kartu judul="Item Pesanan">
            <ul className="divide-y divide-zumthor">
              {p.items.map((i) => (
                <li key={i.slug + i.varian} className="flex items-start justify-between gap-4 py-3">
                  <div>
                    <p className="font-jakarta text-sm font-bold text-zodiac">{i.nama}</p>
                    <p className="font-inter text-[11px] text-mako">{i.varian}</p>
                    <p className="mt-1 font-inter text-[11px] text-mako">{i.jumlah_kg} kg × {rupiah(i.harga_satuan)}</p>
                  </div>
                  <p className="font-jakarta text-sm font-extrabold text-zodiac">{rupiah(i.subtotal)}</p>
                </li>
              ))}
            </ul>
            <dl className="mt-2 space-y-1.5 border-t border-zumthor pt-4 font-inter text-sm">
              <div className="flex justify-between text-mako"><dt>Subtotal</dt><dd>{rupiah(subtotal)}</dd></div>
              <div className="flex justify-between text-mako">
                <dt>Ongkir</dt><dd>{p.biaya_ongkir === 0 ? 'Rp 0' : rupiah(p.biaya_ongkir)}</dd>
              </div>
              <div className="flex justify-between font-jakarta text-base font-extrabold text-zodiac">
                <dt>Total</dt><dd>{rupiah(p.total)}</dd>
              </div>
            </dl>
          </Kartu>

          {p.is_preorder && (
            <div className="flex gap-3 rounded-2xl bg-pelorous/10 p-5">
              <Clock size={20} className="mt-0.5 shrink-0 text-pelorous" />
              <div className="font-inter text-xs leading-relaxed text-zodiac">
                <p className="font-jakarta text-sm font-extrabold">Pesanan Pre-Order (varian marinasi, PO 1 hari)</p>
                <p className="mt-1">
                  {p.estimasi_siap
                    ? `Estimasi siap: ${tanggalPanjang(p.estimasi_siap)}, ${jamWib(p.estimasi_siap)} (1 hari setelah lunas).`
                    : 'Estimasi siap dihitung otomatis saat pembayaran lunas.'}
                </p>
                {adaSegar && (
                  <p className="mt-1 font-semibold">
                    Item segar di pesanan ini ditahan dan dikirim bersamaan dengan marinasi.
                  </p>
                )}
              </div>
            </div>
          )}

          <Kartu judul="Riwayat Status">
            <ol className="space-y-4">
              {[...p.riwayat].reverse().map((r, n) => (
                <li key={n} className="flex gap-3">
                  <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-pelorous" />
                  <div>
                    <p className="font-jakarta text-xs font-bold text-zodiac">
                      {r.status_lama ? `${STATUS_PESANAN_LABEL[r.status_lama]} → ` : ''}
                      {STATUS_PESANAN_LABEL[r.status_baru]}
                    </p>
                    <p className="font-inter text-[11px] text-mako">
                      {tanggalPanjang(r.waktu_ubah)}, {jamWib(r.waktu_ubah)}
                      {r.id_admin_pengubah ? ` · oleh admin #${r.id_admin_pengubah}` : ' · sistem'}
                    </p>
                    {r.catatan && <p className="mt-0.5 font-inter text-[11px] italic text-mako">"{r.catatan}"</p>}
                  </div>
                </li>
              ))}
            </ol>
          </Kartu>
        </div>

        <div className="space-y-6">
          <Kartu judul="Ubah Status Pesanan">
            {!lunas && p.status_pesanan !== 'DIBATALKAN' && (
              <p className="mb-4 flex gap-2 rounded-xl bg-amber-50 p-3 font-inter text-xs text-amber-800">
                <Info size={16} className="mt-0.5 shrink-0" />
                Pesanan TIDAK diproses sampai pembayaran masuk otomatis dari Midtrans (atau hubungi pelanggan via WhatsApp).
              </p>
            )}

            {berikutnya || bisaBatal ? (
              <div className="space-y-3">
                <Isian label="Catatan (opsional)">
                  <input value={catatan} onChange={(e) => setCatatan(e.target.value)} className={inputAdmin} placeholder="Contoh: dikirim kurir internal" />
                </Isian>
                {berikutnya && (
                  <Tombol className="w-full" disabled={!lunas} onClick={() => ubah(berikutnya)}>
                    {labelAksi[berikutnya]}
                  </Tombol>
                )}
                {bisaBatal && (
                  <Tombol
                    varian="garis"
                    className="w-full !text-thunderbird"
                    onClick={() => window.confirm('Batalkan pesanan ini?') && ubah('DIBATALKAN')}
                  >
                    Batalkan Pesanan
                  </Tombol>
                )}
              </div>
            ) : (
              <p className="font-inter text-xs text-mako">Pesanan ini sudah final ({STATUS_PESANAN_LABEL[p.status_pesanan]}).</p>
            )}

            {pesan && (
              <p className={`mt-3 flex items-start gap-2 font-inter text-xs font-medium ${pesan.ok ? 'text-chateau' : 'text-thunderbird'}`}>
                {pesan.ok ? <CircleCheck size={15} className="mt-0.5 shrink-0" /> : <CircleX size={15} className="mt-0.5 shrink-0" />}
                {pesan.teks}
              </p>
            )}
          </Kartu>

          <Kartu judul="Penerima">
            <div className="space-y-3 font-inter text-sm text-zodiac">
              <p className="font-jakarta font-bold">{p.nama_penerima}</p>
              <p className="flex items-center gap-2 text-xs text-mako"><Phone size={14} className="text-pelorous" />{p.no_kontak}</p>
              <p className="text-xs"><span className="font-bold">{METODE_TERIMA_LABEL[p.metode_terima]}</span></p>
              {p.alamat && (
                <p className="flex gap-2 text-xs text-mako">
                  <MapPin size={14} className="mt-0.5 shrink-0 text-pelorous" />
                  {p.alamat.alamat_lengkap}
                </p>
              )}
              {p.catatan && <p className="text-xs italic text-mako">Catatan: {p.catatan}</p>}
            </div>
          </Kartu>

          <Kartu judul="Pembayaran">
            <dl className="space-y-1.5 font-inter text-xs">
              <div className="flex justify-between"><dt className="text-mako">Metode</dt><dd className="font-bold uppercase text-zodiac">{p.metode_bayar}</dd></div>
              <div className="flex justify-between"><dt className="text-mako">Status</dt>
                <dd><Lencana tone={NADA_STATUS_BAYAR[p.status_bayar]}>{STATUS_BAYAR_LABEL[p.status_bayar]}</Lencana></dd>
              </div>
              <div className="flex justify-between"><dt className="text-mako">Waktu lunas</dt>
                <dd className="font-semibold text-zodiac">{p.waktu_bayar ? `${tanggalPanjang(p.waktu_bayar)}, ${jamWib(p.waktu_bayar)}` : '-'}</dd>
              </div>
            </dl>

            {/* Alat bantu uji: di sistem asli status bayar datang otomatis dari Midtrans */}
            <div className="mt-4 rounded-xl border border-dashed border-mako/30 p-3">
              <p className="flex items-center gap-1.5 font-jakarta text-[10px] font-bold uppercase tracking-wide text-mako">
                <FlaskConical size={12} /> Mode simulasi
              </p>
              <p className="mt-1 font-inter text-[11px] text-mako">
                Meniru notifikasi Midtrans untuk uji coba. Hapus bagian ini saat backend tersambung.
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                <Tombol varian="pelan" onClick={() => simulasiNotifikasiMidtrans(p.id_pesanan, 'TERBAYAR')}>Terbayar</Tombol>
                <Tombol varian="pelan" onClick={() => simulasiNotifikasiMidtrans(p.id_pesanan, 'GAGAL')}>Gagal</Tombol>
                <Tombol varian="pelan" onClick={() => simulasiNotifikasiMidtrans(p.id_pesanan, 'BELUM_DIBAYAR')}>Pending</Tombol>
              </div>
            </div>
          </Kartu>
        </div>
      </div>
    </>
  )
}
