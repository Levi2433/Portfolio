import React, { useEffect, useLayoutEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { Code, ArrowUpRight, Moon, Sun, Menu, X } from 'lucide-react'
import "../index.css"
import "./Navbar.css"
import { T } from '../i18n'

const NAV_ITEMS = [
  { id: 'home' },
  { id: 'about' },
  { id: 'skills' },
  { id: 'projects' },
  { id: 'experience' },
  { id: 'contact' },
]

const goTo = (e, id) => {
  const el = document.getElementById(id)
  if (!el) return
  e.preventDefault()
  if (id === 'home') window.scrollTo({ top: 0, behavior: 'smooth' })
  else el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  history.replaceState(null, '', `#${id}`)
}

const LANGS = ['UZ', 'EN', 'RU']

/* ---------- Til tugmasi ---------- */
const LangSwitch = ({ lang, onChange, className = '' }) => (
  <div
    className={`pill pill--lang ${className}`}
    role="group"
    aria-label="Language"
    data-index={LANGS.indexOf(lang)}
  >
    <span className="pill__thumb" />
    {LANGS.map((l) => (
      <button
        key={l}
        type="button"
        className={`pill__btn ${lang === l ? 'is-active' : ''}`}
        onClick={() => onChange(l)}
        aria-pressed={lang === l}
      >
        {l}
      </button>
    ))}
  </div>
)

/* ---------- Dark / Light tugmasi (quyosh va oy) ---------- */
const ThemeSwitch = ({ theme, onChange }) => (
  <div
    className="pill pill--theme"
    role="group"
    aria-label="Theme"
    data-index={theme === 'dark' ? 0 : 1}
  >
    <span className="pill__thumb" />

    <button
      type="button"
      className={`pill__btn ${theme === 'dark' ? 'is-active' : ''}`}
      onClick={(e) => onChange('dark', e.currentTarget)}
      aria-pressed={theme === 'dark'}
      aria-label="Dark mode"
    >
      <Moon className="ts-icon ts-icon--moon" size={14} strokeWidth={2.2} />
      <span className="pill__label">Dark</span>
    </button>

    <button
      type="button"
      className={`pill__btn ${theme === 'light' ? 'is-active' : ''}`}
      onClick={(e) => onChange('light', e.currentTarget)}
      aria-pressed={theme === 'light'}
      aria-label="Light mode"
    >
      <Sun className="ts-icon ts-icon--sun" size={14} strokeWidth={2.2} />
      <span className="pill__label">Light</span>
    </button>
  </div>
)

const Navbar = () => {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('theme') || 'dark'
    } catch {
      return 'dark'
    }
  })
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('lang') || 'EN'
    } catch {
      return 'EN'
    }
  })
  const [active, setActive] = useState('home')
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  const t = T[lang]

  /* theme -> <html data-theme="..."> */
  useLayoutEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem('theme', theme)
    } catch {
      /* ignore */
    }
  }, [theme])

  /* til -> <html lang="..."> + localStorage + boshqa bo'limlarga xabar */
  useEffect(() => {
    document.documentElement.lang = lang.toLowerCase()
    try {
      localStorage.setItem('lang', lang)
    } catch {
      /* ignore */
    }
    window.dispatchEvent(new Event('langchange'))
  }, [lang])

  /* Theme o'zgartirish: tugmadan doira bo'lib yoyilib ketadi */
  const changeTheme = (next, btn) => {
    if (next === theme) return
    const root = document.documentElement
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (!document.startViewTransition || reduce) {
      setTheme(next)
      return
    }

    const r = btn.getBoundingClientRect()
    root.style.setProperty('--tx', `${r.left + r.width / 2}px`)
    root.style.setProperty('--ty', `${r.top + r.height / 2}px`)
    root.classList.add('theme-anim')

    const vt = document.startViewTransition(() => {
      flushSync(() => setTheme(next))
    })
    vt.finished.finally(() => root.classList.remove('theme-anim'))
  }

  /* header scroll bo'lganda shisha effekti */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* scroll-spy: qaysi bo'limdaligini aniqlaydi (id lar mavjud bo'lsa) */
  useEffect(() => {
    const els = NAV_ITEMS.map((n) => document.getElementById(n.id)).filter(Boolean)
    if (!els.length) return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) setActive(en.target.id)
        })
      },
      { rootMargin: '-40% 0px -55% 0px' }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  /* mobil menyu ochiq bo'lsa Esc bilan yopish */
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <header className={`header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
        <div className="container">
          <div className="header__inner">
            {/* Logo */}
            <a href="#home" className="logo" onClick={(e) => { goTo(e, 'home'); setOpen(false) }}>
              <span className="logo__mark">
                <Code size={18} strokeWidth={2.4} />
              </span>
              <span className="logo__text">IZZATILLA.</span>
            </a>

            {/* Desktop navigatsiya */}
            <nav className="nav" aria-label="Main">
              {NAV_ITEMS.map((n) => (
                <a
                  key={n.id}
                  href={`#${n.id}`}
                  className={`nav__link ${active === n.id ? 'is-active' : ''}`}
                  onClick={(e) => { goTo(e, n.id); setActive(n.id) }}
                >
                  {t.nav[n.id]}
                </a>
              ))}
            </nav>

            {/* O'ng tomon */}
            <div className="header__actions">
              <a href="#contact" className="btn-cta" onClick={(e) => goTo(e, 'contact')}>
                <span>{t.cta}</span>
                <ArrowUpRight size={14} strokeWidth={2.4} />
              </a>

              <LangSwitch lang={lang} onChange={setLang} className="pill--desktop" />
              <ThemeSwitch theme={theme} onChange={changeTheme} />

              <button
                type="button"
                className="burger"
                aria-label={open ? 'Close menu' : 'Open menu'}
                aria-expanded={open}
                onClick={() => setOpen((v) => !v)}
              >
                <Menu className="burger__icon burger__icon--menu" size={20} />
                <X className="burger__icon burger__icon--close" size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Mobil menyu */}
        <div className="drawer" aria-hidden={!open}>
          <div className="container">
            <nav className="drawer__nav" aria-label="Mobile">
              {NAV_ITEMS.map((n) => (
                <a
                  key={n.id}
                  href={`#${n.id}`}
                  className={`drawer__link ${active === n.id ? 'is-active' : ''}`}
                  onClick={(e) => {
                    goTo(e, n.id)
                    setActive(n.id)
                    setOpen(false)
                  }}
                  tabIndex={open ? 0 : -1}
                >
                  {t.nav[n.id]}
                </a>
              ))}
            </nav>
            <div className="drawer__foot">
              <LangSwitch lang={lang} onChange={setLang} />
              <a
                href="#contact"
                className="btn-cta btn-cta--block"
                onClick={(e) => {
                  goTo(e, 'contact')
                  setOpen(false)
                }}
                tabIndex={open ? 0 : -1}
              >
                <span>{t.cta}</span>
                <ArrowUpRight size={14} strokeWidth={2.4} />
              </a>
            </div>
          </div>
        </div>
      </header>
    </>
  )
}

export default Navbar