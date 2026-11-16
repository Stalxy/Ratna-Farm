import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { usePesanan } from '../context/PesananContext'
import FormCari from '../components/Lacak/FormCari'
import HasilPelacakan from '../components/Lacak/HasilPelacakan'
import BantuanKendala from '../components/Lacak/BantuanKendala'

// Kode contoh yang bisa diklik (sesuai data contoh di data/pesanan.js)
const contoh = ['RF-88921', 'RF-87540', 'RF-88910']

export default function LacakPesanan() {
  const [params, setParams] = useSearchParams()
  const { cariPesanan } = usePesanan()

  // Kode ada di alamat: /lacak-pesanan?kode=RF-88921
  // Jadi link dari halaman lain (Checkout, Riwayat) bisa langsung membuka hasilnya.
  const kode = params.get('kode') ?? ''
  const [nilai, setNilai] = useState(kode ? `#${kode}` : '')
  const pesanan = kode ? cariPesanan(kode) : null

  function cari(e) {
    e.preventDefault()
    const bersih = nilai.trim().replace('#', '').toUpperCase()
    if (bersih) setParams({ kode: bersih })
  }

  function pakaiContoh(k) {
    setNilai(`#${k}`)
    setParams({ kode: k })
  }

  return (
    <div className="min-h-[70vh] bg-zumthor">
      <div className="mx-auto max-w-7xl px-4 py-8 md:px-8">
        <Link to="/produk" aria-label="Kembali ke katalog" className="inline-flex text-zodiac">
          <ArrowLeft size={20} />
        </Link>
        <h1 className="mt-3 font-jakarta text-4xl font-extrabold text-zodiac md:text-5xl">
          Lacak Pesanan
        </h1>
        <p className="mt-2 max-w-md font-inter text-sm leading-relaxed text-mako">
          Transparansi penuh dari kolam biofloc hingga pintu Anda. Pantau pengiriman, dan status
          panen secara akurat.
        </p>

        <div className="mt-6">
          <FormCari
            nilai={nilai}
            onNilai={setNilai}
            onCari={cari}
            contoh={contoh}
            onContoh={pakaiContoh}
          />
        </div>

        <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          {pesanan && <HasilPelacakan pesanan={pesanan} />}
          {kode && !pesanan && (
            <p className="rounded-2xl bg-white p-6 font-inter text-sm text-mako shadow-sm">
              Pesanan #{kode} tidak ditemukan. Periksa kembali kode pesanan Anda.
            </p>
          )}
          {/* lg:col-start-2: bantuan tetap di kolom kanan walau kolom kiri kosong */}
          <div className="lg:col-start-2 lg:row-start-1">
            <BantuanKendala />
          </div>
        </div>
      </div>
    </div>
  )
}