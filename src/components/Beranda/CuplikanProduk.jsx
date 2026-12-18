import { Fish, Leaf, Flame, Droplets } from 'lucide-react'
import video from '../../assets/beranda/cuplikan-produk.mp4'

// Ikon kecil yang melayang di sekitar video (hiasan, tanpa teks)
const hiasan = [
  { ikon: Fish, posisi: '-left-16 top-20', warna: 'text-pelorous' },
  { ikon: Leaf, posisi: '-right-16 top-36', warna: 'text-chateau' },
  { ikon: Flame, posisi: '-left-14 bottom-28', warna: 'text-thunderbird' },
  { ikon: Droplets, posisi: '-right-14 bottom-16', warna: 'text-pelorous' },
]

export default function CuplikanProduk() {
  return (
    <section aria-label="Cuplikan produk" className="relative overflow-hidden bg-zodiac py-16 md:py-24">
      {/* Cahaya lembut di latar */}
      <div className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-pelorous/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-10 h-96 w-96 rounded-full bg-pelorous/20 blur-3xl" />

      {/* Lingkaran bertingkat di belakang video, seperti kolam bioflok bundar */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        {[760, 600, 440].map((d) => (
          <div
            key={d}
            style={{ width: d, height: d }}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10"
          />
        ))}
        <div className="absolute left-1/2 top-1/2 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/5" />
      </div>

      <div className="relative mx-auto w-full max-w-[300px] px-4 sm:px-0">
        {/* Cahaya tepat di belakang ponsel */}
        <div className="absolute inset-0 scale-110 rounded-[3rem] bg-pelorous/30 blur-2xl" />

        {/* Bingkai ponsel */}
        <div className="relative rounded-[2.5rem] bg-black p-2.5 shadow-2xl ring-4 ring-white/10">
          <div className="absolute left-1/2 top-3.5 z-20 h-1.5 w-16 -translate-x-1/2 rounded-full bg-white/20" />
          <video
            src={video}
            autoPlay
            muted
            loop
            playsInline
            controls
            className="relative z-10 aspect-[9/16] w-full rounded-[2rem] bg-black object-cover"
          />
        </div>

        {/* Ikon melayang (disembunyikan di layar kecil supaya tidak menutupi video) */}
        {hiasan.map(({ ikon: Ikon, posisi, warna }) => (
          <span
            key={posisi}
            aria-hidden="true"
            className={`absolute z-20 hidden h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-xl sm:flex ${posisi}`}
          >
            <Ikon size={22} className={warna} />
          </span>
        ))}
      </div>
    </section>
  )
}
