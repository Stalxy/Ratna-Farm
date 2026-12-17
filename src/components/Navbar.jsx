import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ShoppingCart, Menu, X } from 'lucide-react'
import logo from '../assets/logo.png'
import MenuAkun from './MenuAkun'
import { useAuth } from '../context/AuthContext'

// cocok: daftar awalan alamat yang membuat menu ini menyala.
// Menu Produk juga menyala di halaman keranjang, checkout, dan lacak pesanan.
const menuUtama = [
  { label: 'Beranda', to: '/' },
  { label: 'Tentang Bioflok', to: '/tentang-bioflok' },
  { label: 'Produk', to: '/produk', cocok: ['/produk', '/keranjang', '/checkout', '/lacak-pesanan'] },
  { label: 'Kemitraan', to: '/kemitraan' },
]
const menuRiwayat = { label: 'Riwayat Transaksi', to: '/riwayat' }

function linkClass(isActive, mobile) {
  const size = mobile ? 'block rounded-lg px-3 py-2' : 'rounded-full px-3 py-1'
  const color = isActive ? 'bg-zodiac text-white' : 'text-zodiac hover:bg-zumthor'
  return `${size} font-jakarta text-sm font-medium transition-colors ${color}`
}

function MenuLink({ menu, mobile, onClick }) {
  const { pathname } = useLocation()
  const awalan = menu.cocok ?? [menu.to]
  // Beranda hanya menyala di "/" persis, menu lain menyala kalau alamat diawali awalannya
  const isActive =
    menu.to === '/' ? pathname === '/' : awalan.some((a) => pathname.startsWith(a))

  return (
    <Link to={menu.to} onClick={onClick} className={linkClass(isActive, mobile)}>
      {menu.label}
    </Link>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pengguna } = useAuth()
  const menus = pengguna ? [...menuUtama, menuRiwayat] : menuUtama

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-8">
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="Logo Ratna Farm" className="h-10 w-10 object-contain" />
          <div className="leading-tight">
            <p className="font-jakarta text-base font-bold text-zodiac">Ratna Farm</p>
            <p className="font-jakarta text-[9px] font-bold uppercase tracking-wide text-pelorous">
              Budidaya Nila Bioflok Modern
            </p>
          </div>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {menus.map((menu) => (
            <li key={menu.label}>
              <MenuLink menu={menu} />
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            to="/keranjang"
            className="flex items-center gap-2 rounded-lg bg-zodiac px-3 py-2 font-jakarta text-sm font-semibold text-white"
          >
            <ShoppingCart size={16} />
            <span className="hidden sm:inline">Keranjang Ikan</span>
          </Link>

          <MenuAkun />

          <button
            aria-label="Buka menu"
            onClick={() => setOpen(!open)}
            className="flex h-9 w-9 items-center justify-center text-zodiac md:hidden"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {open && (
        <ul className="space-y-1 border-t border-zumthor px-4 py-3 md:hidden">
          {menus.map((menu) => (
            <li key={menu.label}>
              <MenuLink menu={menu} mobile onClick={() => setOpen(false)} />
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}