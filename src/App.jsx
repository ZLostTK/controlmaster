import { useMemo, useState } from 'react'
import { PRINCIPLES, principleById } from './data/principles.js'
import { CASES, CASES_PER_RUN, instantiate } from './data/cases.js'

const SCENES = { START: 'start', PLAY: 'play', SUMMARY: 'summary' }

const shuffle = (arr) => {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function App() {
  const [scene, setScene] = useState(SCENES.START)
  const [team, setTeam] = useState('')
  const [deck, setDeck] = useState([])
  const [idx, setIdx] = useState(0)
  const [step, setStep] = useState(0) // 0 desviación · 1 principio · 2 acción
  const [picked, setPicked] = useState(null)
  const [results, setResults] = useState([]) // { caseId, ok: [bool,bool,bool] }
  const [attempt, setAttempt] = useState(0) // intento actual (foco de reintentos)

  const current = deck[idx] ?? null
  const score = useMemo(
    () => results.reduce((n, r) => n + r.ok.filter(Boolean).length, 0),
    [results],
  )
  const maxScore = deck.length * 3

  const start = () => {
    setAttempt((a) => a + 1)
    // 8 casos al azar del banco de 16, cada uno con cifras aleatorias
    setDeck(shuffle(CASES).slice(0, CASES_PER_RUN).map(instantiate))
    setIdx(0)
    setStep(0)
    setPicked(null)
    setResults([])
    setScene(SCENES.PLAY)
  }

  const options = useMemo(() => {
    if (!current) return []
    if (step === 0)
      return shuffle([
        { id: current.id, text: current.deviation, correct: true },
        ...current.wrongDeviations.map((text, i) => ({
          id: `${current.id}-wd${i}`,
          text,
          correct: false,
        })),
      ])
    if (step === 1)
      return shuffle([
        { id: current.principle, text: principleById(current.principle).name, correct: true },
        ...current.wrongPrinciples.map((id) => ({
          id,
          text: principleById(id).name,
          correct: false,
        })),
      ])
    return shuffle([
      { id: current.action, text: current.actionOk, correct: true },
      ...current.wrongActions.map((text, i) => ({
        id: `${current.id}-wa${i}`,
        text,
        correct: false,
      })),
    ])
  }, [current, step])

  const pick = (opt) => {
    if (picked) return
    setPicked(opt)
    setResults((rs) => {
      const others = rs.filter((r) => r.caseId !== current.id)
      const mine = rs.find((r) => r.caseId === current.id) ?? {
        caseId: current.id,
        ok: [],
      }
      const ok = [...mine.ok]
      ok[step] = opt.correct
      return [...others, { ...mine, ok }]
    })
  }

  const next = () => {
    if (step < 2) {
      setStep(step + 1)
      setPicked(null)
      return
    }
    if (idx + 1 < deck.length) {
      setIdx(idx + 1)
      setStep(0)
      setPicked(null)
      return
    }
    setScene(SCENES.SUMMARY)
  }

  const correctOption = options.find((o) => o.correct)

  const feedback = () => {
    if (!picked) return null
    const good = picked.correct
    let title, body
    if (step === 0) {
      title = good ? 'Desviación identificada' : 'Esa no es la desviación'
      body = good
        ? `Exacto. ${current.deviation}`
        : `La desviación real es otra: ${current.deviation}`
    } else if (step === 1) {
      const p = principleById(current.principle)
      title = good ? `Principio: ${p.name}` : `El principio aplicable era «${p.name}»`
      body = p.essential
    } else {
      title = good ? 'Acción correctiva adecuada' : 'Esa acción no corrige la causa'
      body = good
        ? current.actionOk
        : `La acción más adecuada era: ${current.actionOk} ${current.whyWrong}`
    }
    return { good, title, body }
  }

  const level = (score) => {
    const pct = maxScore ? score / maxScore : 0
    if (pct >= 0.9)
      return {
        name: 'Maestro del control',
        msg: 'Identificas desviaciones, eliges el principio correcto y aplicas la corrección adecuada. El control, para ti, es un medio y no un fin.',
      }
    if (pct >= 0.7)
      return {
        name: 'Administrador con criterio',
        msg: 'Dominas los principios del control. Repasa los casos donde fallaste: casi siempre se trata de distinguir el síntoma de la causa.',
      }
    if (pct >= 0.5)
      return {
        name: 'En práctica',
        msg: 'Vas por buen camino. Vuelve a leer los siete principios y juega otra vez: fíjate en qué etapa (desviación, principio o acción) fallas más.',
      }
    return {
      name: 'Aprendiz de controlador',
      msg: 'Te recomendamos repasar los principios antes de repetir el juego. Pista: el control existe en función de los objetivos y debe aplicarse antes del error.',
    }
  }

  if (scene === SCENES.START)
    return (
      <Shell team={team} attempt={attempt}>
        <div className="cover rise">
          <p className="eyebrow">Juego de casos · Fundamentos del control</p>
          <h1>
            Control<em>Master</em>
          </h1>
          <p className="cover-sub">
            Casos reales de empresa (bueno, realistas). En cada caso tendrás que{' '}
            <em>identificar la desviación</em>, elegir el <em>principio del control</em> que
            mejor aplica y seleccionar la <em>acción correctiva</em> más adecuada. Con base en
            Münch Galindo, <i>Administración</i>, capítulo 6.
          </p>
          <div className="cover-grid">
            <div className="cover-cell">
              <span className="k">Cómo se juega</span>
              <p>
                8 casos al azar de un banco de 16 · 3 decisiones por caso. Feedback inmediato
                con explicación corta en cada paso.
              </p>
            </div>
            <div className="cover-cell">
              <span className="k">Duración</span>
              <p>Entre 8 y 15 minutos. Ideal para 1 jugador o equipos turnándose.</p>
            </div>
            <div className="cover-cell">
              <span className="k">Se evalúa</span>
              <p>Desviación detectada · Principio aplicado · Corrección elegida.</p>
            </div>
          </div>
          <div className="name-row">
            <input
              className="name-input"
              placeholder="Nombre del equipo o jugador…"
              value={team}
              maxLength={40}
              onChange={(e) => setTeam(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && start()}
            />
            <button className="btn btn-primary" onClick={start}>
              Comenzar →
            </button>
          </div>
        </div>
      </Shell>
    )

  if (scene === SCENES.PLAY && current) {
    const fb = feedback()
    const stepNames = ['Desviación', 'Principio', 'Acción correctiva']
    return (
      <Shell team={team} attempt={attempt} progress={{ idx, total: deck.length }}>
        <div key={`${current.id}-${step}`} className="rise">
          <div className="case-head">
            <div>
              <p className="eyebrow">
                Caso {String(idx + 1).padStart(2, '0')} de {deck.length} · Paso{' '}
                {step + 1}/3 — {stepNames[step]}
              </p>
              <h2>{current.title}</h2>
            </div>
            <div className="case-meta">
              {current.company}
              <br />
              {current.sector}
            </div>
          </div>
          <div className="story">
            {current.story}
            <br />
            <span className="metric-tag">Dato en mesa: {current.metric}</span>
          </div>

          <p className="step-label">
            {step === 0 && '¿Cuál es la desviación?'}
            {step === 1 && '¿Qué principio del control aplica mejor?'}
            {step === 2 && '¿Qué acción correctiva eliges?'}
          </p>

          <div className="opts">
            {options.map((o) => (
              <button
                key={o.id}
                className={
                  'opt' +
                  (picked && o.id === picked.id ? ' picked' : '') +
                  (picked && o.correct ? ' good' : '') +
                  (picked && !o.correct && o.id === picked.id ? ' bad' : '')
                }
                disabled={!!picked}
                onClick={() => pick(o)}
              >
                <span className="tag">
                  {o.correct && picked ? '✓' : picked && o.id === picked.id ? '✕' : '·'}
                </span>
                <span>{o.text}</span>
              </button>
            ))}
          </div>

          {fb && (
            <div className={'feedback ' + (fb.good ? 'good' : 'bad')}>
              <p className="fb-head">
                {fb.good ? '✓ ' : '✕ '}
                {fb.title}
              </p>
              <p className="fb-body">{fb.body}</p>
              <div className="fb-actions">
                <button className="btn btn-primary" onClick={next}>
                  {step < 2
                    ? `Siguiente: ${stepNames[step + 1]} →`
                    : idx + 1 < deck.length
                      ? 'Siguiente caso →'
                      : 'Ver resultados →'}
                </button>
              </div>
            </div>
          )}
        </div>
      </Shell>
    )
  }

  if (scene === SCENES.SUMMARY) {
    const lv = level(score)
    return (
      <Shell team={team}>
        <div className="rise">
          <p className="eyebrow">Resultado · {team || 'Equipo'}</p>
          <div className="score-hero">
            <span className="score-big">{score}</span>
            <span className="score-of">de {maxScore} decisiones correctas</span>
          </div>
          <span className="level-chip">Nivel de dominio: {lv.name}</span>
          <p className="level-msg">{lv.msg}</p>

          <p className="step-label" style={{ marginTop: 26 }}>
            Resumen de tus casos
          </p>
          <div className="recap">
            {results.map((r) => {
              const c = CASES.find((x) => x.id === r.caseId)
              const p = principleById(c.principle)
              const okAll = r.ok.every(Boolean)
              return (
                <div key={r.caseId} className={'recap-item ' + (okAll ? 'ok' : 'bad')}>
                  <span className="mark">{okAll ? '✓' : '✕'}</span>
                  <div>
                    <span className="co">{c.company}</span>
                    <h4>{c.title}</h4>
                    <p>
                      {r.ok.every(Boolean) ? (
                        <>
                          Dominado: <b>{p.name}</b> — {c.action}
                        </>
                      ) : (
                        <>
                          Principio clave: <b>{p.name}</b> — {p.essential}
                        </>
                      )}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="sheet">
            <p className="step-label">Los siete principios del control · chuleta final</p>
            <div className="sheet-grid">
              {PRINCIPLES.map((p) => (
                <div key={p.id} className="sheet-card">
                  <span className="wm">{p.n}</span>
                  <span className="pn">Principio {p.n}</span>
                  <h4>{p.name}</h4>
                  <p>{p.essential}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="fb-actions" style={{ marginTop: 24 }}>
            <Bulb attempt={attempt} />
            <button className="btn btn-primary" onClick={start}>
              Jugar otra vez ↺
            </button>
          </div>
        </div>
      </Shell>
    )
  }

  return null
}

function Shell({ team, progress, attempt, children }) {
  return (
    <div className="app">
      <header className="topline">
        <span>
          <b>ControlMaster</b> · Fundamentos del control
        </span>
        {progress ? (
          <span className="progress">
            {attempt > 1 && <Bulb attempt={attempt} inline />}
            <span>
              Caso {progress.idx + 1}/{progress.total}
            </span>
            <span className="progress-track">
              <span
                className="progress-fill"
                style={{ width: `${(progress.idx / progress.total) * 100}%` }}
              />
            </span>
          </span>
        ) : attempt > 1 ? (
          <Bulb attempt={attempt} inline />
        ) : (
          <span>{team ? `Equipo: ${team}` : 'Juego de casos · Cap. 6'}</span>
        )}
      </header>
      <main className="main">{children}</main>
      <footer className="foot">
        <span>Münch Galindo · Administración · Cap. 6</span>
        <span>Fundamentos de la administración</span>
      </footer>
    </div>
  )
}

// Foco de reintentos: verde en el primer intento y va virando a rojo
// conforme el equipo repite la partida (indicador de repetición/trampa).
const BULB_LEVELS = [
  { max: 1, color: '#4ade80', label: 'Primer intento' },
  { max: 2, color: '#a3e635', label: 'Reintento 1' },
  { max: 3, color: '#ffb545', label: 'Reintento 2' },
  { max: 4, color: '#fb923c', label: 'Reintento 3' },
  { max: Infinity, color: '#ff6b5e', label: 'Reintento 4+' },
]

function Bulb({ attempt, inline }) {
  const lv = BULB_LEVELS.find((l) => attempt <= l.max) ?? BULB_LEVELS[0]
  return (
    <span className={'bulb' + (inline ? ' bulb-inline' : '')}>
      <span
        className="bulb-dot"
        style={{ background: lv.color, boxShadow: `0 0 12px 2px ${lv.color}` }}
      />
      <span className="bulb-label">
        Intento {attempt} · {lv.label}
      </span>
    </span>
  )
}

export default App
