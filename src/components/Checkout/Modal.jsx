export default function Modal({ onTutup, lebar = 'max-w-sm', children }) {
  return (
    <div
      className="fixed inset-0 'z-[60]' flex items-center justify-center bg-zodiac/40 p-4 backdrop-blur-sm"
      onClick={onTutup}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`max-h-full w-full overflow-y-auto rounded-2xl bg-white shadow-2xl ${lebar}`}
      >
        {children}
      </div>
    </div>
  )
}