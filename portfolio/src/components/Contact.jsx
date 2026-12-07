import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Send, Check } from 'lucide-react'
import { T, useLang } from '../i18n'
import './Contact.css'

const GITHUB = { label: 'github.com/Levi2433', href: 'https://github.com/Levi2433' }
const TELEGRAM = { label: '@Abdul1ayevIzzatilla', href: 'https://t.me/Abdul1ayevIzzatilla' }
const EMAIL = 'izzatillaabdullayev87@gmail.com'
const ENDPOINT = import.meta.env.VITE_CONTACT_URL || '/.netlify/functions/contact'

const MIN_MSG = 20

/* ---------- Tekshiruv qoidalari ---------- */
const validName = (v) => {
  const s = v.trim()
  if (!/^\p{L}[\p{L}\s'’.-]{1,59}$/u.test(s)) return false
  const letters = s.replace(/[^\p{L}]/gu, '')
  if (letters.length < 2) return false
  if (/^(.)\1+$/u.test(letters.toLowerCase())) return false
  return true
}

const validEmail = (v) =>
  /^[A-Za-z0-9._%+-]{3,64}@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/.test(v.trim())

const validMessage = (v) => {
  const s = v.trim()
  return s.length >= MIN_MSG && s.split(/\s+/).length >= 3
}

const check = (f) => ({
  name: !validName(f.name),
  email: !validEmail(f.email),
  message: !validMessage(f.message),
})

const Contact = () => {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [touched, setTouched] = useState({ name: false, email: false, message: false })
  const [status, setStatus] = useState('idle')
  const lang = useLang()
  const t = T[lang].contact

  const bad = check(form)
  const show = {
    name: touched.name && bad.name,
    email: touched.email && bad.email,
    message: touched.message && bad.message,
  }

  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true)
          io.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  const change = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    if (status !== 'sending') setStatus('idle')
  }

  const blur = (e) => setTouched({ ...touched, [e.target.name]: true })

  const submit = async (e) => {
    e.preventDefault()
    setTouched({ name: true, email: true, message: true })
    if (bad.name || bad.email || bad.message) return

    setStatus('sending')
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
        }),
      })
      if (!res.ok) throw new Error()
      setForm({ name: '', email: '', message: '' })
      setTouched({ name: false, email: false, message: false })
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className={`contact ${visible ? 'is-visible' : ''}`} id="contact" ref={ref}>
      <div className="container contact__grid">
        <div className="contact__content">
          <p className="contact__label reveal d1">
            <span className="contact__label-no">06</span>
            <span>{t.label}</span>
          </p>
          <span className="contact__badge reveal d2">{t.badge}</span>
          <h2 className="contact__title reveal d3">
            {t.title[0]}
            <br />
            {t.title[1]}
          </h2>
          <p className="contact__text reveal d4">{t.text}</p>
          <ul className="contact__links reveal d5">
            <li>
              <span>GITHUB</span>
              <a href={GITHUB.href} target="_blank" rel="noreferrer">
                {GITHUB.label} <ArrowUpRight size={14} />
              </a>
            </li>
            <li>
              <span>TELEGRAM</span>
              <a href={TELEGRAM.href} target="_blank" rel="noreferrer">
                {TELEGRAM.label} <ArrowUpRight size={14} />
              </a>
            </li>
            <li>
              <span>{t.email}</span>
              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`}
                target="_blank"
                rel="noreferrer"
              >
                {EMAIL} <ArrowUpRight size={14} />
              </a>
            </li>
          </ul>
        </div>

        <form className="contact__form reveal d3" onSubmit={submit} noValidate>
          <h3 className="contact__form-title">{t.formTitle}</h3>

          <label className={`field ${show.name ? 'has-error' : ''}`}>
            <span className="field__label">{t.name}</span>
            <input
              name="name"
              value={form.name}
              onChange={change}
              onBlur={blur}
              placeholder={t.namePh}
              maxLength={60}
              autoComplete="name"
              aria-invalid={show.name}
            />
            {show.name && <span className="field__error">{t.errName}</span>}
          </label>

          <label className={`field ${show.email ? 'has-error' : ''}`}>
            <span className="field__label">{t.emailLabel}</span>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={change}
              onBlur={blur}
              placeholder="alex@email.com"
              maxLength={120}
              autoComplete="email"
              aria-invalid={show.email}
            />
            {show.email && <span className="field__error">{t.errEmail}</span>}
          </label>

          <label className={`field ${show.message ? 'has-error' : ''}`}>
            <span className="field__label">
              {t.msg}
              <span className="field__count">
                {form.message.trim().length}/2000 · {t.minHint}
              </span>
            </span>
            <textarea
              name="message"
              value={form.message}
              onChange={change}
              onBlur={blur}
              placeholder={t.msgPh}
              rows={5}
              maxLength={2000}
              aria-invalid={show.message}
            />
            {show.message && <span className="field__error">{t.errMsg}</span>}
          </label>

          <button
            type="submit"
            className={`contact__send ${status === 'sent' ? 'is-sent' : ''}`}
            disabled={status === 'sending'}
          >
            {status === 'sent' ? <Check size={16} /> : <Send size={16} />}
            <span>{status === 'sending' ? t.sending : status === 'sent' ? t.sent : t.send}</span>
          </button>

          <p className={`contact__note ${status === 'error' ? 'is-error' : ''}`} role="status">
            {status === 'sent' && t.ok}
            {status === 'error' && t.err}
          </p>
        </form>
      </div>
    </section>
  )
}

export default Contact