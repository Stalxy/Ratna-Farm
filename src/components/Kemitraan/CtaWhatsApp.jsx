import { Handshake, MessageCircle, ArrowUp } from 'lucide-react'

export default function CtaWhatsApp() {
  return (
    <section className="bg-zodiac px-4 py-16 text-center md:px-8">
      <div className="mx-auto max-w-2xl">
        <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-chateau">
          <Handshake size={20} />
        </span>
        <h2 className="mt-5 font-jakarta text-2xl font-extrabold leading-snug text-white md:text-4xl">
          Siap Meningkatkan Kualitas Pasokan Ikan Nila Usaha Anda?
        </h2>
        <p className="mx-auto mt-4 max-w-md font-inter text-sm leading-relaxed text-white/80">
          Bergabunglah bersama puluhan mitra restoran, katering, dan pembudidaya bioflok yang telah
          menikmati mutu terstandar Ratna Farm.
        </p>

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <a
            href="https://wa.me/6282129818323"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-lg bg-chateau px-5 py-2.5 font-jakarta text-xs font-bold text-white hover:brightness-110"
          >
            <MessageCircle size={15} />
            Hubungi Kami via WhatsApp
          </a>
          <a
            href="#formulir"
            className="flex items-center gap-2 rounded-lg bg-white/15 px-5 py-2.5 font-jakarta text-xs font-semibold text-white hover:bg-white/25"
          >
            Isi Formulir Kemitraan
            <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </section>
  )
}