export default function KartuLangkah({ no, badge, judul, info, children }) {
  const teksBadge = badge ?? (no ? `Langkah ${no}` : null)
  return (
    <section className="rounded-2xl bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 font-jakarta text-sm font-bold text-zodiac">
          {teksBadge && (
            <span className="rounded-full bg-zodiac px-2 py-0.5 text-[8px] font-bold uppercase text-white">
              {teksBadge}
            </span>
          )}
          {judul}
        </h2>
        {info && (
          <span className="font-jakarta text-[9px] font-bold uppercase text-pelorous">{info}</span>
        )}
      </div>
      <div className="mt-4">{children}</div>
    </section>
  )
}