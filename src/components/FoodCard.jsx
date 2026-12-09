import { Plus, Star } from 'lucide-react'
import { useCart } from '../context/CartContext'

export default function FoodCard({ food }) {
  const { addItem } = useCart()

  return (
    <article className="food-card group overflow-hidden rounded-[22px] border border-stone-100 bg-white shadow-card">
      <div className="relative overflow-hidden">
        <img src={food.image} alt={food.name} className="h-[205px] w-full object-cover transition duration-500 group-hover:scale-[1.04]" loading="lazy" />
        {food.tag && <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-bold text-brand-red shadow-sm">{food.tag}</span>}
        <span className="absolute bottom-3 right-3 rounded-full bg-white/95 px-2.5 py-1 text-xs font-bold text-stone-700"><Star size={12} className="mr-1 inline fill-brand-orange text-brand-orange" />4.8</span>
      </div>
      <div className="p-4">
        <div className="mb-2 flex items-center justify-between gap-2">
          <h3 className="font-display text-[16px] font-extrabold leading-tight text-brand-ink">{food.name}</h3>
          <span className="shrink-0 rounded-full bg-[#fff3eb] px-2.5 py-1 text-[10px] font-bold text-brand-red">{food.category}</span>
        </div>
        <p className="min-h-10 text-xs leading-5 text-stone-500">{food.description}</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="font-display text-lg font-extrabold text-brand-ink">₹{Number(food.price).toFixed(0)}</span>
          <button onClick={() => addItem(food)} className="flex items-center gap-1.5 rounded-full bg-brand-ink px-3.5 py-2 text-xs font-bold text-white transition hover:bg-brand-red" aria-label={`Add ${food.name} to cart`}>
            <Plus size={14} /> Add
          </button>
        </div>
      </div>
    </article>
  )
}
