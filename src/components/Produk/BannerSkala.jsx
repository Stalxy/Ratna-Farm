import { Briefcase, Scale, ShieldCheck, FileText, MessageCircle } from 'lucide-react'
import { WA_LINK, WA_TAMPIL } from '../../data/kontak'

const poin = [
  { icon: Scale, title: 'MOQ Fleksibel', desc: 'Mulai 25 KG / kirim' },
  { icon: ShieldCheck, title: 'Garansi Segar', desc: 'Tiba Hidup / Segar Prima' },
  { icon: FileText, title: 'Faktur Resmi MoU', desc: 'Lengkap Pajak & Invoice' },
]

export default function BannerSkala() {
  return (
    <section className="px-4 pb-10 md:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 rounded-3xl bg-zodiac p-6 shadow-xl md:p-10 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 font-jakarta text-[9px] font-semibold text-white">
            <Briefcase size={11} />
            Skala Usaha &amp; Kemitraan Agribisnis
          </span>
          <h2 className="mt-4 font-jakarta text-2xl font-extrabold leading-snug text-white md:text-3xl">
            Butuh Pasokan Rutin Resto / Pembelian di atas 100 KG?
          </h2>
          <p className="mt-3 font-inter text-sm leading-relaxed text-white/80">
            Dapatkan harga kontrak grosir langsung dari peternak terverifikasi, jadwal pengiriman
            khusus rantai dingin terjadwal, dan prioritas panen harian dari 7 kolam Bioflok Ratna
            Farm.
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {poin.map((p) => (
              <div key={p.title} className="flex items-center gap-3 rounded-xl bg-white/10 p-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-pelorous">
                  <p.icon size={16} />
                </span>
                <div>
                  <p className="font-jakarta text-[11px] font-bold text-white">{p.title}</p>
                  <p className="font-inter text-[9px] text-white/70">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-start gap-3 lg:items-end">
          <a
            href={WA_LINK}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-lg bg-chateau px-5 py-3 font-jakarta text-xs font-bold text-white hover:brightness-110"
          >
            <MessageCircle size={16} />
            Hubungi Kemitraan (WhatsApp)
          </a>
          <p className="font-inter text-[10px] text-white/80">
            Direct Desk: <span className="font-bold text-white">{WA_TAMPIL}</span>
          </p>
        </div>
      </div>
    </section>
  )
}