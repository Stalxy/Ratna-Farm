import { useState } from 'react'
import { MessageCircle, Globe, CircleCheck, ChevronDown } from 'lucide-react'
import { useAdmin } from '../../context/AdminContext'
import { ALASAN_ALERT_LABEL } from '../../data/adminData'
import { tanggalPanjang, jamWib } from '../../utils/format'
import { JudulHalaman, Kartu, Lencana, Tombol, Kosong } from '../../components/Admin/ui'

// 0812-xxxx -> https://wa.me/62812xxxx
const linkWa = (kontak) => `https://wa.me/${kontak.replace(/\D/g, '').replace(/^0/, '62')}`

function KartuAlert({ a, onTindak }) {
  const [buka, setBuka] = useState(false)
  const selesai = a.status === 'DITINDAKLANJUTI'
  const Kanal = a.kanal === 'WHATSAPP' ? MessageCircle : Globe

  return (
    <Kartu>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex gap-3">
          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-zumthor text-zodiac">
            <Kanal size={16} />
          </span>
          <div>
            <p className="font-jakarta text-sm font-extrabold text-zodiac">{a.nama_calon_mitra}</p>
            <p className="font-inter text-[11px] text-mako">
              {a.kanal === 'WHATSAPP' ? 'WhatsApp' : 'Website'} · {tanggalPanjang(a.waktu_kirim)}, {jamWib(a.waktu_kirim)}
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <Lencana tone={a.alasan === 'MINTA_DIHUBUNGI' ? 'biru' : 'kuning'}>{ALASAN_ALERT_LABEL[a.alasan]}</Lencana>
          <Lencana tone={selesai ? 'hijau' : 'merah'}>{selesai ? 'Ditindaklanjuti' : 'Perlu tindak lanjut'}</Lencana>
        </div>
      </div>

      <p className="mt-3 font-inter text-sm text-zodiac">{a.ringkasan}</p>
      <p className="mt-1 font-inter text-xs text-mako">Kontak: <b className="text-zodiac">{a.kontak_calon_mitra}</b></p>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <a
          href={linkWa(a.kontak_calon_mitra)}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg bg-chateau px-4 py-2 font-jakarta text-xs font-bold text-white hover:brightness-110"
        >
          <MessageCircle size={14} /> Hubungi via WhatsApp
        </a>
        {!selesai && (
          <Tombol varian="garis" onClick={() => onTindak(a.id_alert)}>
            <CircleCheck size={14} /> Tandai Ditindaklanjuti
          </Tombol>
        )}
        <button
          onClick={() => setBuka(!buka)}
          aria-expanded={buka}
          className="ml-auto flex items-center gap-1 font-jakarta text-xs font-bold text-pelorous hover:underline"
        >
          Percakapan <ChevronDown size={14} className={buka ? 'rotate-180' : ''} />
        </button>
      </div>

      {buka && (
        <ul className="mt-4 space-y-2 rounded-xl bg-zumthor/60 p-3">
          {a.pesan.map((m, i) => (
            <li key={i} className={`flex ${m.pengirim === 'CHATBOT' ? 'justify-end' : ''}`}>
              <p
                className={`max-w-[85%] whitespace-pre-line rounded-xl px-3 py-2 font-inter text-xs ${
                  m.pengirim === 'CHATBOT' ? 'bg-zodiac text-white' : 'bg-white text-zodiac'
                }`}
              >
                {m.isi}
                <span className="mt-0.5 block text-[9px] opacity-60">{jamWib(m.waktu)}</span>
              </p>
            </li>
          ))}
        </ul>
      )}
    </Kartu>
  )
}

export default function AlertMitra() {
  const { daftarAlert, tandaiAlertDitindaklanjuti } = useAdmin()
  const [saring, setSaring] = useState('TERKIRIM')

  const tampil = [...daftarAlert]
    .filter((a) => saring === 'SEMUA' || a.status === saring)
    .sort((a, b) => new Date(b.waktu_kirim) - new Date(a.waktu_kirim))

  return (
    <>
      <JudulHalaman
        judul="Alert Calon Mitra"
        deskripsi="Alert dikirim chatbot saat pertanyaan tidak terjawab atau calon mitra minta dihubungi. Di sistem asli, alert yang sama juga masuk ke WhatsApp admin."
      />

      <div className="mb-5 flex flex-wrap gap-2">
        {[['TERKIRIM', 'Perlu tindak lanjut'], ['DITINDAKLANJUTI', 'Sudah ditindaklanjuti'], ['SEMUA', 'Semua']].map(([id, label]) => (
          <button
            key={id}
            onClick={() => setSaring(id)}
            className={`rounded-full px-4 py-1.5 font-jakarta text-xs font-bold transition ${
              saring === id ? 'bg-zodiac text-white' : 'bg-white text-zodiac hover:bg-white/70'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {tampil.length === 0 ? (
        <Kartu><Kosong teks="Tidak ada alert pada kategori ini." /></Kartu>
      ) : (
        <div className="space-y-4">
          {tampil.map((a) => <KartuAlert key={a.id_alert} a={a} onTindak={tandaiAlertDitindaklanjuti} />)}
        </div>
      )}
    </>
  )
}
