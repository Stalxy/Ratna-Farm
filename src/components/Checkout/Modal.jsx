// lebar = lebar maksimal kotak dalam piksel (mis. 360)
export default function Modal({ onTutup, lebar = 384, children }) {
  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-zodiac/40 p-4 backdrop-blur-sm"
      onClick={onTutup}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: lebar }}
        className="max-h-full w-full overflow-y-auto rounded-2xl bg-white shadow-2xl"
      >
        {children}
      </div>
    </div>
  )
}