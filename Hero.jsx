export default function Hero() {
  return (
<div className="hero">
<svg className="rainbow" viewBox="0 0 400 200" aria-hidden="true" fill="none" strokeWidth="14"><path d="M20 200a180 180 0 0 1 360 0" stroke="#ef5b45"/><path d="M34 200a166 166 0 0 1 332 0" stroke="#ffc53d"/><path d="M48 200a152 152 0 0 1 304 0" stroke="#2fa564"/><path d="M62 200a138 138 0 0 1 276 0" stroke="#3b82f6"/><path d="M76 200a124 124 0 0 1 248 0" stroke="#a569ff"/></svg>
<svg className="sun" viewBox="0 0 100 100" aria-hidden="true"><g stroke="#ffb100" strokeWidth="6" strokeLinecap="round"><path d="M50 4v14M50 82v14M4 50h14M82 50h14M17 17l10 10M73 73l10 10M83 17L73 27M27 73L17 83"/></g><circle cx="50" cy="50" r="26" fill="#ffd23f" stroke="#27306b" strokeWidth="3"/><circle cx="42" cy="46" r="3" fill="#27306b"/><circle cx="58" cy="46" r="3" fill="#27306b"/><path d="M40 57q10 9 20 0" fill="none" stroke="#27306b" strokeWidth="3" strokeLinecap="round"/></svg>
<svg className="cloud c1" viewBox="0 0 100 50" aria-hidden="true"><use href="#cl"/></svg>
<svg className="cloud c2" viewBox="0 0 100 50" aria-hidden="true"><use href="#cl"/></svg>
<svg className="cloud c3" viewBox="0 0 100 50" aria-hidden="true"><use href="#cl"/></svg>
<div className="in">
<h1><span>Learn.</span> <span>Play.</span> <span>Grow.</span></h1>
<p>A warm, safe playschool for children aged 1.5 to 6 years, with stories, songs, art and lots of time to explore.</p>
<a className="btn" href="#admission">Enquire about admission</a>
</div>
<button className="balloon b1" style={{color:'#ef5b45'}} aria-label="Pop the red balloon"><svg viewBox="0 0 40 70"><use href="#bl"/></svg></button>
<button className="balloon b2" style={{color:'#3b82f6'}} aria-label="Pop the blue balloon"><svg viewBox="0 0 40 70"><use href="#bl"/></svg></button>
<button className="balloon b3" style={{color:'#ff7eb6'}} aria-label="Pop the pink balloon"><svg viewBox="0 0 40 70"><use href="#bl"/></svg></button>
<div className="tip">Pop a balloon! 🎈</div>
<div className="blocks" aria-hidden="true"><i>A</i><i>B</i><i>C</i></div>
<svg className="kid k-a" viewBox="0 0 60 100" aria-hidden="true"><use href="#kid"/></svg>
<svg className="kid k-b" viewBox="0 0 60 100" aria-hidden="true"><use href="#kid"/></svg>
<svg className="kid k-c" viewBox="0 0 60 100" aria-hidden="true"><use href="#kid"/></svg>
<svg className="bus" viewBox="0 0 170 80" aria-hidden="true"><rect x="4" y="10" width="150" height="48" rx="12" fill="#ffc53d" stroke="#27306b" strokeWidth="3"/><rect x="12" y="20" width="26" height="18" rx="4" fill="#d9f0ff"/><rect x="44" y="20" width="26" height="18" rx="4" fill="#d9f0ff"/><rect x="76" y="20" width="26" height="18" rx="4" fill="#d9f0ff"/><rect x="108" y="20" width="38" height="18" rx="4" fill="#d9f0ff"/><rect x="4" y="46" width="150" height="5" fill="#ef5b45"/><circle cx="40" cy="60" r="12" fill="#27306b"/><circle cx="120" cy="60" r="12" fill="#27306b"/><circle cx="40" cy="60" r="5" fill="#ccc"/><circle cx="120" cy="60" r="5" fill="#ccc"/></svg>
<svg className="hills" viewBox="0 0 1200 160" preserveAspectRatio="none" height="150" aria-hidden="true"><path fill="#7fd08a" d="M0 90Q200 10 420 80T800 70T1200 60V160H0z"/><path fill="#2fa564" d="M0 130Q300 70 600 120T1200 110V160H0z"/></svg>
</div>

  )
}
