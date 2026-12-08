import { useState } from 'react'
import { useScrolled } from '../hooks/useScrolled'
import { Logo } from './Logo'

const links = [
  { href: '#beneficios', label: 'Cómo funciona' },
  { href: '#faq', label: 'Preguntas' },
  { href: '#postular', label: 'Postular' },
]

export function Header() {
  const scrolled = useScrolled()
  const [open, setOpen] = useState(false)

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-cream-soft/90 py-3 shadow-[0_1px_0_var(--border)] backdrop-blur-md'
          : 'py-[18px]'
      }`}
    >
      <div className="wrap">
        <nav className="flex items-center justify-between">
          <Logo className="text-plum max-[380px]:gap-2 max-[380px]:text-base" />

          <div className="hidden items-center gap-8 text-[14.5px] font-medium lg:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="relative py-1 opacity-85 transition-opacity after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-plum after:transition-[width] after:duration-200 hover:opacity-100 hover:after:w-full"
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4 max-[380px]:gap-2.5">
            <a href="#requisitos" className="btn btn-soft hidden lg:inline-flex">
              Ver requisitos
            </a>
            <a href="#postular" className="btn btn-primary max-[380px]:px-3.5 max-[380px]:py-2 max-[380px]:text-[13px]">
              Postula aquí
            </a>
            <button
              type="button"
              className="flex cursor-pointer flex-col gap-[5px] p-1.5 lg:hidden"
              aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="h-0.5 w-[22px] bg-plum" />
              <span className="h-0.5 w-[22px] bg-plum" />
              <span className="h-0.5 w-[22px] bg-plum" />
            </button>
          </div>
        </nav>
      </div>

      {open && (
        <div className="fixed inset-x-5 top-[70px] z-60 flex flex-col gap-4 rounded-2xl bg-white p-5 text-[15px] font-medium shadow-soft lg:hidden">
          {[...links, { href: '#requisitos', label: 'Ver requisitos' }].map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  )
}
