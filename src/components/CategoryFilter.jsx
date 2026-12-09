export default function CategoryFilter({ categories, activeCategory, onChange }) {
  return (
    <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2" role="group" aria-label="Filter by category">
      {categories.map((category) => (
        <button key={category} onClick={() => onChange(category)} className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-bold transition ${activeCategory === category ? 'bg-brand-red text-white shadow-md shadow-red-200' : 'border border-stone-200 bg-white text-stone-600 hover:border-brand-red hover:text-brand-red'}`}>
          {category}
        </button>
      ))}
    </div>
  )
}
