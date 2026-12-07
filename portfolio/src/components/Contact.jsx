import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Send, Check } from 'lucide-react'
import { T, useLang } from '../i18n'
import './Contact.css'

const GITHUB = { label: 'github.com/Levi2433', href: 'https://github.com/Levi2433' }
const TELEGRAM = { label: '@Abdul1ayevIzzatilla', href: 'https://t.me/Abdul1ayevIzzatilla' }
const EMAIL = 'izzatillaabdullayev87@gmail.com'
const ENDPOINT = import.meta.env.VITE_CONTACT_URL || '/.netlify/functions/contact'

const Contact = () => {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle')
  const lang = useLang()
  const t = T[lang].contact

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

  const submit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error()
      setForm({ name: '', email: '', message: '' })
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

        <form className="contact__form reveal d3" onSubmit={submit}>
          <h3 className="contact__form-title">{t.formTitle}</h3>

          <label className="field">
            <span className="field__label">{t.name}</span>
            <input name="name" value={form.name} onChange={change} placeholder={t.namePh} required maxLength={80} />
          </label>

          <label className="field">
            <span className="field__label">{t.emailLabel}</span>
            <input name="email" type="email" value={form.email} onChange={change} placeholder="alex@email.com" required maxLength={120} />
          </label>

          <label className="field">
            <span className="field__label">{t.msg}</span>
            <textarea name="message" value={form.message} onChange={change} placeholder={t.msgPh} rows={4} required maxLength={2000} />
          </label>

          <button type="submit" className={`contact__send ${status === 'sent' ? 'is-sent' : ''}`} disabled={status === 'sending'}>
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