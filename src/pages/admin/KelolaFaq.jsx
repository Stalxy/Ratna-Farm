import { useState } from 'react'
import { Plus, Pencil, Trash2 } from 'lucide-react'
import { useAdmin } from '../../context/AdminContext'
import { JudulHalaman, Kartu, Lencana, Tombol, Isian, Modal, Kosong, inputAdmin } from '../../components/Admin/ui'

const KOSONG = { pertanyaan: '', kata_kunci: '', jawaban: '', aktif: true }

// Basis pengetahuan chatbot kemitraan (tabel basis_pengetahuan)
export default function KelolaFaq() {
  const { faq, simpanFaq, hapusFaq, ubahAktifFaq } = useAdmin()
  const [form, setForm] = useState(null)

  function kirim(e) {
    e.preventDefault()
    simpanFaq({ ...form, pertanyaan: form.pertanyaan.trim(), jawaban: form.jawaban.trim(), kata_kunci: form.kata_kunci.trim() })
    setForm(null)
  }

  return (
    <>
      <JudulHalaman
        judul="FAQ Chatbot"
        deskripsi="Jawaban yang dipakai chatbot kemitraan (website dan WhatsApp). Kata kunci membantu chatbot menemukan jawaban yang tepat."
        aksi={<Tombol onClick={() => setForm({ ...KOSONG })}><Plus size={14} /> Tambah FAQ</Tombol>}
      />

      {faq.length === 0 ? (
        <Kartu><Kosong teks="Belum ada FAQ." /></Kartu>
      ) : (
        <ul className="space-y-4">
          {faq.map((f) => (
            <li key={f.id_faq}>
              <Kartu>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <p className="font-jakarta text-sm font-extrabold text-zodiac">{f.pertanyaan}</p>
                  <button onClick={() => ubahAktifFaq(f.id_faq)} title="Klik untuk mengaktifkan/menonaktifkan" aria-label={`Ubah status ${f.pertanyaan}`}>
                    <Lencana tone={f.aktif ? 'hijau' : 'abu'}>{f.aktif ? 'Aktif' : 'Nonaktif'}</Lencana>
                  </button>
                </div>
                <p className="mt-2 font-inter text-xs leading-relaxed text-mako">{f.jawaban}</p>
                {f.kata_kunci && (
                  <p className="mt-2 font-inter text-[11px] text-mako">
                    Kata kunci: <span className="font-semibold text-zodiac">{f.kata_kunci}</span>
                  </p>
                )}
                <div className="mt-4 flex gap-2">
                  <Tombol varian="pelan" onClick={() => setForm({ ...f })}><Pencil size={13} /> Ubah</Tombol>
                  <Tombol
                    varian="pelan"
                    className="!text-thunderbird"
                    onClick={() => window.confirm('Hapus FAQ ini?') && hapusFaq(f.id_faq)}
                  >
                    <Trash2 size={13} /> Hapus
                  </Tombol>
                </div>
              </Kartu>
            </li>
          ))}
        </ul>
      )}

      {form && (
        <Modal judul={form.id_faq ? 'Ubah FAQ' : 'Tambah FAQ'} onTutup={() => setForm(null)}>
          <form onSubmit={kirim} className="space-y-4">
            <Isian label="Pertanyaan">
              <input value={form.pertanyaan} onChange={(e) => setForm({ ...form, pertanyaan: e.target.value })} className={inputAdmin} required />
            </Isian>
            <Isian label="Kata kunci" bantuan="Pisahkan dengan koma. Contoh: kemitraan, grosir, harga">
              <input value={form.kata_kunci} onChange={(e) => setForm({ ...form, kata_kunci: e.target.value })} className={inputAdmin} />
            </Isian>
            <Isian label="Jawaban">
              <textarea value={form.jawaban} onChange={(e) => setForm({ ...form, jawaban: e.target.value })} rows={4} className={inputAdmin} required />
            </Isian>
            <label className="flex items-center gap-2 font-inter text-xs text-zodiac">
              <input type="checkbox" checked={form.aktif} onChange={(e) => setForm({ ...form, aktif: e.target.checked })} />
              Aktif (dipakai chatbot)
            </label>
            <div className="flex justify-end gap-2 pt-2">
              <Tombol varian="garis" onClick={() => setForm(null)}>Batal</Tombol>
              <Tombol type="submit">Simpan</Tombol>
            </div>
          </form>
        </Modal>
      )}
    </>
  )
}
