import { CircleCheck, Droplet, Truck } from 'lucide-react'

const info = [
  { icon: Droplet, title: 'Bebas Bau', desc: 'Garansi Bebas Bau Lumpur' },
  { icon: Truck, title: 'Jadwal Kirim Terdekat', desc: 'Besok Pukul 07:00 WIB Pagi' },
]

export default function KatalogHeader() {
  return (
    <section className="px-4 pb-6 pt-8 md:px-8">
      <div className="mx-auto max-w-7xl">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-zodiac px-3 py-1 font-jakarta text-[9px] font-bold uppercase tracking-wide text-white">
          <CircleCheck size={11} />
          7 Kolam Bioflok Ratna Farm
        </span>

        <h1 className="mt-4 font-jakarta text-3xl font-extrabold text-zodiac md:text-4xl">
          Katalog Panen Nila Bioflok Segar
        </h1>
        <p className="mt-3 max-w-lg font-inter text-sm leading-relaxed text-mako">
          Diambil langsung dari 7 kolam Bioflok Ratna Farm. Bebas bau tanah, 100% sehat,
          bertekstur kenyal manis, &amp; kaya nutrisi dengan standar budidaya presisi air
          terkurasi.
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {info.map((item) => (
            <div key={item.title} className="flex items-center gap-3 rounded-xl bg-white p-3 shadow-sm">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-zumthor text-pelorous">
                <item.icon size={18} />
              </span>
              <div>
                <p className="font-jakarta text-xs font-bold text-zodiac">{item.title}</p>
                <p className="font-inter text-[10px] text-mako">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}