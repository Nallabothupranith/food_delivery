import { useEffect, useState } from 'react'
import { Pencil, Plus, Trash2, X } from 'lucide-react'
import { useFoods } from '../context/FoodContext'
import { sampleOrders } from '../data/orders'

const blankFood = { name: '', description: '', price: '', category: 'Biryani', image: '', tag: '' }
const currency = (amount) => `₹${Number(amount).toFixed(0)}`

export default function Admin() {
  const { foods, setFoods } = useFoods()
  const [form, setForm] = useState(blankFood)
  const [editingId, setEditingId] = useState(null)
  const [error, setError] = useState('')
  const [orders, setOrders] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('foodie-orders') || 'null') || sampleOrders
    } catch {
      return sampleOrders
    }
  })

  useEffect(() => {
    localStorage.setItem('foodie-orders', JSON.stringify(orders))
  }, [orders])

  const resetForm = () => {
    setForm(blankFood)
    setEditingId(null)
    setError('')
  }

  const saveFood = (event) => {
    event.preventDefault()
    const price = Number(form.price)
    if (!form.name.trim() || !form.description.trim() || !form.image.trim() || !Number.isFinite(price) || price <= 0) {
      setError('Add a name, description, image URL, and a price greater than zero.')
      return
    }
    if (editingId !== null) {
      setFoods((current) => current.map((food) => food.id === editingId ? { ...form, id: editingId, price } : food))
    } else {
      setFoods((current) => [...current, { ...form, id: Date.now(), price }])
    }
    resetForm()
  }

  const editFood = (food) => {
    setEditingId(food.id)
    setForm({ name: food.name, description: food.description, price: food.price, category: food.category, image: food.image, tag: food.tag || '' })
    setError('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const deleteFood = (food) => {
    if (window.confirm(`Delete "${food.name}" from the menu?`)) {
      setFoods((current) => current.filter((item) => item.id !== food.id))
      if (editingId === food.id) resetForm()
    }
  }

  const updateOrder = (orderId, status) => {
    setOrders((current) => current.map((order) => order.id === orderId ? { ...order, status } : order))
  }
  const updateField = (field) => (event) => setForm({ ...form, [field]: event.target.value })

  return (
    <main className="page-shell min-h-[55vh] pt-12 md:pt-16">
      <p className="section-eyebrow">Foodie tools</p><h1 className="section-title mt-2">Admin dashboard</h1><p className="mt-3 text-sm text-stone-500">Manage the menu and review sample customer orders.</p>

      <section className="mt-8 rounded-[24px] border border-stone-100 bg-white p-5 shadow-card sm:p-7">
        <div className="mb-6 flex items-center justify-between gap-4"><div><h2 className="font-display text-xl font-extrabold text-brand-ink">{editingId !== null ? 'Edit menu item' : 'Add a menu item'}</h2><p className="mt-1 text-xs text-stone-500">Changes are saved in this browser.</p></div>{editingId !== null && <button onClick={resetForm} className="flex items-center gap-1 text-xs font-semibold text-stone-500 hover:text-brand-red"><X size={14} /> Cancel edit</button>}</div>
        <form onSubmit={saveFood} noValidate className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <label className="form-label">Food name<input value={form.name} onChange={updateField('name')} placeholder="e.g. Paneer tikka" className="form-input" /></label>
          <label className="form-label">Price (₹)<input type="number" min="1" step="1" value={form.price} onChange={updateField('price')} placeholder="199" className="form-input" /></label>
          <label className="form-label">Category<select value={form.category} onChange={updateField('category')} className="form-input">{['Biryani', 'Pizza', 'Burgers', 'South Indian', 'Desserts'].map((category) => <option key={category}>{category}</option>)}</select></label>
          <label className="form-label sm:col-span-2 lg:col-span-3">Short description<input value={form.description} onChange={updateField('description')} placeholder="A tasty little description..." className="form-input" /></label>
          <label className="form-label sm:col-span-2 lg:col-span-2">Image URL<input type="url" value={form.image} onChange={updateField('image')} placeholder="https://example.com/food.jpg" className="form-input" /></label>
          <label className="form-label">Badge (optional)<input value={form.tag} onChange={updateField('tag')} placeholder="Bestseller" className="form-input" /></label>
          {error && <p className="text-sm font-semibold text-brand-red sm:col-span-2 lg:col-span-3" role="alert">{error}</p>}
          <button className="flex w-fit items-center gap-2 rounded-full bg-brand-red px-5 py-3 text-sm font-bold text-white transition hover:bg-[#ca3b25] sm:col-span-2 lg:col-span-3">{editingId !== null ? <Pencil size={15} /> : <Plus size={16} />}{editingId !== null ? 'Save changes' : 'Add to menu'}</button>
        </form>
      </section>

      <section className="mt-10">
        <div className="mb-5 flex items-center justify-between"><div><h2 className="font-display text-xl font-extrabold text-brand-ink">Menu items</h2><p className="mt-1 text-xs text-stone-500">{foods.length} items available</p></div></div>
        <div className="overflow-hidden rounded-[22px] border border-stone-100 bg-white shadow-card">
          {foods.length ? foods.map((food) => (
            <div key={food.id} className="flex items-center gap-3 border-b border-stone-100 px-4 py-3 last:border-0 sm:gap-4 sm:px-5">
              <img src={food.image} alt="" className="h-12 w-12 shrink-0 rounded-xl object-cover sm:h-14 sm:w-14" />
              <div className="min-w-0 flex-1"><h3 className="truncate text-sm font-bold text-brand-ink">{food.name}</h3><p className="mt-1 truncate text-xs text-stone-500">{food.category} · {currency(food.price)}</p></div>
              <div className="flex shrink-0 gap-1.5"><button onClick={() => editFood(food)} className="grid h-9 w-9 place-items-center rounded-full bg-stone-50 text-stone-500 transition hover:bg-[#fff0e8] hover:text-brand-red" aria-label={`Edit ${food.name}`}><Pencil size={15} /></button><button onClick={() => deleteFood(food)} className="grid h-9 w-9 place-items-center rounded-full bg-stone-50 text-stone-500 transition hover:bg-red-50 hover:text-red-600" aria-label={`Delete ${food.name}`}><Trash2 size={15} /></button></div>
            </div>
          )) : <p className="p-8 text-center text-sm text-stone-500">The menu is empty. Add your first item above.</p>}
        </div>
      </section>

      <section className="mt-10">
        <div className="mb-5"><h2 className="font-display text-xl font-extrabold text-brand-ink">Customer orders</h2><p className="mt-1 text-xs text-stone-500">Sample order data — update a status to see it saved locally.</p></div>
        <div className="space-y-3">
          {orders.map((order) => (
            <article key={order.id} className="flex flex-col gap-3 rounded-[20px] border border-stone-100 bg-white p-4 shadow-card sm:flex-row sm:items-center sm:justify-between sm:px-5">
              <div><h3 className="text-sm font-bold text-brand-ink">{order.id} <span className="ml-1 font-semibold text-stone-500">· {currency(order.total)}</span></h3><p className="mt-1 text-xs text-stone-500">{order.items.join(' · ')}</p></div>
              <label className="flex items-center gap-2 text-xs font-semibold text-stone-500">Status<select value={order.status} onChange={(event) => updateOrder(order.id, event.target.value)} className="rounded-full border border-stone-200 bg-white px-3 py-2 text-xs font-bold text-brand-ink outline-none focus:border-brand-red">{['Placed', 'Preparing', 'Out for delivery', 'Delivered', 'Cancelled'].map((status) => <option key={status}>{status}</option>)}</select></label>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}
