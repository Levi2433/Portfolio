import React, { useEffect, useRef, useState } from 'react'
import { GraduationCap, Briefcase, Layers } from 'lucide-react'
import { T, useLang } from '../i18n'
import './About.css'

const INFO = [
  { no: '01', Icon: GraduationCap, accent: false },
  { no: '02', Icon: Briefcase, accent: true },
  { no: '03', Icon: Layers, accent: false },
]

/* Sichqoncha ostidagi yorug'lik (kartalar uchun) */
const spotlight = (e) => {
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  el.style.setProperty('--mx', `${e.clientX - r.left}px`)
  el.style.setProperty('--my', `${e.clientY - r.top}px`)
}

const About = () => {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  const lang = useLang()
  const t = T[lang].about

  /* Ko'ringanda bir marta animatsiya boshlanadi */
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          io.disconnect()
        }
      },
      { threshold: 0.18 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section className={`about ${visible ? 'is-visible' : ''}`} id="about" ref={ref}>
      <div className="container about__grid">
        {/* ---------- Chap: matn ---------- */}
        <div className="about__content">
          <p className="about__label reveal d1">
            <span className="about__label-no">01</span>
            <span>{t.label}</span>
          </p>

          <h2 className="about__title reveal d2">{t.title}</h2>

          <p className="about__text reveal d3">{t.p1}</p>
          <p className="about__text about__text--accent reveal d4">{t.p2}</p>
          <p className="about__text reveal d5">{t.p3}</p>
        </div>

        {/* ---------- O'ng: kartalar ---------- */}
        <div className="about__cards">
          {INFO.map(({ no, Icon, accent }, i) => (
            <article
              key={no}
              className={`info-card reveal d${i + 2} ${accent ? 'info-card--accent' : ''}`}
              onMouseMove={spotlight}
            >
              <span className="info-card__icon">
                <Icon size={22} strokeWidth={2} />
              </span>
              <p className="info-card__label">
                {no} / {t.cards[i].label}
              </p>
              <h3 className="info-card__title">{t.cards[i].title}</h3>
              <p className="info-card__sub">{t.cards[i].sub}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About