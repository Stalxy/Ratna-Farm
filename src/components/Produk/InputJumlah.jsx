import { useEffect, useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import { bulat2, fmtKg } from '../../utils/format'

// Pengatur jumlah: tombol - dan + plus kolom angka yang bisa diketik.
// nilai    : angka saat ini (disimpan oleh komponen induk)
// onUbah   : dipanggil dengan angka baru
// min, max : batas angka
// langkah  : loncatan tombol - dan + (mis. 0.5). Angka yang diketik dibulatkan ke kelipatannya
// desimal  : true = boleh mengetik angka desimal (mis. 2,5)
// satuan   : teks setelah angka (mis. "KG")
// kecil    : tampilan ringkas untuk dalam tabel
export default function InputJumlah({
  nilai,
  onUbah,
  min = 1,
  max = 999,
  langkah = 1,
  desimal = false,
  satuan,
  kecil = false,
  label = 'Jumlah',
}) {
  // teks = isi kolom saat diketik. Dipisah dari nilai supaya kolom boleh
  // kosong sementara (mis. saat menghapus angka lalu mengetik yang baru).
  const [teks, setTeks] = useState(fmtKg(nilai))

  // Kalau nilai berubah dari luar (klik + atau -), isi kolom ikut berubah
  useEffect(() => {
    setTeks(fmtKg(nilai))
  }, [nilai])

  const atur = (n) =>
    onUbah(bulat2(Math.min(max, Math.max(min, Math.round(n / langkah) * langkah))))

  function ketik(e) {
    let t = e.target.value
    if (desimal) {
      // Angka dengan satu pemisah desimal (titik atau koma), maksimal dua angka di belakangnya
      t = t.replace(/[^\d.,]/g, '')
      const m = t.match(/^(\d{0,3})([.,]?)(\d{0,2})/)
      t = m ? m[1] + m[2] + m[3] : ''
    } else {
      t = t.replace(/\D/g, '').slice(0, String(max).length)
    }
    setTeks(t)
    const angka = Number(t.replace(',', '.'))
    // Angka yang valid langsung dipakai, jadi total ikut berubah saat mengetik
    if (t !== '' && !Number.isNaN(angka) && angka >= min) atur(angka)
  }

  // Kolom ditinggalkan: kembalikan ke angka terakhir yang sah
  function selesai() {
    setTeks(fmtKg(nilai))
  }

  const tombol = kecil ? 'h-6 w-6 hover:bg-white' : 'h-8 w-8 bg-zumthor hover:bg-pelorous/20'

  return (
    <div className={`flex items-center ${kecil ? 'gap-1.5' : 'gap-3'}`}>
      <button
        type="button"
        aria-label={`Kurangi ${label}`}
        disabled={nilai <= min}
        onClick={() => atur(nilai - langkah)}
        className={`flex items-center justify-center rounded-full text-zodiac transition disabled:cursor-not-allowed disabled:opacity-40 ${tombol}`}
      >
        <Minus size={kecil ? 12 : 13} />
      </button>

      <input
        type="text"
        inputMode={desimal ? 'decimal' : 'numeric'}
        aria-label={label}
        value={teks}
        onChange={ketik}
        onBlur={selesai}
        onFocus={(e) => e.target.select()}
        onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
        className={`rounded-md bg-transparent text-center font-jakarta font-bold text-zodiac outline-none focus:bg-white focus:ring-2 focus:ring-pelorous ${
          kecil ? 'w-11 text-xs' : 'w-12 text-sm'
        }`}
      />
      {satuan && <span className="font-jakarta text-xs font-bold text-zodiac">{satuan}</span>}

      <button
        type="button"
        aria-label={`Tambah ${label}`}
        disabled={nilai >= max}
        onClick={() => atur(nilai + langkah)}
        className={`flex items-center justify-center rounded-full text-zodiac transition disabled:cursor-not-allowed disabled:opacity-40 ${tombol}`}
      >
        <Plus size={kecil ? 12 : 13} />
      </button>
    </div>
  )
}