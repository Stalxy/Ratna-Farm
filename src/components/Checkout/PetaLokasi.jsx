import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { TITIK_FARM } from '../../data/pengiriman'

// Peta untuk menandai titik pengantaran. Klik di peta = pindahkan penanda.
// titik = { lat, lng } atau null. onPilih(titik) dipanggil saat peta diklik.
// Penanda juga berpindah sendiri bila titik berubah dari luar (hasil pencarian alamat).
export default function PetaLokasi({ titik, onPilih }) {
  const wadah = useRef(null)
  const peta = useRef(null)
  const penanda = useRef(null)
  const onPilihRef = useRef(onPilih)

  // Selalu pakai fungsi onPilih terbaru tanpa membuat ulang peta
  useEffect(() => {
    onPilihRef.current = onPilih
  })

  // Membuat peta satu kali. Dibersihkan saat komponen dilepas.
  useEffect(() => {
    const map = L.map(wadah.current, { scrollWheelZoom: false, attributionControl: false }).setView(
      [TITIK_FARM.lat, TITIK_FARM.lng],
      11,
    )
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19 }).addTo(map)

    // Penanda lokasi Ratna Farm (lingkaran navy)
    L.circleMarker([TITIK_FARM.lat, TITIK_FARM.lng], {
      radius: 7, color: '#ffffff', weight: 2, fillColor: '#102d5a', fillOpacity: 1,
    })
      .addTo(map)
      .bindTooltip('Ratna Farm', { permanent: true, direction: 'top' })

    map.on('click', (e) => onPilihRef.current({ lat: e.latlng.lat, lng: e.latlng.lng }))
    peta.current = map

    return () => {
      map.remove()
      peta.current = null
      penanda.current = null
    }
  }, [])

  // Menyamakan penanda tujuan dengan titik yang dipilih
  useEffect(() => {
    const map = peta.current
    if (!map) return
    if (penanda.current) {
      penanda.current.remove()
      penanda.current = null
    }
    if (titik) {
      penanda.current = L.circleMarker([titik.lat, titik.lng], {
        radius: 9, color: '#ffffff', weight: 3, fillColor: '#3caabd', fillOpacity: 1,
      }).addTo(map)
      map.setView([titik.lat, titik.lng], Math.max(map.getZoom(), 14))
    }
  }, [titik])

  // isolation: isolate = lapisan peta tidak menimpa Navbar saat halaman digulir
  return (
    <div
      ref={wadah}
      style={{ height: 260, isolation: 'isolate' }}
      className="w-full overflow-hidden rounded-xl ring-1 ring-zumthor"
    />
  )
}