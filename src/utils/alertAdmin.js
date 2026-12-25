// Alert WhatsApp ke admin (SIMULASI: disimpan di localStorage dan ditulis ke Console).
// Nanti diganti POST ke backend yang mengirim WA ke admin (WhatsApp Business API / Fonnte).
const KUNCI = 'ratna-farm-alert-admin'

// "0812..." / "812..." / "+62 812..." -> "+62812...". null kalau bukan nomor HP yang wajar.
export function rapikanNomorWa(teks) {
  let angka = teks.replace(/\D/g, '')
  if (angka.startsWith('62')) angka = angka.slice(2)
  if (angka.startsWith('0')) angka = angka.slice(1)
  if (!/^8\d{8,12}$/.test(angka)) return null
  return `+62${angka}`
}

// Isi pesan WhatsApp yang diterima admin
export function teksAlert({ nama, whatsapp, pertanyaan }) {
  return [
    '🔔 Calon mitra minta dihubungi (dari chatbot website)',
    `Nama: ${nama}`,
    `WhatsApp: ${whatsapp}`,
    `Pertanyaan: ${pertanyaan}`,
  ].join('\n')
}

// percakapan: isi chat sampai alert dikirim, [{ pengirim, isi, waktu }], tampil di panel admin
export function kirimAlertAdmin({ nama, whatsapp, pertanyaan, alasan, percakapan }) {
  const alert = {
    nama,
    whatsapp,
    pertanyaan,
    // 'minta' = pengunjung minta dihubungi, selain itu = pertanyaan tidak terjawab bot
    alasan: alasan === 'minta' ? 'MINTA_DIHUBUNGI' : 'TIDAK_TERJAWAB',
    waktu: new Date().toISOString(),
    percakapan,
    teks: teksAlert({ nama, whatsapp, pertanyaan }),
  }
  let lama = []
  try {
    lama = JSON.parse(localStorage.getItem(KUNCI)) ?? []
  } catch {
    lama = []
  }
  localStorage.setItem(KUNCI, JSON.stringify([alert, ...(Array.isArray(lama) ? lama : [])]))
  console.info(`[Simulasi] Alert WhatsApp ke admin:\n${alert.teks}`)
  // Beri tahu panel admin bahwa ada alert baru (menu Alert Calon Mitra)
  window.dispatchEvent(new Event('ratna-farm-alert-baru'))
  return alert
}