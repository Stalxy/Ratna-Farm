import { Handshake, HandCoins, Gauge, PackageCheck, Tags } from 'lucide-react'

const kartu = [
  {
    icon: HandCoins,
    title: 'Jaminan Penyerapan Panen',
    desc: 'Kepastian pasar dan kontrak harga stabil untuk seluruh hasil panen mitra budidaya tanpa khawatir fluktuasi pasar empang.',
  },
  {
    icon: Gauge,
    title: 'Pendampingan Standar Bioflok',
    desc: 'Bimbingan operasional harian 7 kolam bioflok hemat air dan hemat pakan dari tim agronom Ratna Farm yang berpengalaman.',
  },
  {
    icon: PackageCheck,
    title: 'Bibit & Pakan Premium',
    desc: 'Akses prioritas terhadap benih nila merah unggul tersertifikasi dan pakan pelet berprotein tinggi 32%+ untuk pertumbuhan seragam.',
  },
  {
    icon: Tags,
    title: 'Harga Khusus & Diskon Grosir',
    desc: 'Skema harga bertingkat transparan mulai kelipatan 10 KG, 20 KG, 50 KG hingga 100 KG+ dengan efisiensi biaya operasional signifikan.',
  },
]

export default function MengapaBermitra() {
  return (
    <section className="py-14">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="flex items-center justify-center gap-1.5 font-jakarta text-[10px] font-bold uppercase tracking-wide text-pelorous">
            <Handshake size={12} />
            Nilai Lebih Bersama Kami
          </p>
          <h2 className="mt-2 font-jakarta text-2xl font-extrabold text-zodiac md:text-4xl">
            Mengapa Bermitra dengan Ratna Farm?
          </h2>
          <p className="mt-3 font-inter text-sm text-mako">
            Pilar komitmen kami dalam membangun ekosistem agribisnis perikanan yang menguntungkan
            dan berkelanjutan.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {kartu.map((k) => (
            <div key={k.title} className="rounded-2xl bg-white p-5 shadow-sm">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-zumthor text-pelorous">
                <k.icon size={18} />
              </span>
              <h3 className="mt-4 font-jakarta text-sm font-bold text-zodiac">{k.title}</h3>
              <p className="mt-2 font-inter text-[11px] leading-relaxed text-mako">{k.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}