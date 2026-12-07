import { useEffect, useRef, useState } from 'react'
import { T, useLang } from '../i18n'
import './Studies.css'

const STACK = 'HTML · CSS · JavaScript · React · Vue.js · Scratch · PictoBlox'

const Studies = () => {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  const lang = useLang()
  const t = T[lang].studies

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

  return (
    <section className={`studies ${visible ? 'is-visible' : ''}`} id="experience" ref={ref}>
      <div className="container">
        <p className="studies__label reveal d1">
          <span className="studies__label-no">05</span>
          <span>{t.label}</span>
        </p>
        <h2 className="studies__title reveal d2">{t.title}</h2>

        <article className="study reveal d3">
          <div className="study__side">
            <span className="study__badge">{t.period}</span>
            <span className="study__type">{t.type}</span>
          </div>
          <div className="study__body">
            <h3 className="study__title">{t.role}</h3>
            <p className="study__text">{t.text}</p>
            <p className="study__stack">{STACK}</p>
          </div>
        </article>
      </div>
    </section>
  )
}

export default Studies