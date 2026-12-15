// Pencarian alamat menjadi titik koordinat memakai OpenStreetMap (Nominatim).
// Gratis, tanpa kunci, tapi hanya untuk pemakaian ringan (maks. sekitar 1 permintaan per detik).
// Di sistem sungguhan, pencarian ini diganti Maps API lewat backend.
const URL_CARI = 'https://nominatim.openstreetmap.org/search'

// Membuang bagian yang sering membuat pencarian gagal: nomor rumah, RT/RW, blok, dan teks dalam kurung
function sederhanakan(teks) {
  return teks
    .replace(/\(.*?\)/g, ' ')
    .replace(/\b(rt|rw)\.?\s*\d+/gi, ' ')
    .replace(/\b(no|nomor)\.?\s*\d+\w*/gi, ' ')
    .replace(/\bblok\s*\w+/gi, ' ')
    .replace(/\s\/\s/g, ' ')
    .replace(/\s{2,}/g, ' ')
    .replace(/(\s*,\s*)+/g, ', ')
    .replace(/^,\s*|,\s*$/g, '')
    .trim()
}

async function cari(q, signal) {
  const params = new URLSearchParams({
    q,
    format: 'jsonv2',
    addressdetails: '1',
    limit: '1',
    countrycodes: 'id',
    'accept-language': 'id',
  })
  const res = await fetch(`${URL_CARI}?${params}`, { signal })
  if (!res.ok) throw new Error('Pencarian alamat gagal')
  const data = await res.json()
  return data[0] ?? null
}

// Mengembalikan { lat, lng, nama, kota, kodePos } atau null kalau alamat tidak ditemukan.
// Dicoba beberapa kali: alamat apa adanya, versi yang disederhanakan, lalu dua bagian pertamanya.
export async function cariAlamat(teks, signal) {
  const penuh = teks.trim()
  const ringkas = sederhanakan(penuh)
  const bagian = ringkas.split(',').map((s) => s.trim()).filter(Boolean)
  const kandidat = [...new Set([penuh, ringkas, bagian.slice(0, 2).join(', ')])].filter(
    (q) => q.length >= 6,
  )

  for (const q of kandidat) {
    const h = await cari(q, signal)
    if (h) {
      const a = h.address ?? {}
      return {
        lat: Number(h.lat),
        lng: Number(h.lon),
        nama: h.display_name,
        kota: a.city || a.town || a.municipality || a.county || a.state_district || '',
        kodePos: a.postcode || '',
      }
    }
  }
  return null
}