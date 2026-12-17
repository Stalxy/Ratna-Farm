// 35000 -> "Rp 35.000"
export const rupiah = (angka) => `Rp ${Math.round(angka).toLocaleString('id-ID')}`

// 2.5 -> "2,5"  |  10 -> "10"
export const fmtKg = (n) => n.toLocaleString('id-ID', { maximumFractionDigits: 2 })

// Membulatkan ke 2 angka desimal (menghindari 0.1 + 0.2 = 0.30000000000000004)
export const bulat2 = (n) => Math.round(n * 100) / 100

// "2026-10-24T06:45:00" -> "24 Oktober 2026"
export const tanggalPanjang = (iso) =>
  new Date(iso).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })

// "2026-10-24T06:45:00" -> "06:45 WIB"
export const jamWib = (iso) =>
  `${new Date(iso)
    .toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', hour12: false })
    .replace('.', ':')} WIB`

// "2026-10-24T06:45:00" -> "24 Okt 2026, 06:45 WIB"
export const tanggalJam = (iso) =>
  `${new Date(iso).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}, ${jamWib(iso)}`