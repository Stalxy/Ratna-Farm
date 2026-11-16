import { Search, ChevronDown } from 'lucide-react'

export default function FilterBar({
  search,
  onSearch,
  kategoriList,
  kategori,
  onKategori,
  urutan,
  onUrutan,
  jumlah,
}) {
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-2xl bg-white p-3 shadow-sm">
      <div className="relative w-full sm:w-64">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-pelorous" />
        <input
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Cari jenis ikan atau olahan (contoh: marinasi)"
          className="w-full rounded-lg bg-zumthor/60 py-2 pl-9 pr-3 font-inter text-xs text-zodiac outline-none placeholder:text-mako/70 focus:ring-2 focus:ring-pelorous"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        {kategoriList.map((k) => {
          const aktif = kategori === k.id
          return (
            <button
              key={k.id}
              onClick={() => onKategori(k.id)}
              className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 font-jakarta text-[11px] font-semibold transition-colors ${
                aktif ? 'bg-zodiac text-white' : 'bg-zumthor text-zodiac hover:bg-pelorous/20'
              }`}
            >
              <k.icon size={12} />
              {k.label}
              <span
                className={`rounded px-1.5 text-[10px] ${aktif ? 'bg-white/20' : 'bg-white'}`}
              >
                {k.jumlah}
              </span>
            </button>
          )
        })}
      </div>

      <div className="flex items-center gap-3 sm:ml-auto">
        <span className="font-inter text-[11px] text-mako">
          Menampilkan {jumlah} Produk Budidaya
        </span>
        <div className="relative">
          <select
            value={urutan}
            onChange={(e) => onUrutan(e.target.value)}
            className="appearance-none rounded-lg bg-zumthor py-2 pl-3 pr-8 font-jakarta text-[11px] font-semibold text-zodiac outline-none"
          >
            <option value="rekomendasi">Rekomendasi / Populer</option>
            <option value="termurah">Harga Terendah</option>
            <option value="termahal">Harga Tertinggi</option>
          </select>
          <ChevronDown
            size={14}
            className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-pelorous"
          />
        </div>
      </div>
    </div>
  )
}