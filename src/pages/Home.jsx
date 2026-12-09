import { ArrowRight, Clock3, MapPin, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import FoodCard from '../components/FoodCard'
import { useFoods } from '../context/FoodContext'

const categoryVisuals = [
  { name: 'Biryani', emoji: '🍛', color: 'bg-[#fff0e4]' },
  { name: 'Pizza', emoji: '🍕', color: 'bg-[#fff3d8]' },
  { name: 'Burgers', emoji: '🍔', color: 'bg-[#ffebe7]' },
  { name: 'South Indian', emoji: '🥞', color: 'bg-[#eef5df]' },
  { name: 'Desserts', emoji: '🍰', color: 'bg-[#f8e9f2]' },
]

export default function Home() {
  const { foods } = useFoods()
  return (
    <>
      <main>
        <section className="page-shell pt-8 md:pt-12">
          <div className="hero-panel relative grid min-h-[480px] overflow-hidden rounded-[30px] bg-[#fff2e8] lg:grid-cols-[1fr_0.95fr]">
            <div className="relative z-10 flex flex-col justify-center px-7 py-12 sm:px-12 lg:px-14">
              <span className="mb-5 flex w-fit items-center gap-2 rounded-full bg-white/80 px-3.5 py-2 text-xs font-bold text-brand-red"><Sparkles size={14} /> YOUR NEIGHBORHOOD FOOD SPOT</span>
              <h1 className="max-w-[570px] font-display text-[43px] font-extrabold leading-[1.08] tracking-[-2px] text-brand-ink sm:text-[58px]">Delicious Food <span className="text-brand-red">Delivered</span> To Your Door</h1>
              <p className="mt-5 max-w-[420px] text-sm leading-6 text-stone-600 sm:text-base">Cravings don't wait. Order your favorite comfort food and let the good stuff come to you.</p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link to="/menu" className="inline-flex items-center gap-2 rounded-full bg-brand-red px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-red-200 transition hover:-translate-y-0.5 hover:bg-[#ca3b25]">Explore menu <ArrowRight size={17} /></Link>
                <span className="flex items-center gap-2 px-2 text-xs font-semibold text-stone-600"><Clock3 size={16} className="text-brand-red" /> Delivered in 30 mins</span>
              </div>
              <div className="mt-10 flex items-center gap-5 border-t border-[#eadbd0] pt-5">
                <div className="flex -space-x-2">
                  {['photo-1534528741775-53994a69daeb', 'photo-1500648767791-00dcc994a43e', 'photo-1531123897727-8f129e1688ce'].map((image) => <img key={image} src={`https://images.unsplash.com/${image}?auto=format&fit=crop&w=80&q=80`} alt="" className="h-8 w-8 rounded-full border-2 border-[#fff2e8] object-cover" />)}
                </div>
                <p className="text-xs text-stone-600"><strong className="text-brand-ink">2,000+</strong> happy foodies nearby</p>
              </div>
            </div>
            <div className="hero-image relative min-h-[300px] lg:min-h-0">
              <img src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=90" alt="A colorful table full of delicious Indian dishes" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute bottom-7 left-6 flex items-center gap-3 rounded-2xl bg-white/95 p-3.5 shadow-lg sm:bottom-10 sm:left-[-18px]">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#fff2e8] text-2xl">🍲</div>
                <div><p className="text-xs font-bold text-brand-ink">Freshly made</p><p className="mt-0.5 text-[11px] text-stone-500">Just for you, every time</p></div>
              </div>
              <div className="absolute right-5 top-6 flex items-center gap-2 rounded-full bg-white/95 px-3 py-2 text-xs font-bold text-stone-700 shadow-md"><MapPin size={14} className="text-brand-red" /> Delivering near you</div>
            </div>
          </div>
        </section>

        <section className="page-shell mt-16 md:mt-20">
          <div className="mb-7 flex items-end justify-between">
            <div><p className="section-eyebrow">A little something for everyone</p><h2 className="section-title mt-2">What are you craving?</h2></div>
            <Link to="/menu" className="hidden items-center gap-1 text-sm font-bold text-brand-red sm:flex">All categories <ArrowRight size={15} /></Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5 md:gap-4">
            {categoryVisuals.map((category) => (
              <Link key={category.name} to={`/menu?category=${encodeURIComponent(category.name)}`} className={`category-tile ${category.color} flex min-h-[132px] flex-col items-center justify-center rounded-[22px] transition hover:-translate-y-1 hover:shadow-card`}>
                <span className="text-[38px]">{category.emoji}</span><span className="mt-2 text-sm font-bold text-brand-ink">{category.name}</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="page-shell mt-16 md:mt-20">
          <div className="mb-7 flex items-end justify-between">
            <div><p className="section-eyebrow">Handpicked for you</p><h2 className="section-title mt-2">Fan favorites</h2></div>
            <Link to="/menu" className="flex items-center gap-1 text-sm font-bold text-brand-red">View full menu <ArrowRight size={15} /></Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {foods.slice(0, 4).map((food) => <FoodCard key={food.id} food={food} />)}
          </div>
        </section>

        <section className="page-shell mt-16">
          <div className="grid gap-4 rounded-[26px] bg-[#242321] px-6 py-8 text-white sm:grid-cols-3 sm:px-9">
            {[['🍳', 'Made fresh', 'Cooked only after you order'], ['🚀', 'Quick delivery', 'At your door in about 30 mins'], ['💛', 'Made with care', 'The little things matter']].map(([icon, title, copy]) => <div key={title} className="flex items-center gap-4"><span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/10 text-2xl">{icon}</span><div><h3 className="text-sm font-bold">{title}</h3><p className="mt-1 text-xs text-stone-400">{copy}</p></div></div>)}
          </div>
        </section>
      </main>
    </>
  )
}
