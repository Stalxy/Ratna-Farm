import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { useKeranjang } from '../context/KeranjangContext'
import { usePesanan } from '../context/PesananContext'
import { TITIK_FARM } from '../data/pengiriman'
import { hitungJarakKm, hitungOngkir } from '../utils/ongkir'
import { jamWib } from '../utils/format'
import FormPenerima from '../components/Checkout/FormPenerima'
import MetodeTerima from '../components/Checkout/MetodeTerima'
import FormAlamat from '../components/Checkout/FormAlamat'
import RingkasanPesanan from '../components/Checkout/RingkasanPesanan'
import PopupQris from '../components/Checkout/PopupQris'
import NotifBerhasil from '../components/Checkout/NotifBerhasil'

// Keranjang kosong -> kembali ke halaman Keranjang.
export default function Checkout() {
  const { items } = useKeranjang()
  if (items.length === 0) return <Navigate to="/keranjang" replace />
  return <CheckoutIsi />
}

function CheckoutIsi() {
  const navigate = useNavigate()
  const { items, subtotal, kosongkan } = useKeranjang()
  const { tambahPesanan, perbaruiPesanan } = usePesanan()

  const [kode] = useState(() => `RF-${Math.floor(10000 + Math.random() * 90000)}`)
  const [form, setForm] = useState({ nama: '', whatsapp: '', catatan: '' })
  const [alamat, setAlamat] = useState({ alamat: '', kota: '', kodePos: '' })
  const [titik, setTitik] = useState(null) // { lat, lng } atau null
  const [titikWajib, setTitikWajib] = useState(false)
  const [terima, setTerima] = useState('diantar') // 'diantar' | 'ambil'
  const [waktu, setWaktu] = useState('pagi')
  const [popup, setPopup] = useState(null) // null | 'qris' | 'sukses'

  const diantar = terima === 'diantar'
  const kgTotal = items.reduce((jumlah, i) => jumlah + i.kg, 0)

  // Ongkir mengikuti aturan analisis: dihitung dari jarak titik lokasi dan total berat.
  // Nanti jarak berasal dari Maps API di backend, dan backend menghitung ulang.
  const jarakKm = diantar && titik ? hitungJarakKm(TITIK_FARM, titik) : null
  const { ongkir, keterangan } = hitungOngkir({ jarakKm, beratKg: kgTotal, metode: terima })
  const total = subtotal + (ongkir ?? 0)

  function ubahForm(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }
  function ubahAlamat(e) {
    setAlamat({ ...alamat, [e.target.name]: e.target.value })
  }

  // Klik "Buat Pesanan": pesanan DISIMPAN DULU (status Baru, bayar Belum dibayar),
  // lalu pelanggan membayar lewat QRIS. Sama seperti urutan di activity diagram.
  function buatPesanan(e) {
    e.preventDefault()
    if (popup) return
    if (diantar && !titik) {
      setTitikWajib(true)
      return
    }
    const iso = new Date().toISOString()
    tambahPesanan({
      kode,
      dibuat: iso,
      items: items.map(({ slug, varian, hargaPerKg, kg }) => ({ slug, varian, hargaPerKg, kg })),
      ongkir: ongkir ?? 0,
      jarakKm,
      metodeBayar: 'qris',
      statusBayar: 'belum_dibayar',
      metodeTerima: terima,
      waktuPanen: waktu,
      status: 'baru',
      tahap: 0,
      jam: [jamWib(iso)],
      estimasi: 'Menunggu pembayaran',
      penerima: {
        nama: form.nama,
        whatsapp: `+62${form.whatsapp.replace(/^0/, '')}`,
        alamat: diantar
          ? `${alamat.alamat}, ${alamat.kota} ${alamat.kodePos}`
          : 'Ambil sendiri di Kolam Ratna Farm',
        catatan: form.catatan,
      },
      lokasi: diantar ? { ...titik, kota: alamat.kota, kodePos: alamat.kodePos } : null,
    })
    setPopup('qris')
  }

  // Keluar dari Checkout: keranjang dikosongkan, lalu buka halaman Lacak
  function keLacak() {
    kosongkan()
    navigate(`/lacak-pesanan?kode=${kode}`)
  }

  const estimasiLunas = diantar ? 'Estimasi 60 - 90 Menit Setelah Panen' : 'Ambil di kolam sesuai jadwal panen'

  return (
    <div className="bg-zumthor">
      <div className="mx-auto max-w-7xl px-4 py-8 md:px-8">
        <Link to="/keranjang" aria-label="Kembali ke keranjang" className="inline-flex text-zodiac">
          <ArrowLeft size={20} />
        </Link>
        <h1 className="mt-3 font-jakarta text-3xl font-extrabold text-zodiac md:text-4xl">
          Checkout Pesanan
        </h1>
        <p className="mt-2 max-w-xl font-inter text-sm leading-relaxed text-mako">
          Isi data pengiriman dan tentukan jadwal panen segar. ID transaksi otomatis diterbitkan
          langsung tanpa registrasi akun.
        </p>

        <form onSubmit={buatPesanan} className="mt-8 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
          <div className="space-y-6">
            <FormPenerima form={form} onChange={ubahForm} />
            <MetodeTerima metode={terima} onMetode={setTerima} waktu={waktu} onWaktu={setWaktu} />
            {diantar && (
              <FormAlamat
                alamat={alamat}
                onChange={ubahAlamat}
                titik={titik}
                onTitik={setTitik}
                jarakKm={jarakKm}
                titikWajib={titikWajib}
              />
            )}
          </div>

          <RingkasanPesanan
            kode={kode}
            items={items}
            kgTotal={kgTotal}
            subtotal={subtotal}
            ongkir={ongkir}
            ketOngkir={keterangan}
            total={total}
            sedangBuat={popup !== null}
          />
        </form>
      </div>

      {popup === 'qris' && (
        <PopupQris
          kode={kode}
          total={total}
          onTutup={keLacak}
          onBerhasil={() => {
            perbaruiPesanan(kode, { statusBayar: 'terbayar', tahap: 1, estimasi: estimasiLunas })
            setPopup('sukses')
          }}
          onGagal={() => perbaruiPesanan(kode, { statusBayar: 'gagal' })}
          onBayarUlang={() => perbaruiPesanan(kode, { statusBayar: 'belum_dibayar' })}
        />
      )}
      {popup === 'sukses' && <NotifBerhasil onTutup={keLacak} />}
    </div>
  )
}