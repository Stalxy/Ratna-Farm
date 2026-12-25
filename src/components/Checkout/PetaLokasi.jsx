import { useEffect, useRef, useState } from 'react'
import { TITIK_FARM } from '../../data/pengiriman'

// Token publik Mapbox, diatur di file .env:  VITE_MAPBOX_TOKEN=pk...
const TOKEN = (import.meta.env.VITE_MAPBOX_TOKEN ?? '').trim()

// Mapbox baru diunduh saat peta dibutuhkan, supaya halaman lain tetap ringan
async function muatMapbox() {
  if (!TOKEN) throw new Error('VITE_MAPBOX_TOKEN belum diisi di .env')
  const [{ default: mapboxgl }] = await Promise.all([
    import('mapbox-gl'),
    import('mapbox-gl/dist/mapbox-gl.css'),
  ])
  return mapboxgl
}

// Penanda berbentuk lingkaran, dengan tulisan di atasnya bila diisi
function lingkaran(warna, ukuran, tulisan) {
  const el = document.createElement('div')
  el.style.cssText = `width:${ukuran}px;height:${ukuran}px;border-radius:50%;background:${warna};border:2px solid #ffffff;box-shadow:0 1px 4px rgba(0,0,0,.35);pointer-events:none`
  if (tulisan) {
    const label = document.createElement('span')
    label.textContent = tulisan
    label.style.cssText = `position:absolute;bottom:calc(100% + 4px);left:50%;transform:translateX(-50%);white-space:nowrap;padding:2px 6px;border-radius:4px;background:#ffffff;color:${warna};font-size:11px;font-weight:700`
    el.appendChild(label)
  }
  return el
}

// Peta untuk menandai titik pengantaran. Klik di peta = pindahkan penanda.
// titik = { lat, lng } atau null. onPilih(titik) dipanggil saat peta diklik.
// Penanda juga berpindah sendiri bila titik berubah dari luar (hasil pencarian alamat).
export default function PetaLokasi({ titik, onPilih }) {
  const wadah = useRef(null)
  const peta = useRef(null)
  const penanda = useRef(null)
  const onPilihRef = useRef(onPilih)
  const [status, setStatus] = useState('memuat') // memuat | siap | gagal

  // Selalu pakai fungsi onPilih terbaru tanpa membuat ulang peta
  useEffect(() => {
    onPilihRef.current = onPilih
  })

  // Membuat peta satu kali. Dibersihkan saat komponen dilepas.
  useEffect(() => {
    let batal = false
    let map = null
    muatMapbox()
      .then((mapboxgl) => {
        if (batal) return
        map = new mapboxgl.Map({
          accessToken: TOKEN,
          container: wadah.current,
          style: 'mapbox://styles/mapbox/streets-v12',
          language: 'id',
          center: [TITIK_FARM.lng, TITIK_FARM.lat], // Mapbox memakai urutan lng, lat
          zoom: 10,
          maxZoom: 19,
          dragRotate: false,
          pitchWithRotate: false,
          cooperativeGestures: true, // gulir halaman tidak ikut memperbesar peta
          locale: {
            'ScrollZoomBlocker.CtrlMessage': 'Tekan Ctrl sambil menggulir untuk memperbesar peta',
            'ScrollZoomBlocker.CmdMessage': 'Tekan ⌘ sambil menggulir untuk memperbesar peta',
            'TouchPanBlocker.Message': 'Gunakan dua jari untuk menggeser peta',
          },
        })
        map.addControl(new mapboxgl.NavigationControl({ showCompass: false }))

        // Penanda lokasi Ratna Farm (lingkaran navy)
        new mapboxgl.Marker({ element: lingkaran('#102d5a', 16, 'Ratna Farm') })
          .setLngLat([TITIK_FARM.lng, TITIK_FARM.lat])
          .addTo(map)

        // Penanda tujuan (lingkaran pelorous), dipasang ke peta setelah titik dipilih
        penanda.current = new mapboxgl.Marker({ element: lingkaran('#3caabd', 20) })

        map.on('click', (e) => onPilihRef.current({ lat: e.lngLat.lat, lng: e.lngLat.lng }))
        map.on('error', (e) => {
          console.error(e.error)
          // Token salah, atau domain ini tidak diizinkan oleh pemilik token
          if (e.error?.status === 401 || e.error?.status === 403) setStatus('gagal')
        })
        peta.current = map
        setStatus('siap')
      })
      .catch((err) => {
        console.error(err)
        if (!batal) setStatus('gagal')
      })

    return () => {
      batal = true
      map?.remove()
      peta.current = null
      penanda.current = null
    }
  }, [])

  // Menyamakan penanda tujuan dengan titik yang dipilih
  useEffect(() => {
    const map = peta.current
    if (!map) return
    penanda.current.remove()
    if (titik) {
      penanda.current.setLngLat([titik.lng, titik.lat]).addTo(map)
      map.jumpTo({ center: [titik.lng, titik.lat], zoom: Math.max(map.getZoom(), 14) })
    }
  }, [titik, status])

  // isolation: isolate = lapisan peta tidak menimpa Navbar saat halaman digulir
  return (
    <div
      style={{ height: 260, isolation: 'isolate' }}
      className="relative w-full overflow-hidden rounded-xl bg-zumthor/40 ring-1 ring-zumthor"
    >
      <div ref={wadah} className="h-full w-full" />
      {status !== 'siap' && (
        <p className="absolute inset-0 flex items-center justify-center p-4 text-center font-inter text-[11px] text-mako">
          {status === 'memuat' ? 'Memuat peta...' : 'Peta belum dapat dimuat. Coba muat ulang halaman.'}
        </p>
      )}
    </div>
  )
}