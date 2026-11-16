const stats = [
  { value: '35+', label: 'Mitra Restoran & Katering' },
  { value: '100%', label: 'Garansi Kualitas Segar' },
  { value: '500+ KG', label: 'Kapasitas / Siklus Kolam' },
  { value: '24/7', label: 'Pendampingan Teknis' },
]

export default function StatsKemitraan() {
  return (
    <section className="relative z-10 -mt-12 px-4 md:px-8">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 rounded-2xl bg-zodiac px-6 py-7 text-center shadow-xl lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label}>
            <p className="font-jakarta text-2xl font-extrabold text-white md:text-3xl">{s.value}</p>
            <p className="mt-1 font-inter text-[10px] text-white">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}