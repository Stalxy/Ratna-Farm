import KartuLangkah from './KartuLangkah'

const opsi = [
  {
    id: 'diantar',
    judul: 'Diantar',
    harga: 'Sesuai jarak',
    hargaKelas: 'text-pelorous',
    teks: 'Diantar langsung oleh tim internal Ratna Farm menggunakan wadah khusus beroksigen & es, menjamin ikan tetap segar utuh saat sampai di lokasi Anda. Khusus wilayah Jabodetabek.',
    tag: 'Estimasi 60 - 90 Menit Tiba',
  },
  {
    id: 'ambil',
    judul: 'Ambil Sendiri di Tambak',
    harga: 'GRATIS',
    hargaKelas: 'text-chateau',
    teks: 'Ambil langsung di fasilitas Kolam Bioflok Ratna Farm. Bebas silakan ikut menyaksikan jaring sampling.',
    tag: 'Sentra Agribisnis Terpadu',
  },
]

export default function MetodeTerima({ metode, onMetode }) {
  return (
    <KartuLangkah judul="Metode Penerimaan">
      <div className="grid gap-3 md:grid-cols-2">
        {opsi.map((o) => {
          const aktif = metode === o.id
          return (
            <label
              key={o.id}
              className={`flex cursor-pointer gap-3 rounded-xl p-3 ring-1 ${
                aktif ? 'bg-zumthor ring-pelorous' : 'bg-zumthor/50 ring-zumthor'
              }`}
            >
              <input
                type="radio"
                name="terima"
                checked={aktif}
                onChange={() => onMetode(o.id)}
                className="mt-0.5 accent-zodiac"
              />
              <span className="block flex-1">
                <span className="flex items-center justify-between gap-2">
                  <span className="font-jakarta text-xs font-bold text-zodiac">{o.judul}</span>
                  <span className={`font-jakarta text-[10px] font-bold ${o.hargaKelas}`}>{o.harga}</span>
                </span>
                <span className="mt-1 block font-inter text-[10px] leading-relaxed text-mako">
                  {o.teks}
                </span>
                <span className="mt-2 inline-block rounded bg-white px-2 py-0.5 font-jakarta text-[8px] font-bold text-pelorous">
                  {o.tag}
                </span>
              </span>
            </label>
          )
        })}
      </div>
    </KartuLangkah>
  )
}