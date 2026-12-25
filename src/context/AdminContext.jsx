import { createContext, useContext, useEffect, useMemo } from 'react'
import useLocalStorage from '../hooks/useLocalStorage'
import { useAdminAuth } from './AdminAuthContext'
import { usePesanan } from './PesananContext'
import { pakaiApi } from '../utils/api'
import { buatSlug, terapkanProdukAdmin } from '../utils/sinkronAdmin'
import { dataSetelahLunas, estimasiAwal } from '../utils/preorder'
import { adaptasiPesanan, ALUR_STATUS, tambahWaktu } from '../utils/adapterPesanan'
import { produkAwal, pesananContohAdmin, alertAwal, faqAwal } from '../data/adminData'

// Pusat data untuk semua halaman admin.
// SEMENTARA: data disimpan di localStorage browser. Setiap fungsi aksi di bawah
// (ubahStatusPesanan, simpanProduk, dst.) nanti diganti pemanggilan API backend;
// halaman admin cukup memakai fungsi yang sama.
const AdminContext = createContext(null)
const K = 'ratna-farm-admin-'

// Status admin -> status yang dipakai halaman pelanggan (Lacak & Riwayat)
const STATUS_PELANGGAN = {
  BARU: 'baru',
  DIPROSES: 'proses',
  DIKIRIM_SIAP_DIAMBIL: 'pengiriman',
  SELESAI: 'selesai',
  DIBATALKAN: 'dibatalkan',
}
const BAYAR_PELANGGAN = { BELUM_DIBAYAR: 'belum_dibayar', TERBAYAR: 'terbayar', GAGAL: 'gagal', DIKEMBALIKAN: 'dikembalikan' }

// Alert dari chatbot website (utils/alertAdmin.js) -> bentuk alert di panel admin
function bacaAlertChatbot() {
  try {
    const daftar = JSON.parse(localStorage.getItem('ratna-farm-alert-admin'))
    if (!Array.isArray(daftar)) return []
    return daftar.map((a) => ({
      id_alert: `bot-${a.waktu}`,
      alasan: a.alasan ?? 'TIDAK_TERJAWAB',
      ringkasan: a.pertanyaan,
      nama_calon_mitra: a.nama,
      kontak_calon_mitra: a.whatsapp,
      kanal: 'WEBSITE',
      waktu_kirim: a.waktu,
      status: 'TERKIRIM',
      id_admin_penindak: null,
      pesan: a.percakapan ?? [{ pengirim: 'CALON_MITRA', isi: a.pertanyaan, waktu: a.waktu }],
    }))
  } catch {
    return []
  }
}

