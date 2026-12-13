import { CircleCheck } from 'lucide-react'
import KartuLangkah from './KartuLangkah'
import Field, { inputClass } from './Field'

export default function FormPenerima({ form, onChange }) {
  const waValid = form.whatsapp.replace(/\D/g, '').length >= 9

  return (
    <KartuLangkah no={1} judul="Informasi Penerima" info="Tamu / Tanpa Akun">
      <div className="space-y-4">
        <Field label="Nama Lengkap Pembeli / Bisnis *" hint="Perorangan / Rumah Makan / Catering">
          <input
            name="nama"
            value={form.nama}
            onChange={onChange}
            required
            placeholder="Contoh: Budi Santoso (RM Barokah Bahari)"
            className={inputClass}
          />
        </Field>

        <Field label="Nomor WhatsApp Aktif *">
          <span className="relative block">
            <span className="absolute left-3 top-1/2 flex -translate-y-1/2 items-center gap-1.5 font-inter text-xs text-zodiac">
              <span className="h-3 w-4 rounded-sm bg-linear-to-b from-thunderbird to-white ring-1 ring-mako/20" />
              +62
            </span>
            <input
              name="whatsapp"
              type="tel"
              inputMode="tel"
              value={form.whatsapp}
              onChange={onChange}
              required
              placeholder="82129818323"
              className={`${inputClass} pl-16 pr-10`}
            />
            {waValid && (
              <CircleCheck size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-pelorous" />
            )}
          </span>
          <span className="mt-1.5 block font-inter text-[9px] text-mako">
            Update foto penimbangan kolam dan kontak kurir akan dikirimkan otomatis ke nomor ini.
          </span>
        </Field>

        <Field label="Instruksi Khusus Siang Ikan & Kemasan" hint="Opsional">
          <input
            name="catatan"
            value={form.catatan}
            onChange={onChange}
            placeholder="Contoh: Tolong disiangi bersih (buang sisik & insang), pisahkan kantong per 1 KG."
            className={inputClass}
          />
        </Field>
      </div>
    </KartuLangkah>
  )
}