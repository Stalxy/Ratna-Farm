import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Paperclip } from 'lucide-react'
import logo from '../../assets/logo.png'
import {
  menuBot, pesanAwal, balasBot, pesanLagi, pesanSelesai, pesanTeruskan,
  pesanMintaWa, pesanWaSalah, pesanBatal, pesanTerkirim,
} from '../../data/bot'
import { kirimAlertAdmin, rapikanNomorWa } from '../../utils/alertAdmin'
import { useAuth } from '../../context/AuthContext'
import { useAdmin } from '../../context/AdminContext'

// Penghitung untuk memberi nomor unik pada tiap pesan (dipakai sebagai key)
let urut = 0
const buatPesan = (dari, isi) => ({ id: ++urut, dari, waktu: new Date().toISOString(), ...isi })

// Isi chat dalam bentuk yang disimpan di alert panel admin
const susunPercakapan = (daftar) =>
  daftar.map((p) => ({
    pengirim: p.dari === 'bot' ? 'CHATBOT' : 'CALON_MITRA',
    isi: p.teks,
    waktu: p.waktu,
  }))

function Avatar() {
  return (
    <img
      src={logo}
      alt=""
      className="h-7 w-7 shrink-0 rounded-full bg-white object-contain p-0.5 shadow"
    />
  )
}

// Tombol tindak lanjut setelah bot menjawab (sesuai diagram alur chatbot)
const TINDAK_LANJUT = [
  { aksi: 'lagi', label: 'Ada pertanyaan lagi' },
  { aksi: 'admin', label: 'Minta dihubungi admin' },
  { aksi: 'selesai', label: 'Selesai' },
]

