import { useRef, useState } from 'react'
import { LocateFixed, MapPin, Info, RefreshCw, Search } from 'lucide-react'
import KartuLangkah from './KartuLangkah'
import Field, { inputClass } from './Field'
import Modal from './Modal'
import PetaLokasi from './PetaLokasi'
import { dalamJabodetabek, fmtKm } from '../../utils/ongkir'
import { cariAlamat, alamatDariTitik } from '../../utils/geocode'

export default function FormAlamat({ alamat, onChange, onIsi, titik, onTitik, jarakKm, titikWajib }) {
  const [diluarWilayah, setDiluarWilayah] = useState(false)
  const [lokasiGagal, setLokasiGagal] = useState(false)
  // status pencarian: diam | mencari | ketemu | luar | tidak | gagal | manual
  const [cari, setCari] = useState({ status: 'diam', nama: '' })
  // Nilai kota dan kode pos yang terakhir diisi otomatis (supaya isian manual pelanggan tidak ditimpa)
  const otomatis = useRef({ kota: '', kodePos: '' })
  const terbaru = useRef({})
  const bacaBalik = useRef(null) // pencarian atau pembacaan alamat yang sedang berjalan

  // Titik di luar Jabodetabek ditolak dengan pop-up. Mengembalikan true bila titik diterima.
  function pilih(t) {
    if (!dalamJabodetabek(t)) {
      setDiluarWilayah(true)
      return false
    }
    setLokasiGagal(false)
    onTitik(t)
    return true
  }

  // Titik yang ditandai sendiri oleh pelanggan (klik peta atau lokasi saya).
  // Alamat, kota, dan kode pos lalu diisi otomatis dari titik tersebut.
  async function pilihManual(t) {
    if (!pilih(t)) return
    bacaBalik.current?.abort()
    const kontrol = new AbortController()
    bacaBalik.current = kontrol
    setCari({ status: 'membaca', nama: '' })
    try {
      const hasil = await alamatDariTitik(t, kontrol.signal)
      if (!hasil || !hasil.alamat) {
        setCari({ status: 'manual', nama: '' })
        return
      }
      otomatis.current = { kota: hasil.kota, kodePos: hasil.kodePos }
      onIsi({ alamat: hasil.alamat, kota: hasil.kota, kodePos: hasil.kodePos })
      setCari({ status: 'terisi', nama: '' })
    } catch (err) {
      if (err.name !== 'AbortError') setCari({ status: 'manual', nama: '' })
    }
  }

  // Selalu simpan versi terbaru supaya pencarian di bawah tidak memakai data lama
  terbaru.current = { pilih, onIsi, alamat }

  // Tombol "Cari Alamat": lokasi dicari sekali, lalu penanda muncul di peta.
  // Kota dan kode pos ikut terisi.
  async function cariLokasi() {
    const jalan = alamat.alamat.trim()
    const kota = alamat.kota.trim()
    if (jalan.length < 5) {
      setCari({ status: 'pendek', nama: '' })
      return
    }
    const kotaManual = kota && kota !== otomatis.current.kota ? kota : ''
    const teks =
      kotaManual && !jalan.toLowerCase().includes(kotaManual.toLowerCase())
        ? `${jalan}, ${kotaManual}`
        : jalan

    bacaBalik.current?.abort()
    const kontrol = new AbortController()
    bacaBalik.current = kontrol
    setCari({ status: 'mencari', nama: '' })
    try {
      const hasil = await cariAlamat(teks, kontrol.signal)
      if (!hasil) {
        onTitik(null) // titik lama bukan milik alamat ini
        setCari({ status: 'tidak', nama: '' })
        return
      }

      const diterima = terbaru.current.pilih({ lat: hasil.lat, lng: hasil.lng })
      if (!diterima) onTitik(null)
      setCari({
        status: !diterima ? 'luar' : hasil.perkiraan ? 'perkiraan' : 'ketemu',
        nama: hasil.nama,
        teks: jalan,
      })

      const sekarang = terbaru.current.alamat
      const data = {}
      if (hasil.kota && (!sekarang.kota || sekarang.kota === otomatis.current.kota)) {
        data.kota = hasil.kota
        otomatis.current.kota = hasil.kota
      }
      if (hasil.kodePos && (!sekarang.kodePos || sekarang.kodePos === otomatis.current.kodePos)) {
        data.kodePos = hasil.kodePos
        otomatis.current.kodePos = hasil.kodePos
      }
      if (Object.keys(data).length > 0) terbaru.current.onIsi(data)
    } catch (err) {
      if (err.name === 'AbortError') return
      onTitik(null)
      setCari({ status: 'gagal', nama: '' })
    }
  }

  // Alamat diubah setelah dicari -> ingatkan pelanggan untuk menekan tombol lagi
  const alamatBerubah =
    (cari.status === 'ketemu' || cari.status === 'perkiraan') && cari.teks !== alamat.alamat.trim()

  function lokasiSaya() {
    if (!navigator.geolocation) {
      setLokasiGagal(true)
      return
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => pilihManual({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      () => setLokasiGagal(true),
    )
  }

  const pesanCari = {
    pendek: 'Tulis alamat lebih lengkap dulu, lalu tekan Cari Alamat.',
    mencari: 'Mencari lokasi alamat Anda di peta...',
    ketemu: 'Lokasi ditemukan dan sudah ditandai di peta. Bila kurang tepat, klik peta untuk memindahkan penanda.',
    perkiraan: 'Nama jalan tidak ditemukan persis, penanda dipasang di area terdekat. Klik peta untuk memindahkan ke titik yang tepat.',    
    luar: 'Alamat ini berada di luar wilayah Jabodetabek.',
    tidak: 'Alamat belum ditemukan. Tulis nama jalan dan kota lebih lengkap, atau klik peta untuk menandai sendiri.',
    gagal: 'Pencarian alamat gagal (periksa koneksi internet). Klik peta untuk menandai lokasi sendiri.',
    manual: 'Titik ditandai manual di peta. Alamatnya belum terbaca, silakan tulis alamat lengkap.',
    membaca: 'Membaca alamat dari titik di peta...',
    terisi: 'Titik ditandai manual. Alamat, kota, dan kode pos diisi otomatis dari titik ini. Lengkapi nomor rumah bila perlu.',
  }[cari.status]

  return (
    <KartuLangkah judul="Alamat Pengiriman">
      <div className="space-y-4">
        <Field label="Alamat Pengiriman Lengkap *">
          <textarea
            name="alamat"
            value={alamat.alamat}
            onChange={onChange}
            required
            rows={3}
            placeholder="Contoh: Jl. Melawai Raya No. 5, Kebayoran Baru, Jakarta Selatan"
            className={`${inputClass} resize-none`}
          />
        </Field>

        <button
          type="button"
          onClick={cariLokasi}
          disabled={cari.status === 'mencari'}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-zodiac px-4 py-2.5 font-jakarta text-xs font-bold text-white hover:brightness-125 disabled:opacity-60 sm:w-auto"
        >
          <Search size={14} />
          {cari.status === 'mencari' ? 'Mencari...' : 'Cari Alamat'}
        </button>
        {alamatBerubah && (
          <p className="font-inter text-[11px] text-thunderbird">
            Alamat sudah diubah. Tekan Cari Alamat lagi supaya titik di peta ikut diperbarui.
          </p>
        )}

        <div className="grid gap-4 sm:grid-cols-[1fr_140px]">
          <Field label="Kota / Kabupaten *">
            <input
              name="kota"
              value={alamat.kota}
              onChange={onChange}
              required
              placeholder="Terisi otomatis dari alamat"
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
            <span className="font-jakarta text-[10px] font-bold text-zodiac">Titik Lokasi di Peta *</span>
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
            <PetaLokasi titik={titik} onPilih={pilihManual} />
          </div>
          <p className="mt-1 text-right font-inter text-[9px] text-mako/70">
            Pencarian alamat © OpenStreetMap contributors
          </p>

          {pesanCari && (
            <p
              className={`mt-1 flex items-start gap-1.5 font-inter text-[11px] leading-snug ${
                cari.status === 'luar' || cari.status === 'tidak' || cari.status === 'gagal'
                  ? 'text-thunderbird'
                  : 'text-mako'
              }`}
            >
              {cari.status === 'mencari' || cari.status === 'membaca' ? (
                <RefreshCw size={12} className="mt-0.5 shrink-0 animate-spin" />
              ) : (
                <Info size={12} className="mt-0.5 shrink-0" />
              )}
              <span>
                {pesanCari}
                  {(cari.status === 'ketemu' || cari.status === 'perkiraan') && cari.nama && (
                  <span className="mt-0.5 block text-[10px] text-mako/80">{cari.nama}</span>
                )}
              </span>
            </p>
          )}

          <p
            className={`mt-2 flex items-center gap-1.5 font-inter text-[11px] ${
              titikWajib && !titik ? 'font-semibold text-thunderbird' : 'text-mako'
            }`}
          >
            <MapPin size={12} className="shrink-0" />
            {titik
              ? `Jarak dari Ratna Farm sekitar ${fmtKm(jarakKm)} km.`
              : titikWajib
                ? 'Titik lokasi wajib ada. Tulis alamat lalu tekan Cari Alamat, atau klik peta untuk menandai tujuan pengantaran.'
                : 'Tulis alamat di atas lalu tekan Cari Alamat. Anda juga bisa klik peta langsung.'}
          </p>
          {lokasiGagal && (
            <p className="mt-1 font-inter text-[11px] text-thunderbird">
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
              Titik yang Anda pilih berada di luar wilayah pengantaran. Silakan isi ulang alamat,
              atau gunakan metode Ambil Sendiri di Tambak.
            </p>
            <button
              type="button"
              onClick={() => setDiluarWilayah(false)}
              className="mt-5 rounded-lg bg-zodiac px-5 py-2.5 font-jakarta text-xs font-bold text-white hover:brightness-125"
            >
              Isi Ulang Alamat
            </button>
          </div>
        </Modal>
      )}
    </KartuLangkah>
  )
}