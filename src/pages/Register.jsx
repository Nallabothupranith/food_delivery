import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, UtensilsCrossed } from 'lucide-react'

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' })
  const [error, setError] = useState('')

  const submit = (event) => {
    event.preventDefault()
    if (form.name.trim().length < 2) return setError('Please enter your full name.')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return setError('Please enter a valid email address.')
    if (form.password.length < 6) return setError('Your password must be at least 6 characters.')
    if (form.password !== form.confirmPassword) return setError('Your passwords do not match.')
    setError('')
    window.alert('Your account form is valid. Registration is a frontend demo.')
  }

  const change = (field) => (event) => setForm({ ...form, [field]: event.target.value })
  return (
    <main className="page-shell grid min-h-[65vh] place-items-center py-14">
      <section className="w-full max-w-[460px] rounded-[26px] border border-stone-100 bg-white p-7 shadow-card sm:p-9">
        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#fff0e8] text-brand-red"><UtensilsCrossed size={21} /></div>
        <p className="section-eyebrow mt-6">Join our table</p><h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-brand-ink">Create your account</h1><p className="mt-2 text-sm text-stone-500">A few details and you're ready to order.</p>
        <form className="mt-7 space-y-4" onSubmit={submit} noValidate>
          <label className="form-label">Full name<input required autoComplete="name" value={form.name} onChange={change('name')} placeholder="Your name" className="form-input" /></label>
          <label className="form-label">Email address<input required type="email" autoComplete="email" value={form.email} onChange={change('email')} placeholder="you@example.com" className="form-input" /></label>
          <label className="form-label">Password<input required type="password" autoComplete="new-password" value={form.password} onChange={change('password')} placeholder="At least 6 characters" className="form-input" /></label>
          <label className="form-label">Confirm password<input required type="password" autoComplete="new-password" value={form.confirmPassword} onChange={change('confirmPassword')} placeholder="Type your password again" className="form-input" /></label>
          {error && <p className="text-sm font-semibold text-brand-red" role="alert">{error}</p>}
          <button className="flex w-full items-center justify-center gap-2 rounded-full bg-brand-red py-3.5 text-sm font-bold text-white transition hover:bg-[#ca3b25]">Create account <ArrowRight size={16} /></button>
        </form>
        <p className="mt-6 text-center text-sm text-stone-500">Already have an account? <Link to="/login" className="font-bold text-brand-red hover:underline">Log in</Link></p>
      </section>
    </main>
  )
}