// Bubble pesan bot (putih, di kiri). Bisa berisi daftar menu, tombol tautan,
// dan tombol tindak lanjut.
function GelembungBot({ pesan, onMenu, onTutup, onAksi }) {
  const tombolLanjut = !pesan.tindakLanjut
    ? []
    : pesan.tindakLanjut === 'tanpa-admin'
      ? TINDAK_LANJUT.filter((t) => t.aksi !== 'admin')
      : TINDAK_LANJUT
  return (
    <div className="flex items-start gap-2">
      <Avatar />
      <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-white px-3.5 py-3 shadow-sm">
        <p className="whitespace-pre-line font-inter text-[12px] leading-relaxed text-zodiac">
          {pesan.teks}
        </p>

        {pesan.menu && (
          <ol className="mt-3 space-y-0.5">
            {menuBot.map((m) => (
              <li key={m.no}>
                <button
                  onClick={() => onMenu(m.no)}
                  className="w-full rounded-lg px-2 py-1 text-left font-inter text-[12px] text-zodiac hover:bg-zumthor"
                >
                  {m.no}. {m.label} {m.emoji}
                </button>
              </li>
            ))}
          </ol>
        )}

        {pesan.tautan && (
          <div className="mt-3 flex flex-wrap gap-2">
            {pesan.tautan.map((t) =>
              t.to ? (
                <Link
                  key={t.label}
                  to={t.to}
                  onClick={onTutup}
                  className="rounded-lg bg-zodiac px-3 py-1.5 font-jakarta text-[11px] font-bold text-white hover:brightness-125"
                >
                  {t.label}
                </Link>
              ) : (
                <a
                  key={t.label}
                  href={t.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg bg-chateau px-3 py-1.5 font-jakarta text-[11px] font-bold text-white hover:brightness-110"
                >
                  {t.label}
                </a>
              ),
            )}
          </div>
        )}

        {tombolLanjut.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5 border-t border-zumthor pt-3">
            {tombolLanjut.map((t) => (
              <button
                key={t.aksi}
                onClick={() => onAksi(t.aksi, t.label)}
                className="rounded-full border border-pelorous px-2.5 py-1 font-inter text-[11px] font-semibold text-zodiac hover:bg-zumthor"
              >
                {t.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

// Bubble pesan pengguna (hijau lembut, di kanan)
function GelembungUser({ pesan }) {
  return (
    <div className="flex justify-end">
      <p className="max-w-[80%] rounded-2xl rounded-tr-sm bg-chateau/25 px-3.5 py-2 font-inter text-[12px] text-zodiac shadow-sm">
        {pesan.teks}
      </p>
    </div>
  )
}

// Tiga titik "sedang mengetik"
function Mengetik() {
  return (
    <div className="flex items-start gap-2">
      <Avatar />
      <div className="flex gap-1 rounded-2xl rounded-tl-sm bg-white px-4 py-3 shadow-sm">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="h-1.5 w-1.5 animate-bounce rounded-full bg-mako/50"
            style={{ animationDelay: `${i * 150}ms` }}
          />
        ))}
      </div>
    </div>
  )
}

export default function PanelBot({ buka, onTutup }) {
  const [pesan, setPesan] = useState(() => [buatPesan('bot', pesanAwal)])
  const [teks, setTeks] = useState('')
  const [mengetik, setMengetik] = useState(false)
  const daftarRef = useRef(null)
  const timer = useRef(null)
  const { pengguna } = useAuth()
  const { faq } = useAdmin()
  // Alur "teruskan ke admin": null, atau { tahap: 'nama' | 'wa', pertanyaan, nama }
  const alur = useRef(null)
  // Pertanyaan/topik terakhir yang dijawab bot, dipakai bila pengguna minta dihubungi admin
  const pertanyaanTerakhir = useRef('')

  // Bersihkan timer kalau komponen dilepas
  useEffect(() => () => clearTimeout(timer.current), [])

  // Setiap ada pesan baru (atau panel dibuka), gulir ke pesan paling bawah.
  // requestAnimationFrame: menunggu tampilan selesai tersusun dulu,
  // supaya tinggi daftar sudah dihitung dengan benar sebelum digulir.
  useEffect(() => {
    const el = daftarRef.current
    if (!el) return
    const id = requestAnimationFrame(() => {
      el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
    })
    return () => cancelAnimationFrame(id)
  }, [pesan, mengetik, buka])

  // Pertanyaan diteruskan ke admin. Pengguna yang sudah login tidak perlu
  // mengisi nama dan nomor WhatsApp lagi.
  function mulaiTeruskan(alasan, pertanyaan, percakapan) {
    if (pengguna) {
      const data = { nama: pengguna.nama, whatsapp: pengguna.noWhatsapp, pertanyaan, alasan, percakapan }
      kirimAlertAdmin(data)
      alur.current = null
      return pesanTerkirim(data)
    }
    alur.current = { tahap: 'nama', pertanyaan, alasan }
    return pesanTeruskan(alasan)
  }

  // Menentukan balasan bot untuk teks atau tombol dari pengguna
  function tentukanBalasan(bersih, aksi, percakapan) {
    if (aksi === 'lagi') {
      alur.current = null
      return pesanLagi
    }
    if (aksi === 'selesai') {
      alur.current = null
      return pesanSelesai
    }
    if (aksi === 'admin') {
      return mulaiTeruskan('minta', pertanyaanTerakhir.current || 'Minta dihubungi admin', percakapan)
    }

    // Sedang dalam alur "teruskan ke admin": meminta nama, lalu nomor WhatsApp
    if (alur.current) {
      if (/^(batal|menu)$/i.test(bersih)) {
        alur.current = null
        return pesanBatal
      }
      if (alur.current.tahap === 'nama') {
        alur.current = { ...alur.current, tahap: 'wa', nama: bersih }
        return pesanMintaWa(bersih)
      }
      const whatsapp = rapikanNomorWa(bersih)
      if (!whatsapp) return pesanWaSalah
      const { nama, pertanyaan, alasan } = alur.current
      const data = { nama, whatsapp, pertanyaan, alasan, percakapan }
      kirimAlertAdmin(data)
      alur.current = null
      return pesanTerkirim(data)
    }

    const hasil = balasBot(bersih, faq)
    if (hasil.teruskan) {
      const pertanyaan =
        hasil.teruskan === 'minta' ? pertanyaanTerakhir.current || 'Minta dihubungi admin' : bersih
      return mulaiTeruskan(hasil.teruskan, pertanyaan, percakapan)
    }
    if (hasil.topik) pertanyaanTerakhir.current = /^\d/.test(bersih) ? hasil.topik : bersih
    return hasil
  }

  // aksi: tombol tindak lanjut yang diklik ('lagi' | 'admin' | 'selesai'), atau kosong
  function kirim(isi, aksi) {
    const bersih = isi.trim()
    if (!bersih || mengetik) return
    const pesanUser = buatPesan('user', { teks: bersih })
    setPesan((lama) => [...lama, pesanUser])
    setTeks('')
    setMengetik(true)
    const balasan = tentukanBalasan(bersih, aksi, susunPercakapan([...pesan, pesanUser]))
    // Jeda singkat supaya terasa seperti bot sedang mengetik
    timer.current = setTimeout(() => {
      setPesan((lama) => [...lama, buatPesan('bot', balasan)])
      setMengetik(false)
    }, 600)
  }

  function submit(e) {
    e.preventDefault()
    kirim(teks)
  }

  return (
    // zIndex 55: di atas Navbar (50), di bawah pop-up pembayaran (60).
    // Tinggi dibatasi 160px dari tinggi layar: 88px ruang tombol di bawah
    // dan 72px ruang Navbar di atas, supaya panel tidak pernah tertutup Navbar.
    <div
      style={{
        position: 'fixed',
        right: 24,
        bottom: 88,
        zIndex: 55,
        width: 'min(360px, calc(100vw - 48px))',
        height: 'min(560px, calc(100dvh - 160px))',
        display: buka ? 'flex' : 'none',
        flexDirection: 'column',
      }}
      className="overflow-hidden rounded-3xl bg-white shadow-2xl"
    >
      {/* Header */}
      <div className="flex shrink-0 items-center gap-3 bg-zodiac px-4 py-3 text-white">
        <button aria-label="Tutup chat" onClick={onTutup} className="hover:opacity-80">
          <ArrowLeft size={20} />
        </button>
        <Avatar />
        <p className="font-jakarta text-sm font-bold">Ratna Farm</p>
      </div>

      {/* Area chat dengan latar titik-titik halus */}
      <div
        className="bg-zumthor/60"
        style={{
          flex: 1,
          minHeight: 0,
          display: 'flex',
          flexDirection: 'column',
          backgroundImage: 'radial-gradient(rgba(16,45,90,0.07) 1px, transparent 1px)',
          backgroundSize: '14px 14px',
        }}
      >
        <div ref={daftarRef} className="flex-1 space-y-3 overflow-y-auto p-4" style={{ minHeight: 0 }}>
          {pesan.map((p) =>
            p.dari === 'bot' ? (
              <GelembungBot
                key={p.id}
                pesan={p}
                onMenu={(no) => kirim(String(no))}
                onTutup={onTutup}
                onAksi={(aksi, label) => kirim(label, aksi)}
              />
            ) : (
              <GelembungUser key={p.id} pesan={p} />
            ),
          )}
          {mengetik && <Mengetik />}
        </div>

        {/* Kolom ketik */}
        <form onSubmit={submit} className="shrink-0 p-3">
          <div className="flex items-center gap-2 rounded-full bg-white px-4 py-2.5 shadow-md ring-1 ring-zumthor">
            <input
              value={teks}
              onChange={(e) => setTeks(e.target.value)}
              placeholder="Ketik pesan Anda di sini"
              className="min-w-0 flex-1 bg-transparent font-inter text-xs text-zodiac outline-none placeholder:text-mako/60"
            />
            <Paperclip size={16} className="shrink-0 text-mako" />
          </div>
        </form>
      </div>
    </div>
  )
}