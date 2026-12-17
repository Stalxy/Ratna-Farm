// Pita statistik di bawah hero. Dipakai di Beranda, Tentang Bioflok, dan Kemitraan.
const statsBeranda = [
  { value: '7', title: 'Kolam Bioflok', desc: 'Aktif & Terintegrasi' },
  { value: 'TIAP MINGGU', title: 'Jadwal Panen', desc: 'Ikan Segar Rutin' },
  { value: '100%', title: 'Bebas Bau Tanah', desc: 'Alami & Daging Gurih' },
]

export default function StatsBar({ items = statsBeranda }) {
  const empat = items.length === 4
  const kolom = empat ? 'grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-3'
  const ukuranAngka = empat ? 'text-3xl md:text-4xl' : 'text-4xl md:text-5xl'

  return (
    <section className="relative z-10 bg-zodiac shadow-xl">
      <div className={`mx-auto grid max-w-7xl gap-8 px-4 py-8 text-center md:px-8 ${kolom}`}>
        {items.map((item) => (
          <div key={item.title}>
            <p className={`font-jakarta font-extrabold text-pelorous ${ukuranAngka}`}>
              {item.value}
            </p>
            <p className="mt-2 font-jakarta text-sm font-bold text-white">{item.title}</p>
            {item.desc && <p className="font-inter text-xs text-white/70">{item.desc}</p>}
          </div>
        ))}
      </div>
    </section>
  )
}