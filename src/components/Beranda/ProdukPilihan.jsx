import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowRight, ShoppingBag, Ruler, CircleCheck, Package, Flame, Snowflake,
} from 'lucide-react'
import { useKeranjang } from '../../context/KeranjangContext'
import { cariProduk } from '../../data/produk'
import { cekStok } from '../../data/stok'
import PopupStok from '../Produk/PopupStok'
import nilaSegar from '../../assets/produk/produk-nila-segar.jpg'
import marinasiOriginal from '../../assets/produk/produk-marinasi-original.jpg'
import marinasiPedas from '../../assets/produk/produk-marinasi-pedas.jpg'

// slug menghubungkan kartu ini dengan produk di data/produk.js
// preorder: true = varian marinasi (lencana "Pre-Order" menggantikan "Tersedia")
const produk = [
  {
    slug: 'nila-merah-fresh',
    image: nilaSegar,
    bestSeller: true,
    title: 'Ikan Nila Merah Fresh (Hidup / Bersih)',
    desc: 'Dipanen segar seketika. Sisik berkilau, insang merah cerah alami, daging kenyal padat tanpa endapan aroma lumpur.',
    fitur: [
      { icon: Ruler, text: 'Ukuran 3-4 ekor/kg atau 4-5 ekor/kg' },
      { icon: CircleCheck, text: 'Pilihan: Ikan hidup atau dibersihkan isi perut' },
    ],
  },
  {
    slug: 'nila-marinasi-original',
    image: marinasiOriginal,
    preorder: true,
    title: 'Nila Marinasi Bumbu Original',
    desc: 'Olahan praktis siap saji dengan rendaman bumbu kuning rempah Nusantara alami. Tanpa bahan pengawet sintetik.',
    fitur: [
      { icon: CircleCheck, text: 'Rempah lengkuas, ketumbar & kunyit murni' },
      { icon: Package, text: 'Kemasan higienis vacuum sealed kedap udara' },
    ],
  },
  {
    slug: 'nila-marinasi-pedas-gurih',
    image: marinasiPedas,
    preorder: true,
    title: 'Nila Marinasi Pedas Gurih',
    desc: 'Racikan cabai segar terpilih dan rempah harum yang meresap sempurna hingga ke serat daging ikan terdalam.',
    fitur: [
      { icon: Flame, text: 'Sensasi pedas gurih sedap beraroma daun jeruk' },
      { icon: Snowflake, text: 'Tahan disimpan di freezer beku hingga 2 bulan' },
    ],
  },
]

function KartuProduk({ slug, image, bestSeller, preorder, title, desc, fitur }) {
  const navigate = useNavigate()
  const { items, tambah } = useKeranjang()
  const [masalahStok, setMasalahStok] = useState(null)
  const tersedia = cariProduk(slug).status === 'tersedia'

  function beli() {
    const data = cariProduk(slug)

    // Produk yang punya halaman Detail: pilih berat di sana dulu
    if (data.detail) {
      navigate(`/produk/${slug}`)
      return
    }

    // Produk lain: cek stok (segar + marinasi dihitung bersama), lalu 1 KG ke keranjang
    const hasil = cekStok([
      ...items.map(({ slug: s, kg }) => ({ slug: s, kg })),
      { slug, kg: 1 },
    ])
    if (!hasil.valid) {
      setMasalahStok(hasil.masalah)
      return
    }
    tambah({ id: slug, slug, varian: data.varianKeranjang, hargaPerKg: data.harga, kg: 1 })
    navigate('/keranjang')
  }

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm">
      <div className="relative">
        <img src={image} alt={title} className="h-48 w-full object-cover" />
                {/* Bayangan gelap tipis di atas foto supaya label mudah dibaca */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-linear-to-b from-black/45 to-transparent" />
        <div className="absolute left-3 top-3 flex gap-1.5">
          <span
            className={`rounded-full px-3 py-1 font-jakarta text-xs font-extrabold text-white shadow-lg ring-2 ring-white ${
              !tersedia ? 'bg-thunderbird' : preorder ? 'bg-pelorous' : 'bg-chateau'
            }`}
          >
            {!tersedia ? 'Habis' : preorder ? 'Pre-Order' : 'Tersedia'}
          </span>
          {bestSeller && (
          <span className="rounded-full bg-zodiac px-3 py-1 font-jakarta text-xs font-extrabold text-white shadow-lg ring-2 ring-white">              Best Seller
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-jakarta text-base font-bold text-zodiac">{title}</h3>
        <p className="mt-2 font-inter text-xs leading-relaxed text-mako">{desc}</p>

        <ul className="mt-3 space-y-1.5">
          {fitur.map((f) => (
            <li key={f.text} className="flex items-center gap-2 font-inter text-[11px] text-zodiac">
              <f.icon size={13} className="shrink-0 text-pelorous" />
              {f.text}
            </li>
          ))}
        </ul>

        <div className="mt-auto border-t border-zumthor pt-4">
          <button
            type="button"
            onClick={beli}
            disabled={!tersedia}
            className="mx-auto mt-4 flex items-center gap-2 rounded-lg bg-zodiac px-6 py-2 font-jakarta text-xs font-bold text-white hover:brightness-125 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <ShoppingBag size={14} />
            {tersedia ? 'Beli' : 'Stok Habis'}
          </button>
        </div>
      </div>

      {masalahStok && <PopupStok masalah={masalahStok} onTutup={() => setMasalahStok(null)} />}
    </article>
  )
}

export default function ProdukPilihan() {
  return (
    <section id="produk" className="bg-zumthor py-16">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="font-jakarta text-[11px] font-bold uppercase tracking-wide text-pelorous">
              Produk Pilihan
            </p>
            <h2 className="mt-1 font-jakarta text-2xl font-extrabold text-zodiac md:text-3xl">
              Pilihan Ikan Nila Segar Berkualitas
            </h2>
            <p className="mt-2 font-inter text-sm text-mako">
              Dipanen langsung dari kolam saat Anda pesan, higienis, segar murni dan siap olah
              untuk kelezatan maksimal.
            </p>
          </div>

          <Link
            to="/produk"
            className="flex items-center gap-2 font-jakarta text-sm font-semibold text-zodiac hover:underline"
          >
            Daftar Produk Lengkap
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {produk.filter((p) => !cariProduk(p.slug)?.dihapus).map((p) => (
            <KartuProduk key={p.slug} {...p} />
          ))}
        </div>
      </div>
    </section>
  )
}