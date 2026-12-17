import { Search, ChevronDown } from 'lucide-react'

export default function FilterRiwayat({ q, onQ, status, onStatus, chips, hitung, urut, onUrut }) {
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-2xl bg-white p-3 shadow-sm">
      <div className="relative w-full sm:w-72">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-pelorous" />
        <input
          value={q}
          onChange={(e) => onQ(e.target.value)}
          placeholder="Cari berdasarkan ID pesanan (#RF-...) atau nama produk"
          className="w-full rounded-lg bg-zumthor/60 py-2 pl-9 pr-3 font-inter text-xs text-zodiac outline-none placeholder:text-mako/70 focus:ring-2 focus:ring-pelorous"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        {chips.map(([id, label]) => {
          const aktif = status === id
          return (
            <button
              key={id}
              type="button"
              onClick={() => onStatus(id)}
              className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 font-jakarta text-[11px] font-semibold transition-colors ${
                aktif ? 'bg-zodiac text-white' : 'bg-zumthor text-zodiac hover:bg-pelorous/20'
              }`}
            >
              {label}
              <span className={`rounded px-1.5 text-[10px] ${aktif ? 'bg-white/20' : 'bg-white'}`}>
                {hitung(id)}
              </span>
            </button>
          )
        })}
      </div>

      <div className="relative sm:ml-auto">
        <select
          value={urut}
          onChange={(e) => onUrut(e.target.value)}
          className="appearance-none rounded-lg bg-zumthor py-2 pl-3 pr-8 font-jakarta text-[11px] font-semibold text-zodiac outline-none"
        >
          <option value="terbaru">Terbaru</option>
          <option value="terlama">Terlama</option>
        </select>
        <ChevronDown
          size={14}
          className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-pelorous"
        />
      </div>
    </div>
  )
}