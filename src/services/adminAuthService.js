// LAPISAN API SEMENTARA untuk login admin (dummy).
// Fungsi dibuat async dan mengembalikan { ok, ... } supaya saat backend siap,
// cukup isi fungsi ini dengan fetch ke API. Halaman tidak perlu diubah.
//
// Akun contoh: admin / admin123  atau  marketing / marketing123
// Catatan: password polos HANYA untuk dummy. Di backend wajib disimpan sebagai hash.

const adminAkun = [
  { id_admin: 1, nama: 'Admin Ratna Farm', username: 'admin', password: 'admin123', peran: 'CEO' },
  { id_admin: 2, nama: 'Staf Marketing', username: 'marketing', password: 'marketing123', peran: 'Staf Marketing' },
]

const tanpaPassword = ({ password: _password, ...sisanya }) => sisanya

export async function loginAdmin(username, password) {
  const akun = adminAkun.find((a) => a.username === username.trim())
  if (!akun || akun.password !== password) {
    return { ok: false, pesan: 'Username atau kata sandi salah.' }
  }
  return { ok: true, admin: tanpaPassword(akun) }
}
