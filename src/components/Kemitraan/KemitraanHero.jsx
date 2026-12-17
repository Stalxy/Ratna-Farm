import { ArrowRight, MessageSquareText } from 'lucide-react'
import heroKolam from '../../assets/beranda/hero-kolam.jpg'

export default function KemitraanHero() {
  return (
    <section
      className="relative bg-cover bg-center"
      style={{ backgroundImage: `url(${heroKolam})` }}
    >
      {/* Lapisan gelap kebiruan: pekat di kiri (tempat teks), memudar ke kanan */}
      <div className="absolute inset-0 bg-zodiac/40" />
      <div className="absolute inset-0 bg-linear-to-r from-zodiac/85 via-zodiac/60 to-transparent" />

      {/* pb besar: memberi ruang untuk kartu statistik yang menumpuk di bawah */}
      <div className="relative mx-auto max-w-7xl px-4 pb-24 pt-12 md:px-8 md:pb-28 md:pt-16">
        <div className="max-w-2xl">
          <h1 className="font-jakarta text-3xl font-extrabold leading-tight text-white md:text-5xl">
            Tumbuh &amp; Sukses Bersama Ratna Farm,{' '}
            <span className="text-[#7fd6e6]">Peluang Kemitraan</span> Perikanan Modern
          </h1>
          <p className="mt-5 max-w-xl font-inter text-base leading-relaxed text-white/90">
            Dapatkan kepastian pasokan rutin ikan nila merah bioflok premium bebas bau tanah atau
            bangun unit budidaya bioflok berstandar presisi dengan jaminan penyerapan panen dan
            pendampingan menyeluruh.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#formulir"
              className="flex items-center gap-2 rounded-lg bg-zodiac px-5 py-2.5 font-jakarta text-xs font-bold text-white ring-1 ring-white/30 hover:brightness-125"
            >
              Daftar Kemitraan
              <ArrowRight size={14} />
            </a>
            <a
              href="https://wa.me/6282129818323"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 font-jakarta text-xs font-bold text-zodiac hover:bg-zumthor"
            >
              <MessageSquareText size={14} className="text-chateau" />
              Konsultasi via WA
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}