export function AdminProvider({ children }) {
  const { admin } = useAdminAuth()
  const { semua: pesananCheckout, perbaruiPesanan } = usePesanan()

  const [produk, setProduk] = useLocalStorage(K + 'produk', produkAwal)
  const [perubahan, setPerubahan] = useLocalStorage(K + 'perubahan-pesanan', {})
  const [daftarAlert, setDaftarAlert] = useLocalStorage(K + 'alert', alertAwal)
  const [faq, setFaq] = useLocalStorage(K + 'faq', faqAwal)

  // Perubahan produk & stok langsung berlaku di katalog pelanggan
  useEffect(() => {
    if (!pakaiApi) terapkanProdukAdmin(produk)
  }, [produk])

  // Masukkan alert baru dari chatbot ke daftar alert admin (yang sudah ada tidak diulang)
  useEffect(() => {
    function sinkronAlert() {
      const dariBot = bacaAlertChatbot()
      setDaftarAlert((lama) => {
        const baru = dariBot.filter((a) => !lama.some((x) => x.id_alert === a.id_alert))
        return baru.length ? [...baru, ...lama] : lama
      })
    }
    sinkronAlert()
    window.addEventListener('ratna-farm-alert-baru', sinkronAlert)
    window.addEventListener('storage', sinkronAlert) // chatbot dibuka di tab lain
    return () => {
      window.removeEventListener('ratna-farm-alert-baru', sinkronAlert)
      window.removeEventListener('storage', sinkronAlert)
    }
  }, [setDaftarAlert])

  // Pesanan pelanggan (dari Checkout / data contoh) ikut diperbarui supaya Lacak & Riwayat sama
  function teruskanKePelanggan(id, ubah) {
    if (pesananCheckout.some((p) => p.kode === id)) perbaruiPesanan(id, ubah)
  }

  // ===== PESANAN =====
  // Gabungan: pesanan dari halaman Checkout + riwayat contoh, lalu perubahan admin ditumpuk di atas.
  const pesanan = useMemo(() => {
    const dasar = [...pesananCheckout.map(adaptasiPesanan), ...pesananContohAdmin()]
    return dasar
      .map((p) => {
        const o = perubahan[p.id_pesanan]
        if (!o) return p
        const gabung = { ...p, ...o.ubah, riwayat: [...p.riwayat, ...(o.riwayatBaru ?? [])] }
        if (gabung.is_preorder && gabung.waktu_bayar && o.ubah?.waktu_bayar) {
          gabung.estimasi_siap = tambahWaktu(gabung.waktu_bayar, { hari: 1 })
        }
        return gabung
      })
      .sort((a, b) => new Date(b.tanggal) - new Date(a.tanggal))
  }, [pesananCheckout, perubahan])

  function cariPesananAdmin(kode) {
    return pesanan.find((p) => p.id_pesanan === kode)
  }

  function tumpuk(id, ubah, riwayat) {
    setPerubahan((lama) => {
      const sebelumnya = lama[id] ?? {}
      return {
        ...lama,
        [id]: {
          ubah: { ...sebelumnya.ubah, ...ubah },
          riwayatBaru: riwayat ? [...(sebelumnya.riwayatBaru ?? []), riwayat] : (sebelumnya.riwayatBaru ?? []),
        },
      }
    })
  }

  // Aturan dari diagram: pesanan hanya diproses bila status bayar TERBAYAR.
  // Urutan: BARU -> DIPROSES -> DIKIRIM_SIAP_DIAMBIL -> SELESAI. Boleh DIBATALKAN dari BARU/DIPROSES.
  function ubahStatusPesanan(id, statusBaru, catatan = '') {
    const p = cariPesananAdmin(id)
    if (!p) return { ok: false, pesan: 'Pesanan tidak ditemukan.' }

    if (statusBaru === 'DIBATALKAN') {
      if (!['BARU', 'DIPROSES'].includes(p.status_pesanan)) {
        return { ok: false, pesan: 'Pesanan yang sudah dikirim atau selesai tidak bisa dibatalkan.' }
      }
    } else {
      if (p.status_bayar !== 'TERBAYAR') {
        return { ok: false, pesan: 'Pesanan hanya dapat diproses setelah pembayaran TERBAYAR.' }
      }
      if (ALUR_STATUS.indexOf(statusBaru) !== ALUR_STATUS.indexOf(p.status_pesanan) + 1) {
        return { ok: false, pesan: 'Urutan status tidak valid.' }
      }
    }

    tumpuk(id, { status_pesanan: statusBaru }, {
      status_lama: p.status_pesanan,
      status_baru: statusBaru,
      waktu_ubah: new Date().toISOString(),
      id_admin_pengubah: admin?.id_admin ?? null,
      catatan,
    })
    teruskanKePelanggan(id, { status: STATUS_PELANGGAN[statusBaru] })
    return { ok: true }
  }

  // HANYA UNTUK SIMULASI. Di sistem asli status bayar diisi otomatis dari notifikasi Midtrans.
  function simulasiNotifikasiMidtrans(id, statusBayar) {
    // Pesanan pelanggan: status bayar disimpan di satu tempat (PesananContext), supaya
    // admin, Lacak, dan Riwayat selalu sama walau pelanggan membayar belakangan.
    const pelanggan = pesananCheckout.find((p) => p.kode === id)
    if (pelanggan) {
      perbaruiPesanan(
        id,
        statusBayar === 'TERBAYAR'
          ? dataSetelahLunas({ isPreorder: pelanggan.isPreorder === true, metodeTerima: pelanggan.metodeTerima })
          : {
              statusBayar: BAYAR_PELANGGAN[statusBayar],
              lunasPada: null,
              estimasiSiap: null,
              estimasi: estimasiAwal(pelanggan.isPreorder === true),
            },
      )
      return
    }
    tumpuk(id, {
      status_bayar: statusBayar,
      waktu_bayar: statusBayar === 'TERBAYAR' ? new Date().toISOString() : null,
    })
  }

  // ===== PRODUK & STOK =====
  // Varian MARINASI tidak punya stok sendiri: ikut stok produk segar (id_produk_sumber).
  function stokTersedia(p) {
    if (p.varian === 'MARINASI') {
      return produk.find((x) => x.id_produk === p.id_produk_sumber)?.stok_kg ?? 0
    }
    return p.stok_kg ?? 0
  }

  function simpanProduk(data) {
    const marinasi = data.varian === 'MARINASI'
    const bersih = {
      ...data,
      harga_per_kg: Number(data.harga_per_kg),
      stok_kg: marinasi ? null : Number(data.stok_kg || 0),
      lama_po_hari: marinasi ? Math.max(1, Number(data.lama_po_hari || 1)) : 0,
      id_produk_sumber: marinasi ? Number(data.id_produk_sumber) || null : null,
    }
    if (bersih.id_produk) {
      setProduk((lama) => lama.map((p) => (p.id_produk === bersih.id_produk ? { ...p, ...bersih } : p)))
    } else {
      setProduk((lama) => {
        const id = Math.max(0, ...lama.map((p) => p.id_produk)) + 1
        return [...lama, { ...bersih, slug: buatSlug(bersih.nama, id), id_produk: id }]
      })
    }
  }

  function hapusProduk(id) {
    if (produk.some((p) => p.id_produk_sumber === id)) {
      return { ok: false, pesan: 'Produk ini menjadi sumber stok varian marinasi. Hapus/ubah varian marinasinya dulu.' }
    }
    setProduk((lama) => lama.filter((p) => p.id_produk !== id))
    return { ok: true }
  }

  const ubahStatusProduk = (id, status) =>
    setProduk((lama) => lama.map((p) => (p.id_produk === id ? { ...p, status } : p)))

  const ubahStok = (id, kg) =>
    setProduk((lama) => lama.map((p) => (p.id_produk === id ? { ...p, stok_kg: Math.max(0, Number(kg) || 0) } : p)))

  // ===== ALERT CALON MITRA =====
  const tandaiAlertDitindaklanjuti = (id) =>
    setDaftarAlert((lama) =>
      lama.map((a) =>
        a.id_alert === id ? { ...a, status: 'DITINDAKLANJUTI', id_admin_penindak: admin?.id_admin ?? null } : a,
      ),
    )

  // ===== BASIS PENGETAHUAN CHATBOT =====
  function simpanFaq(data) {
    if (data.id_faq) {
      setFaq((lama) => lama.map((f) => (f.id_faq === data.id_faq ? { ...f, ...data } : f)))
    } else {
      setFaq((lama) => [...lama, { ...data, id_faq: Math.max(0, ...lama.map((f) => f.id_faq)) + 1 }])
    }
  }
  const hapusFaq = (id) => setFaq((lama) => lama.filter((f) => f.id_faq !== id))
  const ubahAktifFaq = (id) => setFaq((lama) => lama.map((f) => (f.id_faq === id ? { ...f, aktif: !f.aktif } : f)))

  return (
    <AdminContext.Provider
      value={{
        pesanan, cariPesananAdmin, ubahStatusPesanan, simulasiNotifikasiMidtrans,
        produk, stokTersedia, simpanProduk, hapusProduk, ubahStatusProduk, ubahStok,
        daftarAlert, tandaiAlertDitindaklanjuti,
        faq, simpanFaq, hapusFaq, ubahAktifFaq,
      }}
    >
      {children}
    </AdminContext.Provider>
  )
}

export function useAdmin() {
  return useContext(AdminContext)
}
