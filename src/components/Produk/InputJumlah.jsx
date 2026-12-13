import { useEffect, useState } from 'react'
import { Minus, Plus } from 'lucide-react'

// Pengatur jumlah: tombol - dan + plus kolom angka yang bisa diketik.
// nilai    : angka saat ini (disimpan oleh komponen induk)
// onUbah   : dipanggil dengan angka baru
// min, max : batas angka
// satuan   : teks setelah angka (mis. "KG")
// kecil    : tampilan ringkas untuk dalam tabel
export default function InputJumlah({
  nilai,
  onUbah,
  min = 1,
  max = 999,
  satuan,
  kecil = false,
  label = 'Jumlah',
}) {
  // teks = isi kolom saat diketik. Dipisah dari nilai supaya kolom boleh
  // kosong sementara (mis. saat menghapus angka lalu mengetik yang baru).
  const [teks, setTeks] = useState(String(nilai))

  // Kalau nilai berubah dari luar (klik + atau -), isi kolom ikut berubah
  useEffect(() => {
    setTeks(String(nilai))
  }, [nilai])

  const atur = (n) => onUbah(Math.min(max, Math.max(min, n)))

  function ketik(e) {
    // Hanya angka, dan panjangnya dibatasi sesuai angka maksimum
    const digit = e.target.value.replace(/\D/g, '').slice(0, String(max).length)
    setTeks(digit)
    // Angka yang valid langsung dipakai, jadi total ikut berubah saat mengetik
    if (digit !== '' && Number(digit) >= min) atur(Number(digit))
  }

  // Kolom ditinggalkan: kalau kosong atau di bawah minimal, kembalikan ke angka terakhir yang sah
  function selesai() {
    setTeks(String(nilai))
  }

  const tombol = kecil ? 'h-6 w-6 hover:bg-white' : 'h-8 w-8 bg-zumthor hover:bg-pelorous/20'

  return (
    <div className={`flex items-center ${kecil ? 'gap-1.5' : 'gap-3'}`}>
      <button
        type="button"
        aria-label={`Kurangi ${label}`}
        disabled={nilai <= min}
        onClick={() => atur(nilai - 1)}
        className={`flex items-center justify-center rounded-full text-zodiac transition disabled:cursor-not-allowed disabled:opacity-40 ${tombol}`}
      >
        <Minus size={kecil ? 12 : 13} />
      </button>

      <input
        type="text"
        inputMode="numeric"
        aria-label={label}
        value={teks}
        onChange={ketik}
        onBlur={selesai}
        onFocus={(e) => e.target.select()}
        onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
        className={`rounded-md bg-transparent text-center font-jakarta font-bold text-zodiac outline-none focus:bg-white focus:ring-2 focus:ring-pelorous ${
          kecil ? 'w-9 text-xs' : 'w-12 text-sm'
        }`}
      />
      {satuan && <span className="font-jakarta text-xs font-bold text-zodiac">{satuan}</span>}

      <button
        type="button"
        aria-label={`Tambah ${label}`}
        disabled={nilai >= max}
        onClick={() => atur(nilai + 1)}
        className={`flex items-center justify-center rounded-full text-zodiac transition disabled:cursor-not-allowed disabled:opacity-40 ${tombol}`}
      >
        <Plus size={kecil ? 12 : 13} />
      </button>
    </div>
  )
}