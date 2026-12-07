import React, { useEffect, useRef } from "react";
import { ArrowUpRight, Download, MapPin, Sparkles } from "lucide-react";
import { T, useLang } from "../i18n";
import "./Hero.css";

/*
  Rasmingiz bo'lsa:
  import me from '../assets/me.jpg'
  const PHOTO = me
*/
import me from "../assets/me.jpg";
const PHOTO = me;

const BackgroundFX = () => {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const root = document.documentElement;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const readColor = () =>
      getComputedStyle(root).getPropertyValue("--particle").trim() ||
      "139,124,255";

    let rgb = readColor();
    let w = 0;
    let h = 0;
    let raf = 0;
    let dots = [];
    const mouse = { x: -9999, y: -9999 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.max(28, Math.min(85, Math.floor((w * h) / 17000)));
      dots = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.6 + 0.6,
      }));
    };

    const LINK = 130;
    const MOUSE_LINK = 170;

    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];

        if (!reduce) {
          d.x += d.vx;
          d.y += d.vy;
          if (d.x < 0 || d.x > w) d.vx *= -1;
          if (d.y < 0 || d.y > h) d.vy *= -1;

          const mx = d.x - mouse.x;
          const my = d.y - mouse.y;
          const md = Math.hypot(mx, my);
          if (md < 120 && md > 0) {
            d.x += (mx / md) * 0.9;
            d.y += (my / md) * 0.9;
          }
        }

        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb},0.75)`;
        ctx.fill();

        for (let j = i + 1; j < dots.length; j++) {
          const o = dots[j];
          const dist = Math.hypot(d.x - o.x, d.y - o.y);
          if (dist < LINK) {
            ctx.strokeStyle = `rgba(${rgb},${(1 - dist / LINK) * 0.28})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(d.x, d.y);
            ctx.lineTo(o.x, o.y);
            ctx.stroke();
          }
        }

        const dm = Math.hypot(d.x - mouse.x, d.y - mouse.y);
        if (dm < MOUSE_LINK) {
          ctx.strokeStyle = `rgba(${rgb},${(1 - dm / MOUSE_LINK) * 0.5})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(d.x, d.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }

      if (!reduce) raf = requestAnimationFrame(draw);
    };

    const onMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      wrap.style.setProperty("--mx", `${e.clientX}px`);
      wrap.style.setProperty("--my", `${e.clientY}px`);
    };

    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    // tema o'zgarganda nuqtalar rangi ham o'zgaradi
    const mo = new MutationObserver(() => {
      rgb = readColor();
      if (reduce) draw();
    });
    mo.observe(root, { attributes: true, attributeFilter: ["data-theme"] });

    resize();
    draw();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      mo.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div className="bg-fx" ref={wrapRef} aria-hidden="true">
      <span className="bg-fx__blob bg-fx__blob--1" />
      <span className="bg-fx__blob bg-fx__blob--2" />
      <span className="bg-fx__blob bg-fx__blob--3" />
      <span className="bg-fx__grid" />
      <canvas className="bg-fx__canvas" ref={canvasRef} />
      <span className="bg-fx__spot" />
    </div>
  );
};

/* =========================================================
   HERO
   ========================================================= */
const Hero = () => {
  const cardRef = useRef(null);
  const lang = useLang();
  const t = T[lang].hero;

  const handleMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--ry", `${px * 12}deg`);
    el.style.setProperty("--rx", `${-py * 12}deg`);
  };

  const handleLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--rx", "0deg");
  };

  return (
    <>
      <BackgroundFX />

      <section className="hero" id="home">
        <div className="container hero__inner">
          <div className="hero__content">
            <span className="hero__badge hero-in hero-in--1">
              <span className="hero__badge-dot" />
              {t.badge}
            </span>

            <p className="hero__hi hero-in hero-in--2">{t.hi}</p>

            <h1 className="hero__title hero-in hero-in--3">
              <span className="hero__title-line">Izzatilla</span>
              <span className="hero__title-line">Abdullayev.</span>
            </h1>

            <h2 className="hero__role hero-in hero-in--4">{t.role}</h2>

            <p className="hero__text hero-in hero-in--5">{t.text}</p>

            <div className="hero__buttons hero-in hero-in--6">
              <a href="#projects" className="hero-btn hero-btn--primary">
                <span>{t.work}</span>
                <ArrowUpRight size={15} strokeWidth={2.4} />
              </a>
              <a
                href="/resume.pdf"
                download
                className="hero-btn hero-btn--ghost"
              >
                <span>{t.resume}</span>
                <Download size={15} strokeWidth={2.2} />
              </a>
            </div>

            <ul className="hero__meta hero-in hero-in--7">
              <li>
                <MapPin size={13} />
                {t.place}
              </li>
              <li>
                <Sparkles size={13} />
                {t.status}
              </li>
            </ul>
          </div>

          {/* ---------- O'ng tomon: PROFILE.exe ---------- */}
          <div className="hero__visual hero-in hero-in--4">
            <div className="hero__float">
              <div
                className="hero-card"
                ref={cardRef}
                onMouseMove={handleMove}
                onMouseLeave={handleLeave}
              >
                <div className="hero-card__bar">
                  <span className="hero-card__title">PROFILE.exe</span>
                  <span className="hero-card__dots">
                    <i />
                    <i />
                    <i />
                  </span>
                </div>

                <div className="hero-card__photo">
                  <div className="hero-card__ring">
                    <span className="hero-card__orbit" />
                    <div className="hero-card__avatar">
                      {PHOTO && <img src={PHOTO} alt="Izzatilla Abdullayev" />}
                    </div>
                  </div>
                  {!PHOTO && (
                    <>
                      <strong className="hero-card__ph-title">
                        YOUR PHOTO
                      </strong>
                      <span className="hero-card__ph-text">
                        Replace with your portrait
                      </span>
                    </>
                  )}
                </div>

                <pre className="hero-card__code">
                  <code>
                    <span className="tok-key">const developer = {"{"}</span>
                    {"\n  "}name: <span className="tok-str">"Izzatilla"</span>,
                    {"\n  "}focus: <span className="tok-val">"Full-Stack"</span>
                    ,{"\n  "}status:{" "}
                    <span className="tok-val">"building..."</span>
                    <span className="hero-card__cursor" />
                    {"\n"}
                    <span className="tok-key">{"};"}</span>
                  </code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
