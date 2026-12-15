import { GAYA_BAYAR, labelStatus, kelasStatus } from '../../utils/statusPesanan'

export default function StatusGanda({ status, metodeTerima, statusBayar }) {
  const bayar = GAYA_BAYAR[statusBayar] ?? { label: statusBayar, kelas: 'bg-mako/15 text-mako' }

  return (
    <div className="mt-5 grid gap-3 sm:grid-cols-2">
      <div className="rounded-xl bg-zumthor/70 p-3">
        <p className="font-jakarta text-[8px] font-bold uppercase tracking-wide text-mako">
          Status Pesanan
        </p>
        <span
          className={`mt-1.5 inline-block rounded px-2.5 py-1 font-jakarta text-[11px] font-bold ${kelasStatus(status)}`}
        >
          {labelStatus(status, metodeTerima)}
        </span>
      </div>
      <div className="rounded-xl bg-zumthor/70 p-3">
        <p className="font-jakarta text-[8px] font-bold uppercase tracking-wide text-mako">
          Status Pembayaran
        </p>
        <span
          className={`mt-1.5 inline-block rounded px-2.5 py-1 font-jakarta text-[11px] font-bold ${bayar.kelas}`}
        >
          {bayar.label}
        </span>
      </div>
    </div>
  )
}