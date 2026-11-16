import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import TabelKeranjang from '../components/Produk/TabelKeranjang'
import FaqPesanan from '../components/Produk/FaqPesanan'
import RingkasanBelanja from '../components/Produk/RingkasanBelanja'

export default function Keranjang() {
  return (
    <div className="bg-zumthor">
      <div className="mx-auto max-w-7xl px-4 py-8 md:px-8">
        <Link to="/produk" aria-label="Kembali ke katalog" className="inline-flex text-zodiac">
          <ArrowLeft size={20} />
        </Link>
        <h1 className="mt-3 font-jakarta text-3xl font-extrabold text-zodiac md:text-4xl">
          Keranjang Ikan
        </h1>
        <p className="mt-2 max-w-xl font-inter text-sm leading-relaxed text-mako">
          Periksa varian nila biofloc pilihan Anda, sesuaikan estimasi berat tangkapan, dan nikmati
          pasokan gurih berprotein tinggi langsung dari kolam higienis Ratna Farm.
        </p>

        <div className="mt-8 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="space-y-6">
            <TabelKeranjang />
            <FaqPesanan />
          </div>
          <RingkasanBelanja />
        </div>
      </div>
    </div>
  )
}