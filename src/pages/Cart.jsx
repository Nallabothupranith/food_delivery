import { ArrowLeft, ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const currency = (amount) => `₹${Number(amount).toFixed(0)}`

export default function Cart() {
  const { items, subtotal, updateQuantity, removeItem, clearCart } = useCart()
  const deliveryFee = subtotal > 0 ? 30 : 0
  const total = subtotal + deliveryFee

  const checkout = () => {
    window.alert('Thanks for your order! Checkout is a frontend demo.')
    clearCart()
  }

  if (!items.length) {
    return (
      <main className="page-shell grid min-h-[58vh] place-items-center py-16">
        <div className="text-center">
          <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-[#fff1e9] text-brand-red"><ShoppingBag size={32} /></span>
          <h1 className="mt-6 font-display text-2xl font-extrabold text-brand-ink">Your cart is looking hungry</h1>
          <p className="mt-2 text-sm text-stone-500">Add something delicious and it’ll show up here.</p>
          <Link to="/menu" className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-red px-6 py-3 text-sm font-bold text-white transition hover:bg-[#ca3b25]">Browse the menu <ArrowRight size={16} /></Link>
        </div>
      </main>
    )
  }

  return (
    <main className="page-shell min-h-[58vh] pt-12 md:pt-16">
      <Link to="/menu" className="inline-flex items-center gap-2 text-sm font-semibold text-stone-500 transition hover:text-brand-red"><ArrowLeft size={15} /> Continue shopping</Link>
      <div className="mb-8 mt-4"><p className="section-eyebrow">Looking good</p><h1 className="section-title mt-2">Your cart <span className="text-stone-400">({items.length})</span></h1></div>
      <div className="grid items-start gap-8 lg:grid-cols-[1fr_360px]">
        <div className="divide-y divide-stone-100 rounded-[24px] border border-stone-100 bg-white px-5 shadow-card sm:px-7">
          {items.map((item) => (
            <article key={item.id} className="flex gap-4 py-5 sm:gap-5">
              <img src={item.image} alt={item.name} className="h-24 w-24 shrink-0 rounded-2xl object-cover sm:h-28 sm:w-28" />
              <div className="flex min-w-0 flex-1 flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div className="min-w-0"><span className="text-[10px] font-bold uppercase tracking-wider text-brand-red">{item.category}</span><h2 className="mt-1 truncate font-display font-extrabold text-brand-ink">{item.name}</h2><p className="mt-1 text-sm font-semibold text-stone-500">{currency(item.price)} each</p></div>
                <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                  <div className="flex items-center gap-3 rounded-full border border-stone-200 px-2 py-1.5">
                    <button onClick={() => updateQuantity(item.id, -1)} className="grid h-6 w-6 place-items-center rounded-full text-stone-600 hover:bg-stone-100" aria-label={`Decrease ${item.name} quantity`}><Minus size={13} /></button>
                    <span className="w-4 text-center text-sm font-bold">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, 1)} className="grid h-6 w-6 place-items-center rounded-full text-stone-600 hover:bg-stone-100" aria-label={`Increase ${item.name} quantity`}><Plus size={13} /></button>
                  </div>
                  <div className="flex items-center gap-3"><strong className="text-sm text-brand-ink">{currency(item.price * item.quantity)}</strong><button onClick={() => removeItem(item.id)} className="text-stone-400 transition hover:text-brand-red" aria-label={`Remove ${item.name}`}><Trash2 size={16} /></button></div>
                </div>
              </div>
            </article>
          ))}
        </div>
        <aside className="rounded-[24px] bg-[#fff7f1] p-6">
          <h2 className="font-display text-lg font-extrabold text-brand-ink">Order summary</h2>
          <div className="mt-6 space-y-4 text-sm">
            <div className="flex justify-between text-stone-600"><span>Subtotal</span><span className="font-semibold text-brand-ink">{currency(subtotal)}</span></div>
            <div className="flex justify-between text-stone-600"><span>Delivery fee</span><span className="font-semibold text-brand-ink">{currency(deliveryFee)}</span></div>
            <div className="border-t border-[#eadbd0] pt-4"><div className="flex justify-between font-bold text-brand-ink"><span>Total</span><span className="font-display text-lg">{currency(total)}</span></div><p className="mt-1 text-xs text-stone-500">Inclusive of all taxes</p></div>
          </div>
          <button onClick={checkout} className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-brand-red py-3.5 text-sm font-bold text-white transition hover:bg-[#ca3b25]">Checkout <ArrowRight size={16} /></button>
          <p className="mt-3 text-center text-[11px] text-stone-500">Frontend demo — no payment is collected.</p>
        </aside>
      </div>
    </main>
  )
}
