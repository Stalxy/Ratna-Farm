import { ListOrdered } from 'lucide-react'

const langkah = [
  {
    no: '01',
    title: 'Isi Formulir Aplikasi',
    desc: 'Lengkapi data profil usaha, lokasi, dan program kemitraan yang diminati melalui formulir online di halaman ini.',
  },
  {
    no: '02',
    title: 'Diskusi & Review Kebutuhan',
    desc: 'Tim kemitraan Ratna Farm menghubungi Anda via WhatsApp/Telepon untuk verifikasi volume, jadwal, dan kesiapan fasilitas.',
  },
  {
    no: '03',
    title: 'Kesepakatan & MoU',
    desc: 'Penandatanganan nota kesepahaman (MoU)/kemitraan pasokan atau kontrak budidaya berpayung hukum jelas.',
  },
  {
    no: '04',
    title: 'Pelaksanaan & Suplai Rutin',
    desc: 'Mulai pengiriman perdana rantai dingin atau inisiasi pembangunan kolam & pendampingan operasional berkala.',
  },
]

export default function AlurKerjasama() {
  return (
    <section className="pb-16 pt-4">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="text-center">
          <p className="flex items-center justify-center gap-1.5 font-jakarta text-[10px] font-bold uppercase tracking-wide text-pelorous">
            <ListOrdered size={12} />
            Tahapan Transparan
          </p>
          <h2 className="mt-2 font-jakarta text-2xl font-extrabold text-zodiac md:text-4xl">
            Alur Kerjasama Kemitraan
          </h2>
          <p className="mt-3 font-inter text-sm text-mako">
            Proses terstruktur dan transparan dalam 4 langkah mudah untuk memulai kemitraan.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {langkah.map((l) => (
            <div key={l.no} className="rounded-2xl bg-white p-5 shadow-sm">
              <p className="font-jakarta text-4xl font-extrabold text-zumthor">{l.no}</p>
              <h3 className="mt-2 font-jakarta text-sm font-bold text-zodiac">{l.title}</h3>
              <p className="mt-2 font-inter text-[11px] leading-relaxed text-mako">{l.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}



