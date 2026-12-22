import { Fragment, useEffect, useState } from 'react'
import Defs from './Defs.jsx'
import Hero from './Hero.jsx'
import Scene from './Scenes.jsx'
import { words, growth, programmes, activities, day, safety, steps } from './data.js'

const COLOURS = ['#ffc53d', '#2fa564', '#3b82f6', '#ff7eb6', '#ef5b45']

// Confetti burst when a balloon is tapped
function pop(b) {
  const r = b.getBoundingClientRect()
  const cols = [b.style.color, ...COLOURS]
  if (!matchMedia('(prefers-reduced-motion:reduce)').matches) {
    for (let i = 0; i < 24; i++) {
      const el = document.createElement('div')
      el.className = 'conf'
      el.style.background = cols[i % cols.length]
      el.style.left = r.left + r.width / 2 + 'px'
      el.style.top = r.top + 30 + 'px'
      document.body.appendChild(el)
      const a = Math.random() * 6.28, s = 60 + Math.random() * 90
      el.animate(
        [{ transform: 'translate(0,0) rotate(0)', opacity: 1 }, { transform: `translate(${Math.cos(a) * s}px,${Math.sin(a) * s + 120}px) rotate(540deg)`, opacity: 0 }],
        { duration: 1100, easing: 'ease-out' }
      ).onfinish = () => el.remove()
    }
  }
  b.style.visibility = 'hidden'
  setTimeout(() => { b.style.visibility = 'visible' }, 2200)
}

const Deco = ({ items }) => items.map((e, i) => (
  <span key={i} className="deco" aria-hidden="true" style={{ left: 3 + i * 30 + '%', top: 20 + (i % 2) * 40, animationDelay: `${-i * 1.5}s` }}>{e}</span>
))

const Card = ({ c, chips }) => (
  <div className={`box rv prog ${c.k}`}>
    <span className="ic">{c.ic}</span>
    <div className="scene" aria-hidden="true"><Scene type={c.scene} /></div>
    <h3>{c.name}</h3>
    {c.age && <span className="tag">{c.age}</span>}
    <p>{c.text}</p>
    {chips && <div className="chips">{c.chips.map(x => <em key={x}>{x}</em>)}</div>}
  </div>
)

