// Pencarian alamat menjadi titik koordinat memakai OpenStreetMap (Nominatim).
// Gratis, tanpa kunci, tapi hanya untuk pemakaian ringan (maks. sekitar 1 permintaan per detik).
const URL_CARI = 'https://nominatim.openstreetmap.org/search'
const URL_BALIK = 'https://nominatim.openstreetmap.org/reverse'

// Membuang nomor rumah, RT/RW, blok, teks dalam kurung. "Jl."/"Jln." diubah jadi "Jalan".
function sederhanakan(teks) {
  return teks
    .replace(/\bjln?\.?\s+/gi, 'Jalan ')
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

// Jeda antar-pencarian (Nominatim membatasi 1 permintaan per detik)
function jeda(ms, signal) {
  return new Promise((selesai, batal) => {
    const t = setTimeout(selesai, ms)
    signal?.addEventListener(
      'abort',
      () => {
        clearTimeout(t)
        batal(new DOMException('Dibatalkan', 'AbortError'))
      },
      { once: true },
    )
  })
}

// Mengembalikan { lat, lng, nama, kota, kodePos, perkiraan } atau null.
// Bila jalannya tidak ketemu, dicari area-nya (kelurahan/kecamatan/kota): perkiraan = true.
export async function cariAlamat(teks, signal) {
  const penuh = teks.trim()
  const ringkas = sederhanakan(penuh)
  const bagian = ringkas.split(',').map((s) => s.trim()).filter(Boolean)
  const tepat = [penuh, ringkas, bagian.slice(0, 2).join(', ')]
  const area = bagian.length > 1 ? [bagian.slice(1).join(', '), bagian.slice(-2).join(', ')] : []
  const kandidat = [...new Set([...tepat, ...area])].filter((q) => q.length >= 4)

  for (let i = 0; i < kandidat.length; i++) {
    const q = kandidat[i]
    if (i > 0) await jeda(1100, signal)
    const h = await cari(q, signal)
    if (h) {
      const a = h.address ?? {}
      return {
        lat: Number(h.lat),
        lng: Number(h.lon),
        nama: h.display_name,
        kota: a.city || a.town || a.municipality || a.county || a.state_district || '',
        kodePos: a.postcode || '',
        perkiraan: !tepat.includes(q),
      }
    }
  }
  return null
}


// Kebalikan dari cariAlamat: titik di peta -> { alamat, kota, kodePos } atau null.
export async function alamatDariTitik({ lat, lng }, signal) {
  const params = new URLSearchParams({
    lat: String(lat),
    lon: String(lng),
    format: 'jsonv2',
    addressdetails: '1',
    zoom: '18',
    'accept-language': 'id',
  })
  const res = await fetch(`${URL_BALIK}?${params}`, { signal })
  if (!res.ok) throw new Error('Pembacaan alamat gagal')
  const data = await res.json()
  if (!data || data.error) return null

  const a = data.address ?? {}
  const jalan = a.road ? (a.house_number ? `${a.road} No. ${a.house_number}` : a.road) : ''
  const bagian = [
    jalan,
    a.neighbourhood || a.hamlet,
    a.village || a.suburb,
    a.city_district || a.district,
  ].filter(Boolean)
  const unik = [...new Set(bagian)]
  const alamat =
    unik.length > 0 ? unik.join(', ') : (data.display_name ?? '').split(',').slice(0, 3).join(',').trim()

  return {
    alamat,
    kota: a.city || a.town || a.municipality || a.county || a.state_district || '',
    kodePos: a.postcode || '',
  }
}