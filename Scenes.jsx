// Small animated pictures shown at the top of each card
const d = (i, gap = 1.1) => ({ animationDelay: `${-i * gap}s` })

export default function Scene({ type }) {
  switch (type) {
    case 'bear':
      return <>{[14, 34, 70, 86].map((l, i) => <i key={l} className="bub" style={{ left: l + '%', ...d(i) }} />)}<span className="bear">🧸</span></>
    case 'paint':
      return <>{[['#ef5b45', 8, 46], ['#3b82f6', 72, 46], ['#2fa564', 24, 30], ['#ff7eb6', 60, 30]].map(([c, l, s], i) => <i key={c} className="blob" style={{ background: c, left: l + '%', width: s, height: s, ...d(i, .8) }} />)}<span className="brush">🖌️</span></>
    case 'letters':
      return <>{['A', 'B', '1', 'C', '2'].map((t, i) => <i key={i} className="lt" style={{ left: 10 + i * 19 + '%', ...d(i) }}>{t}</i>)}</>
    case 'school':
      return <>{[['⭐', 10, 12], ['⭐', 80, 18], ['✨', 30, 40], ['✨', 66, 50]].map(([e, l, t], i) => <i key={i} className="star" style={{ left: l + '%', top: t, ...d(i, .5) }}>{e}</i>)}<span className="pen" style={{ left: '8%' }}>✏️</span><span className="bag">🎒</span></>
    case 'art':
      return <>{['🖍️', '✏️', '📐', '🎨'].map((e, i) => <i key={i} className="bob" style={{ left: 8 + i * 24 + '%', ...d(i, .4) }}>{e}</i>)}</>
    case 'music':
      return <>{['♪', '♫', '♪', '♬'].map((t, i) => <i key={i} className="lt" style={{ left: 8 + i * 25 + '%', ...d(i) }}>{t}</i>)}<span className="bag">🥁</span></>
    case 'play':
      return <><span className="ball">⚽</span><span className="bag" style={{ left: '78%' }}>🛝</span></>
    case 'party':
      return <>{['🎊', '✨', '🎉', '🎊', '✨'].map((e, i) => <i key={i} className="confe" style={{ left: 8 + i * 20 + '%', ...d(i, .6) }}>{e}</i>)}{[22, 70].map((l, i) => <i key={l} className="lt" style={{ left: l + '%', ...d(i, 1.8) }}>🎈</i>)}<span className="bag">🎂</span></>
    default:
      return null
  }
}
