import bioflokHero from '../../assets/tentangbioflok/bioflok-hero.jpg'

export default function BioflokHero() {
  return (
    <section
      className="relative bg-cover bg-center"
      style={{ backgroundImage: `url(${bioflokHero})` }}
    >
      <div className="absolute inset-0 bg-zodiac/40" />
      <div className="absolute inset-0 bg-linear-to-r from-zodiac/85 via-zodiac/60 to-transparent" />

      <div className="relative mx-auto flex min-h-[560px] max-w-7xl flex-col justify-end px-4 py-12 md:px-8 md:py-16 lg:min-h-[620px]">
        <div className="max-w-3xl">
          <h1 className="font-jakarta text-5xl font-extrabold leading-tight text-white md:text-7xl">
            Rahasia Ikan Nila
            <span className="block font-medium text-[#7fd6e6]">Segar, Daging Tebal</span>
            <span className="block">&amp; Bebas Bau Tanah</span>
          </h1>

          <p className="mt-6 max-w-2xl font-inter text-lg leading-relaxed text-white/90 md:text-xl">
            Mengenal ekosistem modern 7 kolam bioflok Ratna Farm. Melalui sinergi konsorsium
            mikroorganisme aerobik dan aerasi mikro presisi, kami menghadirkan standar baru ikan
            nila higienis tanpa sentuhan endapan lumpur tanah.
          </p>
        </div>
      </div>
    </section>
  )
}