import { CircleHelp } from 'lucide-react'
import { WA_LINK } from '../../data/kontak'

const faq = [
  {
    q: 'Bisa request disiang / dibersihkan sisik?',
    a: 'Bisa! Anda dapat menulis catatan penyiangan (buang insang, isi perut, atau potong belah) di formulir saat checkout tanpa biaya tambahan.',
  },
  {
    q: 'Berapa ekor ikan dalam 1 Kilogram?',
    a: 'Standar panen nila merah berkisar 3-4 ekor per kilogram. Untuk ukuran jumbo (2 ekor/KG), dapat dicantumkan pada preferensi pengiriman.',
  },
]

export default function FaqPesanan() {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 font-jakarta text-sm font-bold text-zodiac">
          <CircleHelp size={16} className="text-pelorous" />
          Pertanyaan Seputar Pesanan Ikan
        </h2>
        <a
          href={WA_LINK}
          target="_blank"
          rel="noreferrer"
          className="font-jakarta text-[9px] font-bold uppercase tracking-wide text-pelorous hover:underline"
        >
          Tanya Jawab
        </a>
      </div>

      <div className="mt-4 grid gap-3 md:grid-cols-2">
        {faq.map((f) => (
          <div key={f.q} className="rounded-xl bg-zumthor/70 p-4">
            <p className="font-jakarta text-xs font-bold text-zodiac">{f.q}</p>
            <p className="mt-1.5 font-inter text-[11px] leading-relaxed text-mako">{f.a}</p>
          </div>
        ))}
      </div>
    </div>
  )
}