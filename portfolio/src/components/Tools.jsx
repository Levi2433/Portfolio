import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { T, useLang } from '../i18n'
import * as P from './icons'
import './Tools.css'

const TOOLS = [
  { name: 'HTML5', role: 'Markup', path: P.html, fx: 'wobble' },
  { name: 'CSS3', role: 'Styling', path: P.css, fx: 'pop' },
  { name: 'JavaScript', role: 'Language', path: P.js, fx: 'jump' },
  { name: 'Express.js', role: 'Backend', path: P.express, fx: 'slide' },
  { name: 'React', role: 'Frontend', path: P.react, fx: 'spin' },
  { name: 'Node.js', role: 'Runtime', path: P.node, fx: 'flip' },
  { name: 'NestJS', role: 'Backend framework', path: P.nest, fx: 'shake' },
  { name: 'PostgreSQL', role: 'Database', path: P.pg, fx: 'pulse' },
  { name: 'JWT', role: 'Authentication', path: P.jwt, fx: 'swing' },
  { name: 'Vite', role: 'Build tool', path: P.vite, fx: 'zap' },
  { name: 'Git', role: 'Version control', path: P.git, fx: 'tilt' },
]

const Tools = () => {
  const trackRef = useRef(null)
  const sectionRef = useRef(null)
  const [index, setIndex] = useState(0)
  const [count, setCount] = useState(TOOLS.length)
  const [visible, setVisible] = useState(false)
  const [playing, setPlaying] = useState(null)
  const lang = useLang()
  const tr = T[lang].tools

  const measure = useCallback(() => {
    const t = trackRef.current
    if (!t) return
    const first = t.children[0]
    const step = first.offsetWidth + parseFloat(getComputedStyle(t).columnGap || 0)
    const max = Math.round((t.scrollWidth - t.clientWidth) / step)
    setCount(Math.max(1, max + 1))
    setIndex(Math.min(Math.round(t.scrollLeft / step), max))
  }, [])

  useEffect(() => {
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [measure])

  useEffect(() => {
    const el = sectionRef.current
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true)
          io.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const goTo = (i) => {
    const t = trackRef.current
    const step = t.children[0].offsetWidth + parseFloat(getComputedStyle(t).columnGap || 0)
    t.scrollTo({ left: i * step, behavior: 'smooth' })
  }

  const move = (dir) => goTo(Math.max(0, Math.min(count - 1, index + dir)))

  const play = (i) => {
    setPlaying(null)
    requestAnimationFrame(() => setPlaying(i))
  }

  const onKey = (e) => {
    if (e.key === 'ArrowRight') move(1)
    if (e.key === 'ArrowLeft') move(-1)
  }

  return (
    <section className={`tools ${visible ? 'is-visible' : ''}`} id="skills" ref={sectionRef}>
      <div className="container">
        <p className="tools__label reveal d1">
          <span className="tools__label-no">02</span>
          <span>{tr.label}</span>
        </p>
        <h2 className="tools__title reveal d2">{tr.title}</h2>
        <p className="tools__lead reveal d3">{tr.lead}</p>
        <p className="tools__hint reveal d3">{tr.hint}</p>

        <div className="tools__carousel reveal d4" onKeyDown={onKey}>
          <div className="tools__track" ref={trackRef} onScroll={measure} tabIndex={0} aria-label="Tech stack">
            {TOOLS.map((tool, i) => (
              <button
                key={tool.name}
                type="button"
                className={`tool tool--${tool.fx} ${playing === i ? 'is-playing' : ''}`}
                onClick={() => play(i)}
                onMouseEnter={() => play(i)}
                onAnimationEnd={() => setPlaying(null)}
              >
                <span className="tool__icon">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d={tool.path} />
                  </svg>
                </span>
                <span className="tool__text">
                  <span className="tool__name">{tool.name}</span>
                  <span className="tool__role">{tr.roles[tool.role]}</span>
                </span>
              </button>
            ))}
          </div>

          <div className="tools__nav">
            <button type="button" className="tools__arrow" onClick={() => move(-1)} disabled={index === 0} aria-label="Previous">
              <ChevronLeft size={16} />
            </button>
            <div className="tools__dots">
              {Array.from({ length: count }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  className={`tools__dot ${i === index ? 'is-active' : ''}`}
                  onClick={() => goTo(i)}
                  aria-label={`Go to ${i + 1}`}
                />
              ))}
            </div>
            <button type="button" className="tools__arrow" onClick={() => move(1)} disabled={index === count - 1} aria-label="Next">
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Tools