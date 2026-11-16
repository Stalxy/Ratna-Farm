import { useState } from 'react'
import { X, Copy, Check } from 'lucide-react'
import Modal from './Modal'
import { BANK } from '../../data/pembayaran'
import { rupiah } from '../../utils/format'

const panduan = [
  'Buka aplikasi M-Banking atau kunjungi ATM terdekat.',
  'Transfer tagihan ke nomor rekening di atas.',
  'Simpan bukti transfer/struk transaksi untuk konfirmasi.',
]

function TombolSalin({ teks, label }) {
  const [tersalin, setTersalin] = useState(false)

  function salin() {
    navigator.clipboard?.writeText(teks)
    setTersalin(true)
    setTimeout(() => setTersalin(false), 1500)
  }

  return (
    <button
      type="button"
      onClick={salin}
      className="flex shrink-0 items-center gap-1 rounded-md bg-white px-2 py-1 font-jakarta text-[9px] font-bold text-chateau ring-1 ring-zumthor hover:bg-zumthor"
    >
      {tersalin ? <Check size={10} /> : <Copy size={10} />}
      {tersalin ? 'Tersalin' : label}
    </button>
  )
}

export default function PopupTransfer({ total, onTutup, onSudah }) {
  return (
    <Modal onTutup={onTutup} lebar="max-w-md">
      <div className="flex items-start justify-between gap-3 px-5 pt-4">
        <div>
          <h3 className="font-jakarta text-sm font-extrabold text-zodiac">Instruksi Transfer Bank</h3>
          <p className="mt-1 font-inter text-[10px] text-mako">
            Silakan transfer tepat sesuai total nominal ke salah satu rekening resmi Ratna Farm di
            bawah ini.
          </p>
        </div>
        <button aria-label="Tutup" onClick={onTutup} className="text-mako hover:text-zodiac">
          <X size={16} />
        </button>
      </div>

      <div className="space-y-3 p-5">
        <div className="flex items-center justify-between gap-3 rounded-xl bg-zumthor p-3">
          <div>
            <p className="font-jakarta text-[8px] font-bold uppercase text-mako">Total Pembayaran Tagihan</p>
            <p className="font-jakarta text-xl font-extrabold text-zodiac">{rupiah(total)}</p>
            <p className="font-inter text-[9px] text-pelorous">Termasuk PPN</p>
          </div>
          <TombolSalin teks={String(total)} label="Salin Nominal" />
        </div>

        <p className="font-jakarta text-xs font-bold text-zodiac">Pilihan Rekening Bank Resmi:</p>
        {BANK.map((b) => (
          <div key={b.kode} className="flex items-center gap-3 rounded-xl bg-zumthor p-3">
            <span className="flex h-8 w-10 shrink-0 items-center justify-center rounded bg-white font-jakarta text-[10px] font-extrabold text-zodiac">
              {b.kode}
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-jakarta text-[11px] font-bold text-zodiac">
                {b.rekening} <span className="font-inter text-[9px] font-normal text-mako">{b.nama}</span>
              </p>
              <p className="font-inter text-[9px] text-mako">a.n. {b.an}</p>
            </div>
            <TombolSalin teks={b.rekening.replace(/-/g, '')} label="Salin No. Rek" />
          </div>
        ))}

        <div className="rounded-xl bg-zumthor/70 p-3">
          <p className="font-jakarta text-[8px] font-bold uppercase text-mako">Panduan singkat transfer:</p>
          <ol className="mt-1.5 space-y-1 font-inter text-[10px] text-mako">
            {panduan.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ol>
        </div>

        <div className="grid grid-cols-[1fr_auto] gap-2">
          <button
            onClick={onSudah}
            className="rounded-lg bg-zodiac px-4 py-2.5 font-jakarta text-xs font-bold text-white hover:brightness-125"
          >
            Saya Sudah Transfer
          </button>
          <button
            onClick={onTutup}
            className="rounded-lg bg-zumthor px-4 py-2.5 font-jakarta text-xs font-bold text-zodiac"
          >
            Tutup
          </button>
        </div>
      </div>
    </Modal>
  )
}