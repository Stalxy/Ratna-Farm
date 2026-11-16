import { useState } from 'react'
import { Share2, ZoomIn } from 'lucide-react'

export default function GaleriProduk({ nama, galeri, keunggulan }) {
  const [aktif, setAktif] = useState(0)

  return (
    <div>
      <div className="rounded-2xl bg-white p-3 shadow-sm">
        <div className="relative overflow-hidden rounded-xl">
          <img src={galeri[aktif]} alt={nama} className="h-64 w-full object-cover md:h-72" />
          <button
            aria-label="Bagikan"
            className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-zodiac shadow"
          >
            <Share2 size={14} />
          </button>
          <span className="absolute bottom-3 right-3 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-zodiac shadow">
            <ZoomIn size={13} />
          </span>
        </div>

        <div className="mt-3 grid grid-cols-4 gap-2">
          {galeri.map((foto, i) => (
            <button
              key={i}
              onClick={() => setAktif(i)}
              className={`overflow-hidden rounded-lg border-2 ${
                i === aktif ? 'border-zodiac' : 'border-transparent'
              }`}
            >
              <img src={foto} alt={`${nama} ${i + 1}`} className="h-14 w-full object-cover" />
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-4">
        {keunggulan.map((k) => (
          <div key={k.judul} className="rounded-xl bg-white p-4 shadow-sm">
            <k.ikon size={18} className="text-pelorous" />
            <p className="mt-2 font-jakarta text-xs font-bold text-zodiac">{k.judul}</p>
            <p className="mt-1 font-inter text-[11px] leading-relaxed text-mako">{k.teks}</p>
          </div>
        ))}
      </div>
    </div>
  )
}