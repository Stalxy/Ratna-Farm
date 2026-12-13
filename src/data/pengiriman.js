// Lokasi Ratna Farm = titik awal perhitungan jarak.
// PERKIRAAN. Ganti dengan koordinat sebenarnya (di Google Maps: klik kanan di lokasi
// farm, lalu klik angka koordinat untuk menyalinnya).
export const TITIK_FARM = { lat: -6.29, lng: 106.96 }

// Aturan ongkir (dari activity diagram)
export const BATAS_GRATIS_KM = 4 // jarak di bawah ini gratis
export const BATAS_BERAT_MOTOR = 5 // berat sampai 5 kg memakai motor
export const TARIF_MOTOR = 2000 // Rp per km
export const TARIF_MOBIL = 3000 // Rp per km (berat di atas 5 kg)

// Kotak batas KASAR wilayah Jabodetabek untuk pengecekan sementara di browser.
// Pengecekan yang benar tetap dilakukan backend (Maps API).
export const WILAYAH_JABODETABEK = { latMin: -6.85, latMax: -5.95, lngMin: 106.3, lngMax: 107.25 }