import { ArrowUpRight, ArrowUp } from 'lucide-react'
import { T, useLang } from '../i18n'
import './Footer.css'

const Footer = () => {
  const lang = useLang()
  const t = T[lang].footer

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <p className="footer__name">IZZATILLA ABDULLAYEV</p>
          <p className="footer__tag">{t.tag}</p>
        </div>

        <nav className="footer__links" aria-label="Footer">
          <a href="https://github.com/Levi2433" target="_blank" rel="noreferrer">
            GitHub <ArrowUpRight size={13} />
          </a>
          <a href="https://t.me/@Abdul1ayevIzzatilla" target="_blank" rel="noreferrer">
            Telegram <ArrowUpRight size={13} />
          </a>
          <a href="#home">
            {t.top} <ArrowUp size={13} />
          </a>
        </nav>

        <p className="footer__copy">{t.copy}</p>
      </div>
    </footer>
  )
}

export default Footer