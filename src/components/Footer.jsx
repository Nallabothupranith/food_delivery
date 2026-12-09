import { Link } from 'react-router-dom'
import { Instagram, Twitter } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="mt-24 bg-[#242321] text-white">
      <div className="page-shell grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr] md:py-14">
        <div>
          <Link to="/" className="font-display text-2xl font-extrabold">foodie<span className="text-brand-orange">.</span></Link>
          <p className="mt-3 max-w-xs text-sm leading-6 text-stone-400">Good food, good mood. Bringing your neighborhood favorites straight to your door.</p>
        </div>
        <div>
          <h3 className="text-sm font-bold">Explore</h3>
          <div className="mt-4 flex flex-col gap-3 text-sm text-stone-400">
            <Link to="/menu" className="transition hover:text-white">Our menu</Link>
            <Link to="/orders" className="transition hover:text-white">My orders</Link>
            <Link to="/admin" className="transition hover:text-white">Admin dashboard</Link>
          </div>
        </div>
        <div>
          <h3 className="text-sm font-bold">Stay in the loop</h3>
          <p className="mt-3 text-sm text-stone-400">Fresh picks and little surprises, now and then.</p>
          <div className="mt-5 flex gap-3">
            <a href="https://instagram.com" aria-label="Instagram" className="grid h-9 w-9 place-items-center rounded-full bg-white/10 transition hover:bg-brand-red"><Instagram size={16} /></a>
            <a href="https://twitter.com" aria-label="Twitter" className="grid h-9 w-9 place-items-center rounded-full bg-white/10 transition hover:bg-brand-red"><Twitter size={16} /></a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="page-shell flex flex-col gap-2 py-4 text-xs text-stone-500 sm:flex-row sm:justify-between">
          <span>© 2026 Foodie. Made with a little extra love.</span>
          <span>Fresh food, happier days.</span>
        </div>
      </div>
    </footer>
  )
}
