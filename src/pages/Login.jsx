import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, UtensilsCrossed } from 'lucide-react'

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const submit = (event) => {
    event.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return setError('Please enter a valid email address.')
    if (form.password.length < 6) return setError('Your password must be at least 6 characters.')
    setError('')
    window.alert('Login is a frontend demo — authentication is not connected.')
  }

  return (
    <main className="page-shell grid min-h-[65vh] place-items-center py-14">
      <section className="w-full max-w-[440px] rounded-[26px] border border-stone-100 bg-white p-7 shadow-card sm:p-9">
        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#fff0e8] text-brand-red"><UtensilsCrossed size={21} /></div>
        <p className="section-eyebrow mt-6">Welcome back</p><h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-brand-ink">Good to see you</h1><p className="mt-2 text-sm text-stone-500">Log in to get back to the good stuff.</p>
        <form className="mt-7 space-y-4" onSubmit={submit} noValidate>
          <label className="form-label">Email address<input required type="email" autoComplete="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="you@example.com" className="form-input" /></label>
          <label className="form-label">Password<input required type="password" autoComplete="current-password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} placeholder="At least 6 characters" className="form-input" /></label>
          {error && <p className="text-sm font-semibold text-brand-red" role="alert">{error}</p>}
          <button className="flex w-full items-center justify-center gap-2 rounded-full bg-brand-red py-3.5 text-sm font-bold text-white transition hover:bg-[#ca3b25]">Log in <ArrowRight size={16} /></button>
        </form>
        <p className="mt-6 text-center text-sm text-stone-500">New to Foodie? <Link to="/register" className="font-bold text-brand-red hover:underline">Create an account</Link></p>
      </section>
    </main>
  )
}
