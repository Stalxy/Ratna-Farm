import { useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { cariProduk } from '../data/produk'
import { useKeranjang } from '../context/KeranjangContext'
import { cekStok } from '../data/stok'
import GaleriProduk from '../components/Produk/GaleriProduk'
import PilihBerat from '../components/Produk/PilihBerat'
import EstimasiTotal from '../components/Produk/EstimasiTotal'
import PopupStok from '../components/Produk/PopupStok'

// Bagian luar: mencari produk dari alamat. Kalau tidak ada (atau tidak punya
// halaman Detail), kembali ke katalog.
export default function DetailProduk() {
  const { slug } = useParams()
  const produk = cariProduk(slug)
  if (!produk?.detail) return <Navigate to="/produk" replace />
  return <DetailIsi produk={produk} />
}

function DetailIsi({ produk }) {
  const { slug, nama, detail } = produk
  const navigate = useNavigate()
  const { items, tambah } = useKeranjang()

  const [kg, setKg] = useState(detail.populer)
  const [jumlah, setJumlah] = useState(1)
  const [masalahStok, setMasalahStok] = useState(null)

  // Perhitungan harga
  const paket = [...detail.eceran, ...detail.grosir].find((p) => p.kg === kg)
  const total = paket.harga * jumlah
  const kgTotal = paket.kg * jumlah
  const perKg = Math.round(paket.harga / paket.kg)
  const ringkasan = `Paket ${paket.kg} KG (${jumlah}× ${paket.kg} KG) • ${detail.varian}`

  // Sesuai diagram: sistem mengecek stok dulu. Berat dijumlahkan dengan isi keranjang,
  // dan stok ikan segar + marinasi dihitung bersama.
  function masukkan(tujuan) {
    const hasil = cekStok([
      ...items.map(({ slug: s, kg: k }) => ({ slug: s, kg: k })),
      { slug, kg: kgTotal },
    ])
    if (!hasil.valid) {
      setMasalahStok(hasil.masalah)
      return
    }
    tambah({ id: slug, slug, varian: detail.varian, hargaPerKg: perKg, kg: kgTotal })
    navigate(tujuan)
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
            <EstimasiTotal
              total={total}
              perKg={perKg}
              ringkasan={ringkasan}
              jumlah={jumlah}
              onJumlah={setJumlah}
              onTambah={() => masukkan('/keranjang')}
              onBeli={() => masukkan('/checkout')}
            />
          </div>
        </div>
      </div>

      {masalahStok && <PopupStok masalah={masalahStok} onTutup={() => setMasalahStok(null)} />}
    </div>
  )
}