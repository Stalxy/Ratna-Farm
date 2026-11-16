import { CircleCheck, MapPin } from 'lucide-react'
import KartuLangkah from './KartuLangkah'

const input =
  'w-full rounded-lg bg-zumthor/70 px-4 py-2.5 font-inter text-xs text-zodiac outline-none ring-1 ring-transparent placeholder:text-mako/60 focus:bg-white focus:ring-pelorous'

function Field({ label, hint, children }) {
  return (
    <label className="block">
      <span className="flex items-center justify-between gap-3">
        <span className="font-jakarta text-[10px] font-bold text-zodiac">{label}</span>
        {hint && <span className="font-inter text-[9px] text-mako">{hint}</span>}
      </span>
      <span className="mt-1.5 block">{children}</span>
    </label>
  )
}

export default function FormPenerima({ form, onChange }) {
  const waValid = form.whatsapp.replace(/\D/g, '').length >= 9

  return (
    <KartuLangkah no={1} judul="Informasi Penerima & Lokasi Pengantaran" info="Tamu / Tanpa Akun">
      <div className="space-y-4">
        <Field label="Nama Lengkap Pembeli / Bisnis *" hint="Perorangan / Rumah Makan / Catering">
          <input
            name="nama"
            value={form.nama}
            onChange={onChange}
            required
            placeholder="Contoh: Budi Santoso (RM Barokah Bahari)"
            className={input}
          />
        </Field>

        <Field label="Nomor WhatsApp Aktif *">
          <span className="relative block">
            <span className="absolute left-3 top-1/2 flex -translate-y-1/2 items-center gap-1.5 font-inter text-xs text-zodiac">
              {/* bendera Indonesia sederhana: merah di atas, putih di bawah */}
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
              className={`${input} pl-16 pr-10`}
            />
            {waValid && (
              <CircleCheck
                size={16}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-pelorous"
              />
            )}
          </span>
          <span className="mt-1.5 block font-inter text-[9px] text-mako">
            Update foto penimbangan kolam dan kontak kurir akan dikirimkan otomatis ke nomor ini.
          </span>
        </Field>

        <Field label="Alamat Pengiriman Lengkap *">
          <textarea
            name="alamat"
            value={form.alamat}
            onChange={onChange}
            required
            rows={3}
            placeholder="Contoh: Jl. Terusan Buah Batu No. 142, Ruko Sentra Kuliner Blok B2, RT 04 / RW 08"
            className={`${input} resize-none`}
          />
        </Field>

        <Field label="Kecamatan & Kode Pos *">
          <span className="relative block">
            <input
              name="kecamatan"
              value={form.kecamatan}
              onChange={onChange}
              required
              placeholder="Contoh: Bandung Kidul, Kota Bandung (40287)"
              className={`${input} pr-10`}
            />
            <MapPin size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-pelorous" />
          </span>
        </Field>

        <Field label="Instruksi Khusus Siang Ikan & Kemasan" hint="Opsional">
          <input
            name="catatan"
            value={form.catatan}
            onChange={onChange}
            placeholder="Contoh: Tolong disiangi bersih (buang sisik & insang), pisahkan kantong per 1 KG."
            className={input}
          />
        </Field>
      </div>
    </KartuLangkah>
  )
}