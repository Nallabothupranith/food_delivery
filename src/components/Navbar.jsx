import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ArrowUpRight, Menu as MenuIcon, ShoppingBag, X } from 'lucide-react'
import { useCart } from '../context/CartContext'

const links = [
  { to: '/', label: 'Home' },
  { to: '/menu', label: 'Menu' },
  { to: '/orders', label: 'My orders' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { itemCount } = useCart()

  const closeMenu = () => setOpen(false)
  const linkClass = ({ isActive }) => `transition-colors hover:text-brand-red ${isActive ? 'text-brand-red' : 'text-stone-600'}`

  return (
    <header className="sticky top-0 z-50 border-b border-stone-100 bg-white/95 backdrop-blur">
      <div className="page-shell flex h-[76px] items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5" onClick={closeMenu} aria-label="Foodie home">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-brand-red text-xl text-white">✳</span>
          <span className="font-display text-[25px] font-extrabold tracking-tight text-brand-ink">foodie<span className="text-brand-red">.</span></span>
        </Link>

        <nav className="hidden items-center gap-9 text-sm font-semibold md:flex" aria-label="Main navigation">
          {links.map((link) => <NavLink key={link.to} to={link.to} className={linkClass}>{link.label}</NavLink>)}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link to="/login" className="rounded-full px-4 py-2.5 text-sm font-bold text-stone-700 transition hover:bg-stone-50">Log in</Link>
          <Link to="/cart" className="relative grid h-11 w-11 place-items-center rounded-full bg-brand-ink text-white transition hover:bg-brand-red" aria-label={`Cart, ${itemCount} items`}>
            <ShoppingBag size={18} />
            {itemCount > 0 && <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-brand-orange px-1 text-[10px] font-bold text-brand-ink">{itemCount}</span>}
          </Link>
        </div>

        <button className="grid h-10 w-10 place-items-center rounded-full border border-stone-200 md:hidden" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'}>
          {open ? <X size={20} /> : <MenuIcon size={20} />}
        </button>
      </div>
      {open && (
        <nav className="page-shell flex flex-col gap-1 border-t border-stone-100 pb-4 pt-3 text-sm font-semibold md:hidden" aria-label="Mobile navigation">
          {links.map((link) => <NavLink key={link.to} to={link.to} className={linkClass} onClick={closeMenu}>{link.label}</NavLink>)}
          <Link to="/cart" onClick={closeMenu} className="flex items-center gap-2 py-2 text-stone-600"><ShoppingBag size={16} /> Cart {itemCount > 0 && `(${itemCount})`}</Link>
          <Link to="/login" onClick={closeMenu} className="flex items-center gap-2 py-2 text-stone-600">Log in <ArrowUpRight size={15} /></Link>
        </nav>
      )}
    </header>
  )
}
