import { X, Check } from 'lucide-react'
import Modal from './Modal'

export default function NotifBerhasil({ onTutup }) {
  return (
    <Modal onTutup={onTutup} lebar="max-w-xs">
      <div className="relative p-5 text-center">
        <button
          aria-label="Tutup"
          onClick={onTutup}
          className="absolute right-3 top-3 text-mako hover:text-zodiac"
        >
          <X size={15} />
        </button>
        <p className="font-jakarta text-[10px] font-bold uppercase leading-snug text-zodiac">
          Selamat
          <br />
          Pembayaran Berhasil
        </p>
        <div className="mt-4 flex h-28 items-center justify-center rounded-xl bg-zumthor">
          <Check size={72} strokeWidth={4} className="text-chateau" />
        </div>
      </div>
    </Modal>
  )
}