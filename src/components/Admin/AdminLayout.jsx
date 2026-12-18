import { useEffect, useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, ClipboardList, Package, ChartColumn, BellRing, BookOpen,
  LogOut, Menu, X, ExternalLink,
} from 'lucide-react'
import logo from '../../assets/logo.png'
import { useAdminAuth } from '../../context/AdminAuthContext'
import { useAdmin } from '../../context/AdminContext'

const menu = [
  { to: '/admin', label: 'Dashboard', ikon: LayoutDashboard, tepat: true },
  { to: '/admin/pesanan', label: 'Pesanan', ikon: ClipboardList },
  { to: '/admin/produk', label: 'Produk & Stok', ikon: Package },
  { to: '/admin/laporan', label: 'Laporan Penjualan', ikon: ChartColumn },
  { to: '/admin/alert', label: 'Alert Calon Mitra', ikon: BellRing, lencana: 'alert' },
  { to: '/admin/faq', label: 'FAQ Chatbot', ikon: BookOpen },
]

function Sidebar({ onPilih }) {
  const { daftarAlert } = useAdmin()
  const baru = daftarAlert.filter((a) => a.status === 'TERKIRIM').length

  return (
    <nav className="flex flex-1 flex-col gap-1 px-3 py-4">
      {menu.map(({ to, label, ikon: Ikon, tepat, lencana }) => (
        <NavLink
          key={to}
          to={to}
          end={tepat}
          onClick={onPilih}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-xl px-3 py-2.5 font-jakarta text-sm font-semibold transition ${
              isActive ? 'bg-white text-zodiac shadow' : 'text-white/80 hover:bg-white/10 hover:text-white'
            }`
          }
        >
          <Ikon size={18} />
          <span className="flex-1">{label}</span>
          {lencana === 'alert' && baru > 0 && (
            <span className="rounded-full bg-thunderbird px-2 py-0.5 text-[10px] font-bold text-white">{baru}</span>
          )}
        </NavLink>
      ))}
    </nav>
  )
}

export default function AdminLayout() {
  const { admin, keluarAdmin } = useAdminAuth()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [buka, setBuka] = useState(false)

  useEffect(() => {
    setBuka(false)
    window.scrollTo(0, 0)
  }, [pathname])

  function keluar() {
    keluarAdmin()
    navigate('/admin/login', { replace: true })
  }

  const kepala = (
    <div className="flex items-center gap-2 px-5 py-5">
      <img src={logo} alt="Logo Ratna Farm" className="h-9 w-9 rounded-full bg-white object-contain p-0.5" />
      <div className="leading-tight">
        <p className="font-jakarta text-sm font-bold text-white">Ratna Farm</p>
        <p className="font-jakarta text-[9px] font-bold uppercase tracking-wide text-pelorous">Panel Admin</p>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-zumthor lg:flex">
      {/* Sidebar desktop */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col bg-zodiac lg:flex">
        {kepala}
        <Sidebar />
        <div className="border-t border-white/10 p-4">
          <a href="/" target="_blank" rel="noreferrer" className="flex items-center gap-2 font-inter text-xs text-white/70 hover:text-white">
            <ExternalLink size={14} /> Lihat website
          </a>
        </div>
      </aside>

      {/* Sidebar mobile */}
      {buka && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setBuka(false)} />
          <aside className="absolute left-0 top-0 flex h-full w-64 flex-col bg-zodiac">
            {kepala}
            <Sidebar onPilih={() => setBuka(false)} />
          </aside>
        </div>
      )}

      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-40 flex h-16 items-center justify-between bg-white px-4 shadow-sm md:px-8">
          <button aria-label="Buka menu" onClick={() => setBuka(!buka)} className="text-zodiac lg:hidden">
            {buka ? <X size={22} /> : <Menu size={22} />}
          </button>
          <p className="hidden font-jakarta text-sm font-semibold text-mako lg:block">Panel Admin Ratna Farm</p>
          <div className="flex items-center gap-3">
            <div className="text-right leading-tight">
              <p className="font-jakarta text-sm font-bold text-zodiac">{admin?.nama}</p>
              <p className="font-inter text-[10px] text-mako">{admin?.peran}</p>
            </div>
            <button
              onClick={keluar}
              className="flex items-center gap-1.5 rounded-lg bg-zodiac px-3 py-2 font-jakarta text-xs font-bold text-white hover:brightness-125 active:scale-95"
            >
              <LogOut size={14} className="text-thunderbird" /> Keluar
            </button>
          </div>
        </header>

        <main className="mx-auto max-w-6xl px-4 py-6 md:px-8 md:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
