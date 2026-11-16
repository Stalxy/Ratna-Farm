import { Headset } from 'lucide-react'
import { WA_LINK } from '../../data/kontak'

export default function BantuanKendala() {
  return (
    <aside className="rounded-2xl bg-white p-5 shadow-sm">
      <h2 className="font-jakarta text-base font-extrabold text-zodiac">Ada Kendala Pengiriman?</h2>
      <p className="mt-1.5 font-inter text-[11px] leading-relaxed text-mako">
        Tim logistik dan ahli akuakultur kami siap membantu Anda 24/7.
      </p>
      <a
        href={WA_LINK}
        target="_blank"
        rel="noreferrer"
        className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-chateau px-4 py-2.5 font-jakarta text-xs font-bold text-white hover:brightness-110"
      >
        <Headset size={14} />
        Hubungi Pusat Bantuan
      </a>
    </aside>
  )
}