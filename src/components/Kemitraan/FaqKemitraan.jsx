import { useState } from 'react'
import { BookCopy, ChevronDown } from 'lucide-react'

const faqs = [
  {
    q: 'Berapa jumlah minimum pemesanan (MOQ) untuk harga kemitraan grosir restoran?',
    a: 'Untuk pemesanan rutin atau di atas 100 KG, kami menyediakan skema harga khusus kemitraan B2B yang dapat disesuaikan dengan kebutuhan pasokan harian atau mingguan restoran Anda.',
  },
  {
    q: 'Bagaimana sistem pengiriman dan jaminan kesegaran ikan sampai di lokasi?',
    poin: [
      'Kurir Khusus Ratna Farm: Pengiriman dilakukan langsung oleh tim logistik internal menggunakan wadah beroksigen untuk memastikan ikan tetap hidup atau segar utuh hingga tiba di lokasi Anda.',
      'Jadwal Slot Panen Terjadual: Pengiriman disesuaikan dengan slot panen harian (Panen Pagi 07:00 WIB & Panen Siang 14:00 WIB) agar waktu tempuh dari kolam ke tempat Anda secepat mungkin.',
      'Garansi 100% Bebas Bau Tanah: Seluruh ikan berasal dari 7 kolam Bioflok terkontrol yang menjamin kualitas daging tebal, gurih, dan bebas dari bau lumpur.',
    ],
  },
  {
    q: 'Apakah ada pendampingan jika baru pertama kali memulai budidaya bioflok?',
    poin: [
      'Konsultasi & Edukasi Standar Kolam: Pengarahan penyiapan wadah kolam terpal bundar dan pengondisian kualitas air (DO, pH, dan aerasi).',
      'Manajemen Pakan & Pembentukan Flok: Panduan teknis pengolahan pakan dan pembentukan mikroorganisme flok alami agar budidaya efisien dan hemat biaya.',
      'Monitoring & Support Terus-menerus: Tim teknis kami siap memberikan arahan selama siklus pembesaran hingga masa panen tiba.',
    ],
  },
  {
    q: 'Bagaimana mekanisme pembayaran untuk mitra bisnis rutin?',
    poin: [
      'Pembayaran Instan & Transfer (Non-Tunai): Mendukung pembayaran cepat via QRIS Dinamis serta Transfer Bank / Virtual Account (BCA & Mandiri) untuk verifikasi otomatis saat checkout.',
      'Tunai / COD (Khusus Self-Pickup): Pembayaran langsung di tempat saat melakukan pengambilan mandiri di lokasi kolam Bioflok Ratna Farm.',
      'Sistem Invoice / Tempo (Khusus Mitra Resto Rutin): Untuk restoran atau mitra B2B yang sudah terverifikasi dan memiliki kontrak kerja sama pasokan rutin, kami menyediakan sistem penagihan berbasis invoice/tempo bulanan atau mingguan sesuai kesepakatan.',
    ],
  },
]

export default function FaqKemitraan() {
  const [openIndex, setOpenIndex] = useState(null)

  function toggle(i) {
    setOpenIndex(openIndex === i ? null : i)
  }

  return (
    <section className="bg-zumthor py-16">
      <div className="mx-auto max-w-3xl px-4 md:px-8">
        <div className="text-center">
          <p className="flex items-center justify-center gap-1.5 font-jakarta text-[10px] font-bold uppercase tracking-wide text-pelorous">
            <BookCopy size={12} />
            Pertanyaan Umum
          </p>
          <h2 className="mt-2 font-jakarta text-2xl font-extrabold text-zodiac md:text-4xl">
            Pertanyaan Seputar Kemitraan
          </h2>
          <p className="mx-auto mt-3 max-w-md font-inter text-xs text-mako">
            Informasi penting yang sering ditanyakan mengenai ketentuan dan pelaksanaan kemitraan
            Ratna Farm.
          </p>
        </div>

        <div className="mt-8 space-y-3">
          {faqs.map((item, i) => {
            const isOpen = openIndex === i
            return (
              <div key={item.q} className="rounded-xl bg-white shadow-sm">
                <button
                  onClick={() => toggle(i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="font-jakarta text-xs font-bold text-zodiac md:text-sm">
                    {item.q}
                  </span>
                  <ChevronDown
                    size={16}
                    className={`shrink-0 text-pelorous transition-transform ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 font-inter text-xs leading-relaxed text-zodiac">
                    {item.a && <p>{item.a}</p>}
                    {item.poin && (
                      <ul className="list-disc space-y-3 pl-5">
                        {item.poin.map((p) => (
                          <li key={p}>{p}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}