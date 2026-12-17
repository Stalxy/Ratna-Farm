import { ArrowRight, MessageSquareText } from 'lucide-react'
import heroKolam from '../../assets/beranda/hero-kolam.jpg'
import { WA_LINK } from '../../data/kontak'

export default function KemitraanHero() {
  return (
    <section
      className="relative bg-cover bg-center"
      style={{ backgroundImage: `url(${heroKolam})` }}
    >
      <div className="absolute inset-0 bg-zodiac/40" />
      <div className="absolute inset-0 bg-linear-to-r from-zodiac/85 via-zodiac/60 to-transparent" />

      <div className="relative mx-auto flex min-h-[560px] max-w-7xl flex-col justify-between px-4 py-12 md:px-8 md:py-16 lg:min-h-[620px]">
        <div className="max-w-3xl">
          <h1 className="font-jakarta text-4xl font-extrabold leading-tight text-white md:text-6xl">
            Tumbuh &amp; Sukses Bersama Ratna Farm,
            <span className="block font-medium text-[#7fd6e6]">Peluang Kemitraan</span>
            <span className="block">Perikanan Modern</span>
          </h1>

          <p className="mt-6 max-w-xl font-inter text-base leading-relaxed text-white/90">
            Dapatkan kepastian pasokan rutin ikan nila merah bioflok premium bebas bau tanah atau
            bangun unit budidaya bioflok berstandar presisi dengan jaminan penyerapan panen dan
            pendampingan menyeluruh.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href="#formulir"
            className="flex items-center gap-2 rounded-lg bg-zodiac px-5 py-2.5 font-jakarta text-xs font-bold text-white ring-1 ring-white/30 hover:brightness-125"
          >
            Daftar Kemitraan
            <ArrowRight size={14} />
          </a>
          <a
            href={WA_LINK}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 font-jakarta text-xs font-bold text-zodiac hover:bg-zumthor"
          >
            <MessageSquareText size={14} className="text-chateau" />
            Konsultasi via WA
          </a>
        </div>
      </div>
    </section>
  )
}