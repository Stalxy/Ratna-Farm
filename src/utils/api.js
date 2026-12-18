// Penghubung website ke backend Ratna Farm.
//
// Alamat server diatur di file .env:  VITE_API_URL=https://alamat-backend.com
// Kalau VITE_API_URL kosong / tidak ada, website tetap jalan memakai data contoh (dummy).
//
// PERHATIAN: bentuk respons JSON di bawah masih PERKIRAAN (belum ada contoh dari tim
// backend). Bagian yang ditandai "SESUAIKAN" perlu dicocokkan dengan respons aslinya.

export const API_URL = (import.meta.env.VITE_API_URL ?? '').trim().replace(/\/$/, '')
export const pakaiApi = API_URL !== ''

// Memanggil satu endpoint. Melempar Error kalau gagal (status bukan 2xx).
export async function panggilApi(path, { method = 'GET', body, signal } = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    method,
    signal,
    headers: {
      Accept: 'application/json',
      ...(body ? { 'Content-Type': 'application/json' } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  })
  const json = await res.json().catch(() => null)
  if (!res.ok) {
    const err = new Error(json?.message ?? `Permintaan ke server gagal (${res.status})`)
    err.status = res.status
    throw err
  }
  // SESUAIKAN: banyak backend membungkus hasil di dalam "data"
  return json?.data ?? json
}

// ---------------------------------------------------------------- Produk

// SESUAIKAN nama field dengan respons GET /api/produk
function produkDariApi(p) {
  return {
    id: p.id_produk ?? p.id,
    slug: p.slug ?? String(p.id_produk ?? p.id),
    nama: p.nama_produk ?? p.nama,
    kategori: p.kategori, // 'fresh' | 'marinasi' | 'lainnya'
    status: p.status, // 'tersedia' | 'musiman' | 'restock'
    harga: p.harga_per_kg ?? p.harga,
    deskripsi: p.deskripsi,
    image: p.gambar_url ?? p.gambar,
    stokKg: p.stok_tersedia_kg ?? p.stok_kg,
    grosir: p.harga_grosir, // [{ kg, harga }] bila ada
  }
}

// GET /api/produk
export async function ambilDaftarProduk(signal) {
  const data = await panggilApi('/api/produk', { signal })
  return (Array.isArray(data) ? data : []).map(produkDariApi)
}

// GET /api/produk/{id_produk}
export async function ambilDetailProduk(id, signal) {
  const data = await panggilApi(`/api/produk/${encodeURIComponent(id)}`, { signal })
  return produkDariApi(data)
}

// ---------------------------------------------------------------- Ongkos kirim

// POST /api/ongkir/hitung
// SESUAIKAN isi body dan nama field respons
export async function hitungOngkirApi({ titik, beratKg, metode }, signal) {
  const data = await panggilApi('/api/ongkir/hitung', {
    method: 'POST',
    signal,
    body: { lat: titik.lat, lng: titik.lng, berat_kg: beratKg, metode_terima: metode },
  })
  const jarakKm = data.jarak_km ?? null
  return {
    ongkir: Number(data.ongkir ?? data.biaya ?? 0),
    jarakKm,
    keterangan: data.keterangan ?? (jarakKm != null ? `${jarakKm} km` : 'Dihitung server'),
  }
}

// ---------------------------------------------------------------- Pesanan

// POST /api/pesanan -> { kode, total }
// SESUAIKAN isi body dan nama field respons
export async function buatPesananApi(p) {
  const data = await panggilApi('/api/pesanan', {
    method: 'POST',
    body: {
      nama_penerima: p.penerima.nama,
      no_whatsapp: p.penerima.whatsapp,
      catatan: p.penerima.catatan,
      alamat: p.penerima.alamat,
      metode_terima: p.metodeTerima, // 'diantar' | 'ambil'
      lokasi: p.lokasi, // { lat, lng, kota, kodePos } atau null
      metode_bayar: 'qris',
      email_akun: p.pemilik, // null bila tanpa login
      items: p.items.map((i) => ({ id_produk: i.idProduk ?? i.slug, varian: i.varian, kg: i.kg })),
    },
  })
  return { kode: data.kode_pesanan ?? data.kode, total: data.total ?? null }
}

// GET /api/pesanan/{kode_pesanan} -> pesanan dengan bentuk yang dipakai halaman Lacak,
// atau null bila tidak ditemukan (404).
// SESUAIKAN: kalau nama field backend berbeda, petakan di sini.
export async function ambilPesananApi(kode, signal) {
  try {
    const d = await panggilApi(`/api/pesanan/${encodeURIComponent(kode)}`, { signal })
    return {
      ...d,
      kode: d.kode_pesanan ?? d.kode,
      statusBayar: d.status_bayar ?? d.statusBayar,
      metodeTerima: d.metode_terima ?? d.metodeTerima,
      metodeBayar: d.metode_bayar ?? d.metodeBayar ?? 'qris',
      isPreorder: d.is_preorder ?? d.isPreorder ?? false,
      jam: d.jam ?? [],
      items: (d.items ?? []).map((i) => ({
        slug: i.slug ?? i.id_produk,
        varian: i.varian,
        hargaPerKg: i.harga_per_kg ?? i.hargaPerKg,
        kg: i.kg,
      })),
    }
  } catch (err) {
    if (err.status === 404) return null
    throw err
  }
}

// ---------------------------------------------------------------- Pembayaran

// POST /api/pembayaran/qris -> { gambarQr, kedaluwarsa }
// SESUAIKAN: Midtrans biasanya memberi URL gambar QR (actions "generate-qr-code")
export async function buatQrisApi(kode, signal) {
  const data = await panggilApi('/api/pembayaran/qris', {
    method: 'POST',
    signal,
    body: { kode_pesanan: kode },
  })
  return { gambarQr: data.qr_url ?? data.qr_image ?? null, kedaluwarsa: data.expired_at ?? null }
}

// GET /api/pembayaran/{kode_pesanan}/status -> 'menunggu' | 'terbayar' | 'gagal'
// SESUAIKAN daftar nilai status dari backend
export async function cekStatusBayarApi(kode, signal) {
  const data = await panggilApi(`/api/pembayaran/${encodeURIComponent(kode)}/status`, { signal })
  const s = String(data.status ?? data.status_bayar ?? '').toLowerCase()
  if (['terbayar', 'lunas', 'paid', 'settlement', 'capture', 'success'].includes(s)) return 'terbayar'
  if (['gagal', 'failed', 'expire', 'expired', 'deny', 'cancel', 'kedaluwarsa'].includes(s)) return 'gagal'
  return 'menunggu'
}
