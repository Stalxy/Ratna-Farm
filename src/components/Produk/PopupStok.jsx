import { Info } from 'lucide-react'
import Modal from '../Checkout/Modal'
import { fmtKg } from '../../utils/format'

// Pop-up: "stok ikan hanya tersisa X kg (total segar + marinasi), silakan ubah jumlah"
export default function PopupStok({ masalah, onTutup, tombol = 'Ubah Jumlah' }) {
  const m = masalah[0]
  const habis = m.sisaKg <= 0

  return (
    <Modal onTutup={onTutup} lebar={380}>
      <div className="p-6 text-center">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-thunderbird/10 text-thunderbird">
          <Info size={24} />
        </span>
        <h3 className="mt-4 font-jakarta text-lg font-extrabold text-zodiac">
          Stok ikan tidak mencukupi
        </h3>
        <p className="mt-2 font-inter text-[13px] leading-relaxed text-mako">
          {m.produkHabis ? (
            `${m.produkHabis} sedang habis dan tidak dapat dipesan.`
          ) : habis ? (
            'Stok ikan sedang habis.'
          ) : (
            <>
              Stok ikan hanya tersisa{' '}
              <span className="font-bold text-zodiac">{fmtKg(m.sisaKg)} kg</span> (total segar + marinasi).
            </>
          )}{' '}
          {m.produkHabis ? (
            'Silakan hapus dari keranjang.'
          ) : (
            <>
              Jumlah yang Anda pilih bersama isi keranjang adalah{' '}
              <span className="font-bold text-zodiac">{fmtKg(m.diminta)} kg</span>. Silakan ubah jumlah.
            </>
          )}
        </p>
        <button
          type="button"
          onClick={onTutup}
          className="mt-5 rounded-lg bg-zodiac px-6 py-2.5 font-jakarta text-xs font-bold text-white hover:brightness-125"
        >
          {tombol}
        </button>
      </div>
    </Modal>
  )
}