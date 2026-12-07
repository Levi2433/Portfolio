import { useEffect, useState } from 'react'
import { Code } from 'lucide-react'
import { useLang } from '../i18n'
import './Loader.css'

const TEXT = {
  EN: 'Give me a second, please',
  UZ: 'Bir soniya kuting, iltimos',
  RU: 'Секундочку, пожалуйста',
}

/* Animatsiya kamida shuncha vaqt ko'rinadi (ms), sayt tez yuklansa ham miltillab ketmasligi uchun */
const MIN_TIME = 1400

const Loader = () => {
  const lang = useLang()
  const [done, setDone] = useState(false)
  const [gone, setGone] = useState(false)

  /* Sayt to'liq yuklanishini kutadi */
  useEffect(() => {
    const start = performance.now()
    let timer
    const finish = () => {
      const wait = Math.max(0, MIN_TIME - (performance.now() - start))
      timer = setTimeout(() => setDone(true), wait)
    }
    if (document.readyState === 'complete') finish()
    else window.addEventListener('load', finish, { once: true })
    return () => {
      clearTimeout(timer)
      window.removeEventListener('load', finish)
    }
  }, [])

  /* Yuklanayotganda scroll qilib bo'lmaydi */
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  useEffect(() => {
    if (!done) return
    document.body.style.overflow = ''
    const t = setTimeout(() => setGone(true), 600)
    return () => clearTimeout(t)
  }, [done])

  if (gone) return null

  return (
    <div className={`loader ${done ? 'is-done' : ''}`} role="status" aria-live="polite">
      <div className="loader__logo">
        <span className="loader__ring" />
        <span className="loader__ring loader__ring--2" />
        <span className="loader__mark">
          <Code size={34} strokeWidth={2.4} />
        </span>
      </div>

      <p className="loader__text">
        {TEXT[lang] || TEXT.EN}
        <span className="loader__dots">
          <i />
          <i />
          <i />
        </span>
      </p>

      <span className="loader__bar">
        <span />
      </span>
    </div>
  )
}

export default Loader