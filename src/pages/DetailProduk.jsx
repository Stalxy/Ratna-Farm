import { useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { cariProduk } from '../data/produk'
import { useKeranjang } from '../context/KeranjangContext'
import GaleriProduk from '../components/Produk/GaleriProduk'
import PilihBerat from '../components/Produk/PilihBerat'
import PilihLayanan from '../components/Produk/PilihLayanan'
import EstimasiTotal from '../components/Produk/EstimasiTotal'

export default function DetailProduk() {
  const { slug } = useParams()
  const produk = cariProduk(slug)
  if (!produk?.detail) return <Navigate to="/produk" replace />
  return <DetailIsi produk={produk} />
}

function DetailIsi({ produk }) {
  const { slug, nama, detail } = produk
  const navigate = useNavigate()
  const { tambah } = useKeranjang()

  const [kg, setKg] = useState(detail.populer)
  const [layananId, setLayananId] = useState(detail.layananAwal)
  const [jumlah, setJumlah] = useState(1)

  const paket = [...detail.eceran, ...detail.grosir].find((p) => p.kg === kg)
  const layanan = detail.layanan.find((l) => l.id === layananId)
  const hargaPaket = paket.harga + layanan.tambahan * paket.kg
  const total = hargaPaket * jumlah
  const kgTotal = paket.kg * jumlah
  const perKg = Math.round(hargaPaket / paket.kg)
  const ringkasan = `Paket ${paket.kg} KG (${jumlah}x ${paket.kg} KG) • Ikan Segar (Utuh/Bersih) • ${layanan.judul}`

  function masukkanKeranjang() {
    tambah({ id: `${slug}:${layanan.id}`, slug, varian: layanan.varian, hargaPerKg: perKg, kg: kgTotal })
  }

  return (
    <div className="bg-zumthor">
      <div className="mx-auto max-w-7xl px-4 py-8 md:px-8">
        <Link to="/produk" aria-label="Kembali ke katalog" className="inline-flex text-zodiac">
          <ArrowLeft size={20} />
        </Link>

        <div className="mt-4 grid gap-6 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <GaleriProduk nama={nama} galeri={detail.galeri} keunggulan={detail.keunggulan} />
          </div>

          <div className="space-y-4 lg:col-span-3">
            <div className="rounded-2xl bg-white p-5 shadow-sm">
              <h1 className="font-jakarta text-2xl font-extrabold text-zodiac">{nama}</h1>
              <p className="mt-2 font-inter text-xs leading-relaxed text-mako">
                {detail.pembuka}
                <strong className="font-bold text-zodiac">{detail.sorot}</strong>
                {detail.penutup}
              </p>
            </div>

            <PilihBerat
              eceran={detail.eceran}
              grosir={detail.grosir}
              populer={detail.populer}
              dipilih={kg}
              onPilih={setKg}
            />
            <PilihLayanan layanan={detail.layanan} dipilih={layananId} onPilih={setLayananId} />
            <EstimasiTotal
              total={total}
              perKg={perKg}
              ringkasan={ringkasan}
              jumlah={jumlah}
              onJumlah={setJumlah}
              onTambah={() => {
                masukkanKeranjang()
                navigate('/keranjang')
              }}
              onBeli={() => {
                masukkanKeranjang()
                navigate('/checkout')
              }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}