import { useState } from 'react'
import { FileText, ChevronDown, Send } from 'lucide-react'

const program = ['Pasokan Resto Rutin', 'Reseller Frozen']

const inputClass =
  'w-full rounded-lg bg-white px-4 py-2.5 font-inter text-xs text-zodiac shadow-md outline-none ring-1 ring-zumthor placeholder:text-mako/70 focus:ring-2 focus:ring-pelorous'

function Field({ label, className = '', children }) {
  return (
    <label className={`block ${className}`}>
      <span className="font-jakarta text-[10px] font-bold text-zodiac">{label}</span>
      <div className="mt-1.5">{children}</div>
    </label>
  )
}

export default function FormPengajuan() {
  const [form, setForm] = useState({
    nama: '',
    whatsapp: '',
    kota: '',
    program: '',
    kebutuhan: '',
    catatan: '',
  })

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault() 
    console.log('Pengajuan kemitraan:', form)
  }

  return (
    <section id="formulir" className="scroll-mt-16 bg-zodiac px-4 py-16 md:px-8">
      <div className="mx-auto max-w-3xl rounded-3xl bg-white p-6 shadow-2xl md:p-10">
        <div className="text-center">
          <p className="flex items-center justify-center gap-1.5 font-jakarta text-[10px] font-bold uppercase tracking-wide text-pelorous">
            <FileText size={12} />
            Registrasi Resmi
          </p>
          <h2 className="mt-2 font-jakarta text-2xl font-extrabold text-zodiac md:text-3xl">
            Formulir Pengajuan Kemitraan
          </h2>
          <p className="mx-auto mt-2 max-w-md font-inter text-xs text-mako">
            Isi data berikut untuk mendapatkan penawaran proposal kemitraan resmi dan jadwal
            konsultasi teknis.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 grid gap-4 md:grid-cols-2">
          <Field label="Nama Lengkap / Nama Usaha">
            <input
              name="nama"
              value={form.nama}
              onChange={handleChange}
              placeholder="Contoh: Resto Danau Asri / Bpk. Hendra Gunawan"
              className={inputClass}
            />
          </Field>

          <Field label="Nomor WhatsApp / HP">
            <input
              name="whatsapp"
              value={form.whatsapp}
              onChange={handleChange}
              placeholder="Contoh: 0812-XXXX-XXXX"
              className={inputClass}
            />
          </Field>

          <Field label="Kota / Lokasi Usaha">
            <input
              name="kota"
              value={form.kota}
              onChange={handleChange}
              placeholder="Contoh: Bandung Barat / Cimahi / Jakarta Selatan"
              className={inputClass}
            />
          </Field>

          <Field label="Jenis Kemitraan yang Diminati">
            <div className="relative">
              <select
                name="program"
                value={form.program}
                onChange={handleChange}
                className={`${inputClass} appearance-none pr-10`}
              >
                <option value="">Pilih Program Kemitraan</option>
                {program.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={16}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-pelorous"
              />
            </div>
          </Field>

          {/* md:col-span-2: kolom ini selebar dua kolom */}
          <Field label="Estimasi Kebutuhan" className="md:col-span-2">
            <input
              name="kebutuhan"
              value={form.kebutuhan}
              onChange={handleChange}
              placeholder="Contoh: 50 KG/Minggu atau 2 Kolam Budidaya"
              className={inputClass}
            />
          </Field>

          <Field label="Catatan / Deskripsi Singkat Usaha" className="md:col-span-2">
            <textarea
              name="catatan"
              value={form.catatan}
              onChange={handleChange}
              rows={4}
              placeholder="Ceritakan model bisnis Anda atau rencana kerjasama yang diharapkan..."
              className={`${inputClass} resize-none`}
            />
          </Field>

          <div className="flex justify-center md:col-span-2">
            <button
              type="submit"
              className="flex items-center gap-2 rounded-lg bg-zodiac px-6 py-3 font-jakarta text-xs font-bold text-white shadow-lg hover:brightness-125"
            >
              Kirim Pengajuan Kemitraan
              <Send size={14} />
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}