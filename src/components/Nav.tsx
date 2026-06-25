import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Logo } from './Logo'
import { useScrolled } from '../hooks'

const links = [
  { label: 'Product', href: '#product' },
  { label: 'Customers', href: '#customers' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Resources', href: '#resources' },
]

export function Nav() {
  const scrolled = useScrolled()
  const [open, setOpen] = useState(false)

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? 'border-b border-slate-200/70 bg-white/85 backdrop-blur-lg'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="text-navy-900" aria-label="Northwind home">
          <Logo />
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-500 text-slate-600 transition hover:text-navy-900"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <a href="#demo" className="text-sm font-600 text-navy-900 transition hover:text-indigo-accent">
            Sign in
          </a>
          <a
            href="#demo"
            className="rounded-lg bg-indigo-accent px-4 py-2 text-sm font-600 text-white shadow-sm transition hover:bg-[#4a4aff] focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-accent focus-visible:ring-offset-2"
          >
            Book a demo
          </a>
        </div>

        <button
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-navy-900 md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-slate-200/70 bg-white px-5 pb-5 pt-2 md:hidden">
          <div className="flex flex-col">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-slate-100 py-3 text-sm font-500 text-slate-700"
              >
                {l.label}
              </a>
            ))}
          </div>
          <a
            href="#demo"
            onClick={() => setOpen(false)}
            className="mt-4 block rounded-lg bg-indigo-accent px-4 py-3 text-center text-sm font-600 text-white"
          >
            Book a demo
          </a>
        </div>
      )}
    </header>
  )
}
