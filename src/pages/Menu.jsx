import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search } from 'lucide-react'
import FoodCard from '../components/FoodCard'
import CategoryFilter from '../components/CategoryFilter'
import { categories } from '../data/foods'
import { useFoods } from '../context/FoodContext'

export default function Menu() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [activeCategory, setActiveCategory] = useState(searchParams.get('category') || 'All')
  const [search, setSearch] = useState('')
  const { foods } = useFoods()

  useEffect(() => {
    setActiveCategory(searchParams.get('category') || 'All')
  }, [searchParams])

  const changeCategory = (category) => {
    setActiveCategory(category)
    if (category === 'All') setSearchParams({})
    else setSearchParams({ category })
  }
  const filteredFoods = foods.filter((food) => (
    (activeCategory === 'All' || food.category === activeCategory)
    && `${food.name} ${food.description} ${food.category}`.toLowerCase().includes(search.toLowerCase())
  ))

  return (
    <main className="page-shell min-h-[55vh] pt-12 md:pt-16">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div><p className="section-eyebrow">Something delicious awaits</p><h1 className="section-title mt-2">Explore our menu</h1><p className="mt-3 text-sm text-stone-500">Good food, made fresh and delivered with love.</p></div>
        <label className="flex w-full items-center gap-2.5 rounded-full border border-stone-200 bg-white px-4 py-3 md:max-w-[280px]">
          <Search size={17} className="text-stone-400" /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Find your favorite..." className="w-full bg-transparent text-sm outline-none placeholder:text-stone-400" aria-label="Search menu" />
        </label>
      </div>
      <div className="mt-8"><CategoryFilter categories={categories} activeCategory={activeCategory} onChange={changeCategory} /></div>
      <div className="mb-5 mt-7 flex items-center justify-between">
        <p className="text-sm font-semibold text-stone-500">{filteredFoods.length} delicious {filteredFoods.length === 1 ? 'option' : 'options'}</p>
        <span className="hidden text-xs text-stone-400 sm:inline">All prices in Indian Rupees (₹)</span>
      </div>
      {filteredFoods.length ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredFoods.map((food) => <FoodCard key={food.id} food={food} />)}
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-stone-300 py-20 text-center"><span className="text-4xl">🍽️</span><p className="mt-4 font-bold text-brand-ink">Nothing on the menu just yet</p><p className="mt-1 text-sm text-stone-500">Try another search or category.</p></div>
      )}
    </main>
  )
}
