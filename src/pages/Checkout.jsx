import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { useKeranjang } from '../context/KeranjangContext'
import { usePesanan } from '../context/PesananContext'
import { useAuth } from '../context/AuthContext'
import { TITIK_FARM } from '../data/pengiriman'
import { cekStok, adaPreorder } from '../data/stok'
import { hitungJarakKm, hitungOngkir } from '../utils/ongkir'
import { jamWib } from '../utils/format'
import { estimasiAwal } from '../utils/preorder'
import FormPenerima from '../components/Checkout/FormPenerima'
import MetodeTerima from '../components/Checkout/MetodeTerima'
import FormAlamat from '../components/Checkout/FormAlamat'
import RingkasanPesanan from '../components/Checkout/RingkasanPesanan'
import PembayaranQris from '../components/Checkout/PembayaranQris'
import PopupStok from '../components/Produk/PopupStok'

export default function Checkout() {
  const navigate = useNavigate()
  const { items, subtotal, kosongkan } = useKeranjang()
  const { tambahPesanan, perbaruiPesanan } = usePesanan()
  const { pengguna } = useAuth()

  // Terisi setelah tombol Buat Pesanan ditekan: { kode, total, preorder, terima }
  // Disimpan terpisah supaya pop-up pembayaran tetap benar walau keranjang sudah dikosongkan.
  const [baru, setBaru] = useState(null)
  const [form, setForm] = useState({
    nama: pengguna?.nama ?? '',
    whatsapp: (pengguna?.noWhatsapp ?? '').replace(/^\+62/, ''),
    catatan: '',
  })  
  const [alamat, setAlamat] = useState({ alamat: '', kota: '', kodePos: '' })
  const [titik, setTitik] = useState(null) // { lat, lng } atau null
  const [titikWajib, setTitikWajib] = useState(false)
  const [terima, setTerima] = useState('diantar') // 'diantar' | 'ambil'
  const [masalahStok, setMasalahStok] = useState(null)
  const [dibatalkan, setDibatalkan] = useState(false) // pop-up pembayaran ditutup sebelum lunas

  // Keranjang kosong -> kembali ke Keranjang. Tidak berlaku setelah pesanan dibuat
  // (saat itu keranjang memang sengaja dikosongkan).
  if (items.length === 0 && !baru) return <Navigate to="/keranjang" replace />

  const diantar = terima === 'diantar'
  const kgTotal = items.reduce((jumlah, i) => jumlah + i.kg, 0)
  // Keranjang berisi varian marinasi = pesanan PRE-ORDER
  const preorder = adaPreorder(items)

  // Ongkir mengikuti aturan analisis (jarak dari titik lokasi dan total berat).
  const jarakKm = diantar && titik ? hitungJarakKm(TITIK_FARM, titik) : null
  const { ongkir, keterangan } = hitungOngkir({ jarakKm, beratKg: kgTotal, metode: terima })
  const total = subtotal + (ongkir ?? 0)

  function ubahForm(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }
  function ubahAlamat(e) {
    setAlamat({ ...alamat, [e.target.name]: e.target.value })
  }
  // Dipakai pencarian alamat otomatis untuk mengisi kota dan kode pos
  function isiAlamat(data) {
    setAlamat((a) => ({ ...a, ...data }))
  }

  // Klik "Buat Pesanan" (sesuai diagram): cek ulang stok, catat pesanan (Baru, Belum Dibayar),
  // tandai Pre-Order bila ada marinasi, lalu tampilkan QRIS. ID ditampilkan setelah lunas.
  function buatPesanan(e) {
    e.preventDefault()
    if (baru) return
    setDibatalkan(false)
    if (diantar && !titik) {
      setTitikWajib(true)
      return
    }

    const hasil = cekStok(items.map(({ slug, kg }) => ({ slug, kg })))
    if (!hasil.valid) {
      setMasalahStok(hasil.masalah)
      return
    }

    const kodeBaru = `RF-${Math.floor(10000 + Math.random() * 90000)}`
    const iso = new Date().toISOString()

    const pesanan = {
      kode: kodeBaru,
      pemilik: pengguna?.email ?? null,
      dibuat: iso,
      items: items.map(({ slug, varian, hargaPerKg, kg }) => ({ slug, varian, hargaPerKg, kg })),
      ongkir: ongkir ?? 0,
      jarakKm,
      metodeBayar: 'qris',
      statusBayar: 'belum_dibayar',
      metodeTerima: terima,
      status: 'baru',
      isPreorder: preorder,
      estimasiSiap: null,
      jam: [jamWib(iso)],
      estimasi: estimasiAwal(preorder),
      penerima: {
        nama: form.nama,
        whatsapp: `+62${form.whatsapp.replace(/^0/, '')}`,
        alamat: diantar
          ? `${alamat.alamat}, ${alamat.kota} ${alamat.kodePos}`
          : 'Ambil sendiri di Kolam Ratna Farm',
        catatan: form.catatan,
      },
        lokasi: diantar ? { ...titik, kota: alamat.kota, kodePos: alamat.kodePos } : null,
    }
    tambahPesanan(pesanan)
    setBaru({ kode: kodeBaru, total, preorder, terima })
  }

  // Pembayaran lunas: status bayar pesanan menjadi Terbayar, lengkap dengan waktu lunas
  function lunas(dataLunas) {
    perbaruiPesanan(baru.kode, dataLunas)
  }

  // Pembayaran ditolak atau kedaluwarsa: status bayar menjadi Gagal
  function gagalBayar() {
    perbaruiPesanan(baru.kode, { statusBayar: 'gagal' })
  }

  // Pop-up ditutup sebelum lunas: pesanan tetap Belum Dibayar (tidak diproses), keranjang tetap,
  // pelanggan harus menekan Buat Pesanan lagi untuk mengulang pembayaran.
  function batalBayar() {
    setBaru(null)
    setDibatalkan(true)
  }

  // Tombol "Batalkan Pesanan" di layar gagal: kembali ke halaman Produk.
  // Isi keranjang tetap disimpan.
  function batalPesanan() {
    navigate('/produk')
    setBaru(null)
  }

  // Pantau status pesanan: pindah ke halaman Lacak dulu, baru keranjang dikosongkan
  function pantau() {
    navigate(`/lacak-pesanan?kode=${baru.kode}`)
    kosongkan()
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
          Isi data pengiriman Anda. ID pesanan ditampilkan setelah pembayaran lunas, tanpa
          registrasi akun.
        </p>

        {dibatalkan && (
          <p className="mt-4 max-w-xl rounded-xl bg-thunderbird/10 px-4 py-3 font-inter text-xs font-semibold text-thunderbird">
            Pembayaran dibatalkan, pesanan belum dibuat. Tekan Buat Pesanan untuk mengulang
            pembayaran.
          </p>
        )}

        <form onSubmit={buatPesanan} className="mt-8 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
          <div className="space-y-6">
            <FormPenerima form={form} onChange={ubahForm} />
            <MetodeTerima metode={terima} onMetode={setTerima} />
            {diantar && (
              <FormAlamat
                alamat={alamat}
                onChange={ubahAlamat}
                onIsi={isiAlamat}
                titik={titik}
                onTitik={setTitik}
                jarakKm={jarakKm}
                titikWajib={titikWajib}
              />
            )}
          </div>

          <RingkasanPesanan
            items={items}
            kgTotal={kgTotal}
            subtotal={subtotal}
            ongkir={ongkir}
            ketOngkir={keterangan}
            total={total}
            sedangBuat={baru !== null}
            preorder={preorder}
          />
        </form>
      </div>

      {baru && (
        <PembayaranQris
          kode={baru.kode}
          total={baru.total}
          isPreorder={baru.preorder}
          metodeTerima={baru.terima}
          onLunas={lunas}
          onGagal={gagalBayar}
          onPantau={pantau}
          onTutup={batalBayar}
          onBatal={batalPesanan}
        />
      )}

      {masalahStok && (
        <PopupStok
          masalah={masalahStok}
          tombol="Ubah Jumlah di Keranjang"
          onTutup={() => {
            setMasalahStok(null)
            navigate('/keranjang')
          }}
        />
      )}
    </div>
  )
}