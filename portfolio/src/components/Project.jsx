import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Image } from 'lucide-react'
import { T, useLang } from '../i18n'
import './Projects.css'

const PROJECTS = [
  {
    title: 'IT-LIFE',
    stack: 'React · Node.js · PostgreSQL',
    image: 'https://i.ibb.co/ZzVqtB3n/image.png',
    github: 'https://github.com/Levi2433/IT-Life.git',
    live: 'https://your-it-life.netlify.app',
  },
  {
    title: 'Attack on Titan',
    stack: 'React · CSS · JavaScript',
    image: 'https://i.ibb.co/93wL5D05/image.png',
    github: 'https://github.com/Levi2433/Attack-on-titan.git',
    live: 'https://attack-on-titan-orpin.vercel.app/',
  },
  {
    title: 'Open Space',
    stack: 'React · CSS · JavaScript',
    image: 'https://i.ibb.co/rK6gpkS7/image.png',
    github: 'https://github.com/Levi2433/Space.git',
    live: 'https://space123453.netlify.app/',
  },
   {
    title: 'StarBucks',
    stack: 'React · CSS · JavaScript',
    image: 'https://i.ibb.co/C5np8jCK/image.png',
    github: 'https://github.com/Levi2433/Star-Bucks.git',
    live: 'https://star-bucks-brown.vercel.app/',
   },
   {
    title: 'Ttal',
    stack: 'React · CSS · JavaScript',
    image: 'https://i.ibb.co/1fr2QF2J/image.png',
    github: 'https://github.com/Levi2433/Ttal-House.git',
    live: 'https://ttal-house.vercel.app/',
   },
   {
    title: 'New-Year',
    stack: 'React · CSS · JavaScript',
    image: 'https://i.ibb.co/21PR2hyK/image.png',
    github: 'https://github.com/Levi2433/New-Year.git',
    live: 'https://new-year-six-kappa.vercel.app/',
   },
   {
    title: 'Plants',
    stack: 'React · CSS · JavaScript',
    image: 'https://i.ibb.co/j9kgmTzk/image.png',
    github: 'https://github.com/Levi2433/Plants.git',
    live: 'https://plants-62kd.vercel.app/',
   }
   
]

const Projects = () => {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  const lang = useLang()
  const t = T[lang].projects

  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true)
          io.disconnect()
        }
      },
      { threshold: 0.12 }
    )
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  return (
    <section className={`projects ${visible ? 'is-visible' : ''}`} id="projects" ref={ref}>
      <div className="container">
        <p className="projects__label reveal d1">
          <span className="projects__label-no">04</span>
          <span>{t.label}</span>
        </p>
        <h2 className="projects__title reveal d2">{t.title}</h2>
        <p className="projects__lead reveal d3">{t.lead}</p>

        <div className="projects__grid">
          {PROJECTS.map((p, i) => (
            <article key={p.title} className={`project reveal d${i + 3}`}>
              <div className="project__preview">
                {p.image ? (
                  <img src={p.image} alt={p.title} />
                ) : (
                  <span className="project__empty">
                    <Image size={22} strokeWidth={1.6} />
                    <span>{t.shot}</span>
                  </span>
                )}
              </div>
              <h3 className="project__title">{p.title}</h3>
              <p className="project__text">{t.texts[i]}</p>
              <p className="project__stack">{p.stack}</p>
              <div className="project__links">
                <a href={p.github} target="_blank" rel="noreferrer" className="project__link project__link--accent">
                  GitHub <ArrowUpRight size={14} />
                </a>
                <a href={p.live} target="_blank" rel="noreferrer" className="project__link">
                  {t.live} <ArrowUpRight size={14} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects