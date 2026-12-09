import { ArrowRight, Clock3, PackageCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { sampleOrders } from '../data/orders'

export default function MyOrders() {
  return (
    <main className="page-shell min-h-[55vh] pt-12 md:pt-16">
      <p className="section-eyebrow">Your foodie history</p><h1 className="section-title mt-2">My orders</h1><p className="mt-3 text-sm text-stone-500">All your delicious moments, in one place.</p>
      <div className="mt-8 space-y-4">
        {sampleOrders.map((order) => (
          <article key={order.id} className="flex flex-col gap-5 rounded-[22px] border border-stone-100 bg-white p-5 shadow-card sm:flex-row sm:items-center sm:p-6">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#fff0e8] text-brand-red"><PackageCheck size={21} /></span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2"><h2 className="font-display font-extrabold text-brand-ink">Order {order.id}</h2><span className="rounded-full bg-[#edf7ed] px-2.5 py-1 text-[10px] font-bold text-[#3d8046]">{order.status}</span></div>
              <p className="mt-2 text-sm text-stone-500">{order.items.join(' · ')}</p>
              <p className="mt-2 flex items-center gap-1.5 text-xs text-stone-400"><Clock3 size={13} /> {order.date}</p>
            </div>
            <div className="flex items-center justify-between sm:flex-col sm:items-end sm:gap-2"><span className="font-display text-lg font-extrabold text-brand-ink">₹{order.total}</span><Link to="/menu" className="flex items-center gap-1 text-xs font-bold text-brand-red">Order again <ArrowRight size={13} /></Link></div>
          </article>
        ))}
      </div>
      <div className="mt-8 rounded-2xl bg-[#fff7f1] p-5 text-sm text-stone-600"><strong className="text-brand-ink">Sample order history.</strong> This page displays demo data and is not connected to an account.</div>
    </main>
  )
}
