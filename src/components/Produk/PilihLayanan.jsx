export default function PilihLayanan({ layanan, dipilih, onPilih }) {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm">
      <h2 className="flex items-center gap-2 font-jakarta text-sm font-bold text-zodiac">
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-zodiac text-[10px] text-white">
          2
        </span>
        Layanan Penanganan &amp; Potong
      </h2>

      <div className="mt-4 space-y-2">
        {layanan.map((l) => {
          const aktif = l.id === dipilih
          return (
            <label
              key={l.id}
              className={`flex cursor-pointer items-start gap-3 rounded-xl p-3 ring-1 ${
                aktif ? 'bg-zumthor ring-pelorous' : 'bg-zumthor/50 ring-zumthor'
              }`}
            >
              <input
                type="radio"
                name="layanan"
                checked={aktif}
                onChange={() => onPilih(l.id)}
                className="mt-1 accent-zodiac"
              />
              <div className="flex-1">
                <p className="font-jakarta text-xs font-bold text-zodiac">{l.judul}</p>
                <p className="mt-0.5 font-inter text-[10px] text-mako">{l.teks}</p>
              </div>
              <span
                className={`shrink-0 font-jakarta text-[10px] font-bold ${
                  l.tambahan === 0 ? 'text-chateau' : 'text-pelorous'
                }`}
              >
                {l.label}
              </span>
            </label>
          )
        })}
      </div>
    </div>
  )
}