export default function App() {
  const [dark, setDark] = useState(() => matchMedia('(prefers-color-scheme:dark)').matches)
  const [pct, setPct] = useState(0)
  const [name, setName] = useState('')
  const [f, setF] = useState({ parent: '', age: '', prog: 'Playgroup', phone: '' })
  const [msg, setMsg] = useState('')

  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light' }, [dark])

  useEffect(() => {
    const on = () => {
      const h = document.documentElement
      setPct((h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100 || 0)
    }
    addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  }, [])

  useEffect(() => {
    const els = document.querySelectorAll('.rv')
    const io = new IntersectionObserver(es => es.forEach(x => {
      if (x.isIntersecting) { x.target.classList.add('on'); io.unobserve(x.target) }
    }), { threshold: 0.15 })
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const bs = [...document.querySelectorAll('.balloon')]
    const fn = e => pop(e.currentTarget)
    bs.forEach(b => b.addEventListener('click', fn))
    return () => bs.forEach(b => b.removeEventListener('click', fn))
  }, [])

  const set = k => e => setF({ ...f, [k]: e.target.value })
  const submit = e => {
    e.preventDefault()
    setMsg(`Hello, I am ${f.parent}. I would like to enquire about ${f.prog} for my child, aged ${f.age}. My phone number is ${f.phone}.`)
  }

  return (
    <>
      <Defs />
      <div className="pbar" style={{ '--p': pct + '%' }} />
      <nav>
        <b>🌱 Little Sprouts</b>
        <a href="#programs">Programmes</a><a href="#day">Our day</a><a href="#activities">Activities</a>
        <a href="#safety">Safety</a><a href="#admission">Admission</a>
        <button className="tog" onClick={() => setDark(!dark)} aria-label="Switch light and dark mode">{dark ? '☀️' : '🌙'}</button>
      </nav>

      <Hero />

      <div className="ribbon" aria-hidden="true">
        <div>{[0, 1, 2, 3].flatMap(n => words.map(w => <span key={n + w}>{w}</span>))}</div>
      </div>

      <section id="programs">
        <h2 className="rv">Our programmes</h2>
        <div className="grow rv" aria-hidden="true">
          {growth.map(([e, t], i) => <Fragment key={t}>{i > 0 && <hr />}<div><b>{e}</b>{t}</div></Fragment>)}
        </div>
        <div className="grid">{programmes.map(c => <Card key={c.name} c={c} chips />)}</div>
      </section>

      <div className="band" id="day">
        <Deco items={['☁️', '🌞', '⭐']} />
        <section>
          <h2 className="rv">A day with us</h2>
          <ul className="day">
            {day.map(([e, t, x]) => <li key={t} className="rv"><span>{e}</span><time>{t}</time> {x}</li>)}
          </ul>
        </section>
      </div>

      <div className="band pinkb" id="activities">
        <Deco items={['🎈', '🌈', '🦋']} />
        <section>
          <h2 className="rv">Activities and celebrations</h2>
          <div className="grid">{activities.map(c => <Card key={c.name} c={c} />)}</div>
        </section>
      </div>

      <div className="band sunb">
        <Deco items={['🧩', '🔤', '🧱']} />
        <section>
          <div className="toy rv">
            <h2>Build your name</h2>
            <p>Type your child’s name and watch it turn into blocks.</p>
            <input value={name} onChange={e => setName(e.target.value)} maxLength={12} placeholder="Type a name" aria-label="Child's name" />
            <div className="nm" aria-live="polite">
              {[...name.replace(/[^\p{L}\p{N}]/gu, '').toUpperCase()].map((c, i) => <i key={i + c}>{c}</i>)}
            </div>
          </div>
        </section>
      </div>

      <div className="band mint" id="safety">
        <Deco items={['🛡️', '💚', '🌿']} />
        <section>
          <h2 className="rv">Safe and caring</h2>
          <div className="safe">
            {safety.map(([e, t]) => <div key={t} className="rv"><span className="si">{e}</span>{t}</div>)}
          </div>
        </section>
      </div>

      <section id="admission">
        <h2 className="rv">Join our family</h2>
        <div className="steps">
          {steps.map((s, i) => <div key={s} className="rv"><b>{i + 1}</b>{s}</div>)}
        </div>
        <p style={{ textAlign: 'center', fontWeight: 700 }}>Documents: birth certificate, photos, vaccination record and parents’ ID.</p>
        <form onSubmit={submit}>
          <label>Parent’s name<input value={f.parent} onChange={set('parent')} required /></label>
          <label>Child’s age<input value={f.age} onChange={set('age')} required /></label>
          <label>Programme
            <select value={f.prog} onChange={set('prog')}>{programmes.map(p => <option key={p.name}>{p.name}</option>)}</select>
          </label>
          <label>Phone number<input type="tel" value={f.phone} onChange={set('phone')} required /></label>
          <button className="btn">Prepare my enquiry</button>
          {msg && <>
            <textarea rows="4" readOnly value={msg} aria-label="Your enquiry message" onFocus={e => e.target.select()} />
            <p className="ok" role="status">Your message is ready. Copy it and send it to the school by phone message or email. It has not been sent yet.</p>
          </>}
        </form>
      </section>

      <footer className="foot">
        <div className="fl" aria-hidden="true">{['🌱', '🎈', '🧸', '🎨', '🚌'].map((e, i) => <span key={e} style={{ animationDelay: `${-i * 0.4}s` }}>{e}</span>)}</div>
        <b>Little Sprouts Playschool</b><br />
        Address: your school address · Phone: your phone number<br />
        Monday to Friday, 9:00 am to 12:30 pm
      </footer>
    </>
  )
}
