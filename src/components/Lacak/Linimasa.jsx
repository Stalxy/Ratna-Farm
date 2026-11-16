import { Check, CircleDot, Circle } from 'lucide-react'

const tahapan = [
  { judul: 'Pesanan Diterima & Diverifikasi', desc: 'Sistem otomatis mencatat pesanan.' },
  {
    judul: 'Panen',
    desc: 'Ikan dipanen segar dari kolam biofloc, melalui pencucian higienis dan quality control ketat.',
  },
  { judul: 'Pengiriman Logistik', desc: 'Armada khusus dalam perjalanan menuju lokasi Anda.' },
  {
    judul: 'Tiba di Lokasi / Selesai',
    desc: 'Serah terima pesanan kepada penerima dengan verifikasi kode unik.',
  },
]

export default function Linimasa({ tahap, jam = [], estimasiJam }) {
  return (
    <ol>
      {tahapan.map((t, i) => {
        const selesai = i < tahap
        const aktif = i === tahap
        const terakhir = i === tahapan.length - 1

        return (
          <li key={t.judul} className="flex gap-3">
            <div className="flex flex-col items-center">
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                  selesai
                    ? 'bg-pelorous text-white'
                    : aktif
                      ? 'bg-pelorous/15 text-pelorous ring-2 ring-pelorous'
                      : 'bg-zumthor text-mako/60'
                }`}
              >
                {selesai ? (
                  <Check size={13} strokeWidth={3} />
                ) : aktif ? (
                  <CircleDot size={13} className="animate-pulse" />
                ) : (
                  <Circle size={11} />
                )}
              </span>
              {!terakhir && <span className="mt-1 w-px flex-1 bg-zumthor" />}
            </div>

            <div className={terakhir ? '' : 'pb-5'}>
              <p
                className={`flex flex-wrap items-center gap-2 font-jakarta text-xs font-bold ${
                  selesai || aktif ? 'text-zodiac' : 'text-mako/70'
                }`}
              >
                {i + 1}. {t.judul}
                {jam[i] && (selesai || aktif) && (
                  <span className="font-inter text-[9px] font-normal text-mako">{jam[i]}</span>
                )}
                {aktif && (
                  <span className="rounded bg-pelorous/15 px-1.5 py-0.5 text-[8px] font-bold text-pelorous">
                    Aktif Saat Ini
                  </span>
                )}
                {terakhir && !selesai && estimasiJam && (
                  <span className="rounded bg-zumthor px-1.5 py-0.5 text-[8px] font-bold text-mako">
                    Estimasi {estimasiJam}
                  </span>
                )}
              </p>
              <p className="mt-0.5 font-inter text-[10px] text-mako">{t.desc}</p>
            </div>
          </li>
        )
      })}
    </ol>
  )
}