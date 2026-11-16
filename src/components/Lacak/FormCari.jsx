import { Search, Radar } from 'lucide-react'

export default function FormCari({ nilai, onNilai, onCari, contoh, onContoh }) {
  return (
    <form onSubmit={onCari} className="rounded-2xl bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-pelorous" />
          <input
            value={nilai}
            onChange={(e) => onNilai(e.target.value)}
            placeholder="Contoh #RF-88921"
            className="w-full rounded-xl bg-zumthor/60 py-3 pl-10 pr-4 font-inter text-sm text-zodiac outline-none placeholder:text-mako/60 focus:ring-2 focus:ring-pelorous"
          />
        </div>
        <button
          type="submit"
          className="flex items-center justify-center gap-2 rounded-xl bg-zodiac px-6 py-3 font-jakarta text-xs font-bold text-white shadow-lg hover:brightness-125"
        >
          <Radar size={15} />
          Lacak Pesanan
        </button>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="font-jakarta text-[10px] font-bold text-zodiac">Contoh Cepat:</span>
        {contoh.map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => onContoh(k)}
            className="rounded bg-zumthor px-2 py-1 font-inter text-[10px] font-semibold text-zodiac hover:bg-pelorous/20"
          >
            #{k}
          </button>
        ))}
      </div>
    </form>
  )
}