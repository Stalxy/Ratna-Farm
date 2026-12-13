export const inputClass =
  'w-full rounded-lg bg-zumthor/70 px-4 py-2.5 font-inter text-xs text-zodiac outline-none ring-1 ring-transparent placeholder:text-mako/60 focus:bg-white focus:ring-pelorous'

export default function Field({ label, hint, children }) {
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