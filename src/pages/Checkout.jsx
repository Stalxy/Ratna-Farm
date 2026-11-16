import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { useKeranjang } from '../context/KeranjangContext'
import { usePesanan } from '../context/PesananContext'
import { ONGKIR_ANTAR } from '../data/pembayaran'
import { jamWib } from '../utils/format'
import FormPenerima from '../components/Checkout/FormPenerima'
import MetodeTerima from '../components/Checkout/MetodeTerima'
import RingkasanPesanan from '../components/Checkout/RingkasanPesanan'
import PopupQris from '../components/Checkout/PopupQris'
import PopupTransfer from '../components/Checkout/PopupTransfer'
import NotifBerhasil from '../components/Checkout/NotifBerhasil'

export default function Checkout() {
  const { items } = useKeranjang()
  if (items.length === 0) return <Navigate to="/keranjang" replace />
  return <CheckoutIsi />
}

function CheckoutIsi() {
  const navigate = useNavigate()
  const { items, subtotal, kosongkan } = useKeranjang()
  const { tambahPesanan } = usePesanan()

  // ID transaksi dibuat sekali saat halaman dibuka
  const [kode] = useState(() => `RF-${Math.floor(10000 + Math.random() * 90000)}`)
  const [form, setForm] = useState({ nama: '', whatsapp: '', alamat: '', kecamatan: '', catatan: '' })
  const [terima, setTerima] = useState('diantar') // 'diantar' | 'ambil'
  const [waktu, setWaktu] = useState('pagi') // 'pagi' | 'siang'
  const [bayar, setBayar] = useState('qris') // 'qris' | 'transfer' | 'tunai'
  const [popup, setPopup] = useState(null) // null | 'qris' | 'transfer' | 'sukses'

  const ongkir = terima === 'diantar' ? ONGKIR_ANTAR : 0
  const total = subtotal + ongkir
  const kgTotal = items.reduce((jumlah, i) => jumlah + i.kg, 0)

  function ubahForm(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  // Bayar di tempat hanya untuk ambil sendiri. Kalau pindah ke "Diantar",
  // pilihan tunai otomatis kembali ke QRIS.
  function pilihTerima(id) {
    setTerima(id)
    if (id === 'diantar' && bayar === 'tunai') setBayar('qris')
  }

  // Klik "Konfirmasi Pesanan": tampilkan pop-up sesuai metode bayar
  function kirim(e) {
    e.preventDefault()
    if (bayar === 'qris') setPopup('qris')
    else if (bayar === 'transfer') setPopup('transfer')
    else selesai('tunai')
  }

  // Simpan pesanan, kosongkan keranjang, lalu buka halaman Lacak Pesanan
  function selesai(metode) {
    const iso = new Date().toISOString()
    tambahPesanan({
      kode,
      dibuat: iso,
      items: items.map(({ slug, varian, hargaPerKg, kg }) => ({ slug, varian, hargaPerKg, kg })),
      ongkir,
      metodeBayar: metode,
      statusBayar: metode === 'qris' ? 'lunas' : metode === 'transfer' ? 'menunggu' : 'tunai',
      metodeTerima: terima,
      waktuPanen: waktu,
      status: 'proses',
      tahap: metode === 'transfer' ? 0 : 1,
      jam: [jamWib(iso)],
      estimasi:
        terima === 'diantar' ? 'Estimasi 60 - 90 Menit Setelah Panen' : 'Ambil di kolam sesuai jadwal panen',
      penerima: {
        nama: form.nama,
        whatsapp: `+62${form.whatsapp.replace(/^0/, '')}`,
        alamat: `${form.alamat}, ${form.kecamatan}`,
        catatan: form.catatan,
      },
    })
    kosongkan()
    navigate(`/lacak-pesanan?kode=${kode}`)
  }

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

        {/* Satu <form> membungkus kedua kolom, jadi tombol Konfirmasi di kanan
            ikut memeriksa kolom bertanda * di kiri */}
        <form onSubmit={kirim} className="mt-8 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
          <div className="space-y-6">
            <FormPenerima form={form} onChange={ubahForm} />
            <MetodeTerima metode={terima} onMetode={pilihTerima} waktu={waktu} onWaktu={setWaktu} />
          </div>

          <RingkasanPesanan
            kode={kode}
            items={items}
            kgTotal={kgTotal}
            subtotal={subtotal}
            ongkir={ongkir}
            total={total}
            bayar={bayar}
            onBayar={setBayar}
            bolehTunai={terima === 'ambil'}
          />
        </form>
      </div>

      {popup === 'qris' && (
        <PopupQris
          kode={kode}
          total={total}
          onTutup={() => setPopup(null)}
          onBerhasil={() => setPopup('sukses')}
        />
      )}
      {popup === 'transfer' && (
        <PopupTransfer total={total} onTutup={() => setPopup(null)} onSudah={() => selesai('transfer')} />
      )}
      {popup === 'sukses' && <NotifBerhasil onTutup={() => selesai('qris')} />}
    </div>
  )
}