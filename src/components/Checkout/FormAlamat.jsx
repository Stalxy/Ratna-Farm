import { useState } from 'react'
import { LocateFixed, MapPin, Info } from 'lucide-react'
import KartuLangkah from './KartuLangkah'
import Field, { inputClass } from './Field'
import Modal from './Modal'
import PetaLokasi from './PetaLokasi'
import { dalamJabodetabek, fmtKm } from '../../utils/ongkir'

export default function FormAlamat({ alamat, onChange, titik, onTitik, jarakKm, titikWajib }) {
  const [diluarWilayah, setDiluarWilayah] = useState(false)
  const [lokasiGagal, setLokasiGagal] = useState(false)

  // Titik di luar Jabodetabek ditolak dengan pop-up. Titik lama tetap dipakai.
  function pilih(t) {
    if (!dalamJabodetabek(t)) {
      setDiluarWilayah(true)
      return
    }
    setLokasiGagal(false)
    onTitik(t)
  }

  function lokasiSaya() {
    if (!navigator.geolocation) {
      setLokasiGagal(true)
      return
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => pilih({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      () => setLokasiGagal(true),
    )
  }

  return (
    <KartuLangkah badge="Diantar" judul="Alamat Pengiriman & Titik Lokasi" info="Khusus Jabodetabek">
      <div className="space-y-4">
        <Field label="Alamat Pengiriman Lengkap *">
          <textarea
            name="alamat"
            value={alamat.alamat}
            onChange={onChange}
            required
            rows={3}
            placeholder="Contoh: Jl. Terusan Buah Batu No. 142, Ruko Sentra Kuliner Blok B2, RT 04 / RW 08"
            className={`${inputClass} resize-none`}
          />
        </Field>

        <div className="grid gap-4 sm:grid-cols-[1fr_140px]">
          <Field label="Kota / Kabupaten *">
            <input
              name="kota"
              value={alamat.kota}
              onChange={onChange}
              required
              placeholder="Contoh: Jakarta Selatan"
              className={inputClass}
            />
          </Field>
          <Field label="Kode Pos *">
            <input
              name="kodePos"
              value={alamat.kodePos}
              onChange={onChange}
              required
              inputMode="numeric"
              maxLength={5}
              pattern="[0-9]{5}"
              title="Kode pos terdiri dari 5 angka"
              placeholder="12345"
              className={inputClass}
            />
          </Field>
        </div>

        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-jakarta text-[10px] font-bold text-zodiac">Tandai Titik Lokasi *</span>
            <button
              type="button"
              onClick={lokasiSaya}
              className="flex items-center gap-1.5 rounded-md bg-zumthor px-2.5 py-1 font-jakarta text-[10px] font-bold text-zodiac hover:bg-pelorous/20"
            >
              <LocateFixed size={12} />
              Gunakan lokasi saya
            </button>
          </div>

          <div className="mt-1.5">
            <PetaLokasi titik={titik} onPilih={pilih} />
          </div>

          <p
            className={`mt-2 flex items-center gap-1.5 font-inter text-[10px] ${
              titikWajib && !titik ? 'font-semibold text-thunderbird' : 'text-mako'
            }`}
          >
            <MapPin size={12} className="shrink-0" />
            {titik
              ? `Titik ditandai. Jarak dari Ratna Farm sekitar ${fmtKm(jarakKm)} km.`
              : titikWajib
                ? 'Titik lokasi wajib ditandai. Klik peta untuk menandai tujuan pengantaran.'
                : 'Klik peta untuk menandai tujuan pengantaran.'}
          </p>
          {lokasiGagal && (
            <p className="mt-1 font-inter text-[10px] text-thunderbird">
              Lokasi tidak dapat dibaca. Izinkan akses lokasi di browser, atau klik peta langsung.
            </p>
          )}
        </div>
      </div>

      {diluarWilayah && (
        <Modal onTutup={() => setDiluarWilayah(false)} lebar={360}>
          <div className="p-6 text-center">
            <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-thunderbird/10 text-thunderbird">
              <Info size={22} />
            </span>
            <h3 className="mt-4 font-jakarta text-base font-extrabold text-zodiac">
              Pengiriman hanya tersedia di Jabodetabek saja
            </h3>
            <p className="mt-2 font-inter text-xs leading-relaxed text-mako">
              Titik yang Anda pilih berada di luar wilayah pengantaran. Silakan pilih titik lain,
              atau gunakan metode Ambil Sendiri di Tambak.
            </p>
            <button
              type="button"
              onClick={() => setDiluarWilayah(false)}
              className="mt-5 rounded-lg bg-zodiac px-5 py-2.5 font-jakarta text-xs font-bold text-white hover:brightness-125"
            >
              Pilih Ulang Lokasi
            </button>
          </div>
        </Modal>
      )}
    </KartuLangkah>
  )
}