import { useEffect, useRef, useState } from 'react'
import Board from './Board.jsx'
import { icons } from './icons.js'
import { certificates, copy, groups, links, stack } from './content.js'

const projects = groups.flatMap((g) => g.projects.map((p) => ({ ...p, color: g.color })))
const pick = (value, lang) => (typeof value === 'string' ? value : value[lang])

function Icon({ name }) {
  return <svg className="icon" viewBox="0 0 24 24" aria-hidden="true"><path d={icons[name].path} /></svg>
}

function savedLanguage() {
  try { return localStorage.getItem('sintsun-language') === 'en' ? 'en' : 'zh' } catch { return 'zh' }
}

function Projects({ t, lang }) {
  const [view, setView] = useState({ now: projects[0].id, before: null })
  const list = useRef(null)
  const show = (id) => setView((v) => (v.now === id ? v : { now: id, before: v.now }))

  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && show(e.target.dataset.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    list.current.querySelectorAll('[data-id]').forEach((el) => seen.observe(el))
    return () => seen.disconnect()
  }, [])

  const now = projects.find((p) => p.id === view.now)
  const before = projects.find((p) => p.id === view.before)

  return (
    <section id="projects" className="projects wrap">
      <div className="viewer" aria-hidden="true">
        <div className={`viewer-hole ${now.color}`}>
          {before && <img src={`./images/projects/${before.image}`} alt="" />}
          <img className="dropping" key={now.id} src={`./images/projects/${now.image}`} alt="" />
        </div>
      </div>
      <div ref={list}>
        <h2>{t.projectsTitle}</h2>
        {groups.map((group) => (
          <div className="group" key={group.title.en}>
            <h3><span className={`dot ${group.color}`} />{group.title[lang]}</h3>
            {group.projects.map((p) => (
              <article key={p.id} data-id={p.id} className={view.now === p.id ? 'project is-showing' : 'project'} onPointerEnter={() => show(p.id)} onFocus={() => show(p.id)}>
                <img className={`project-disc ${group.color}`} src={`./images/projects/${p.image}`} alt="" loading="lazy" />
                <div>
                  <h4>{p.title[lang]}</h4>
                  <p>{p.text[lang]}</p>
                  <p className="tools">{pick(p.tools, lang)}</p>
                  <p className="project-links">
                    {p.links.map(([label, url]) => (
                      <a key={url} href={url} aria-label={`${p.title[lang]}: ${pick(label, lang)}`}>{pick(label, lang)}</a>
                    ))}
                  </p>
                </div>
              </article>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}

export default function App() {
  const [lang, setLang] = useState(savedLanguage)
  const t = copy[lang]

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-Hant' : 'en'
    try { localStorage.setItem('sintsun-language', lang) } catch { /* storage can be blocked */ }
  }, [lang])

  return (
    <>
      <a className="skip" href="#main">{t.skip}</a>
      <div className="hero" id="top">
        <header className="wrap site-header">
          <a className="name" href="#top">Steven Tang</a>
          <nav>{Object.entries(t.nav).map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav>
          <button type="button" className="text-button" lang={lang === 'zh' ? 'en' : 'zh-Hant'} onClick={() => setLang(lang === 'zh' ? 'en' : 'zh')}>{t.switchLabel}</button>
        </header>
        <div className="wrap hero-grid" id="main">
          <div className="hero-copy">
            <h1>{t.headline.map((part) => <span key={part}>{part}</span>)}</h1>
            <p>{t.intro}</p>
            <div className="actions">
              <a className="button" href="#projects">{t.seeProjects}</a>
              <a className="button quiet" href={links.email}>{t.emailMe}</a>
            </div>
          </div>
          <Board t={t.game} />
        </div>
      </div>

      <main>
        <Projects t={t} lang={lang} />

        <section id="stack" className="wrap">
          <h2>{t.stackTitle}</h2>
          <p className="lede">{t.stackIntro}</p>
          <div className="stack">
            {stack.map(([title, tools], c) => (
              <div className={c % 2 ? 'stack-column red' : 'stack-column yellow'} key={title.en}>
                <h3>{title[lang]}</h3>
                <ul>{tools.map((tool) => <li key={tool}><span className="chip"><Icon name={tool} /></span>{icons[tool].name}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        <section id="about" className="wrap about">
          <img className="portrait" src="./images/portrait.webp" width="800" height="800" alt={t.portraitAlt} loading="lazy" />
          <div>
            <h2>{t.aboutTitle}</h2>
            {t.about.map((p) => <p key={p}>{p}</p>)}
            <h3>{t.certTitle}</h3>
            <ul className="certificates">
              {certificates.map((c) => (
                <li key={c.title}>
                  <img src={`./images/${c.image}`} alt="" loading="lazy" />
                  <span>{c.title}<a href={c.link} aria-label={`${c.title}: ${t.certLink}`}>{t.certLink}</a></span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer id="contact" className="contact">
        <div className="wrap">
          <h2>{t.contactTitle}</h2>
          <p className="lede">{t.contactText}</p>
          <ul className="four">
            <li><a href={links.email}><span className="chip"><svg className="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18a1 1 0 0 1 1 1v.6l-10 6.700L2 6.600V6a1 1 0 0 1 1-1Zm-1 4v9a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1V9l-10 6.700Z" /></svg></span>{lang === 'zh' ? '電郵' : 'Email'}</a></li>
            <li><a href={links.linkedin}><span className="chip"><Icon name="linkedin" /></span>LinkedIn</a></li>
            <li><a href={links.github}><span className="chip"><Icon name="github" /></span>GitHub</a></li>
            <li><a href={links.instagram}><span className="chip"><Icon name="instagram" /></span>Instagram</a></li>
          </ul>
          <p className="fine">© {new Date().getFullYear()} Steven Tang</p>
        </div>
      </footer>
    </>
  )
}
