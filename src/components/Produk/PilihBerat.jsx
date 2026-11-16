import { rupiah } from '../../utils/format'

function TombolPaket({ paket, aktif, populer, onPilih }) {
  return (
    <button
      onClick={() => onPilih(paket.kg)}
      className={`relative rounded-lg px-3 py-2 text-left transition-colors ${
        aktif ? 'bg-zodiac text-white' : 'bg-zumthor/70 text-zodiac hover:bg-zumthor'
      }`}
    >
      {populer && (
        <span className="absolute -top-2 right-2 rounded bg-pelorous px-1.5 py-0.5 font-jakarta text-[8px] font-bold text-white">
          Paling Populer
        </span>
      )}
      <p className="font-jakarta text-xs font-extrabold">{paket.kg} KG</p>
      <p className={`font-inter text-[10px] ${aktif ? 'text-white/80' : 'text-mako'}`}>
        {rupiah(paket.harga)}
      </p>
    </button>
  )
}

function Kelompok({ judul, daftar, dipilih, populer, onPilih }) {
  return (
    <div className="mt-4">
      <p className="font-jakarta text-[9px] font-bold uppercase tracking-wide text-mako">{judul}</p>
      <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {daftar.map((p) => (
          <TombolPaket
            key={p.kg}
            paket={p}
            aktif={p.kg === dipilih}
            populer={p.kg === populer}
            onPilih={onPilih}
          />
        ))}
      </div>
    </div>
  )
}

export default function PilihBerat({ eceran, grosir, populer, dipilih, onPilih }) {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 font-jakarta text-sm font-bold text-zodiac">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-zodiac text-[10px] text-white">
            1
          </span>
          Pilihan Berat Total
        </h2>
        <span className="font-inter text-[10px] font-semibold text-pelorous">
          Perhitungan Otomatis Sesuai Timbangan
        </span>
      </div>

      <Kelompok judul="Eceran" daftar={eceran} dipilih={dipilih} populer={populer} onPilih={onPilih} />
      <Kelompok judul="Grosir & Resto" daftar={grosir} dipilih={dipilih} populer={populer} onPilih={onPilih} />
    </div>
  )
}