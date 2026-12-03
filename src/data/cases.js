import { CASES_A } from './casesA.js'
import { CASES_B } from './casesB.js'

// Banco completo: 16 casos (2 por cada principio). En cada partida se juegan
// 8 al azar, con cifras dinámicas y opciones barajadas.
export const CASES = [...CASES_A, ...CASES_B]

export const CASES_PER_RUN = 8

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)]

// Sustituye los tokens {clave} de un caso por valores aleatorios de su tabla dyn.
export function instantiate(c) {
  const replace = (text) => {
    if (typeof text !== 'string') return text
    let out = text
    for (const [k, vals] of Object.entries(c.dyn ?? {})) {
      out = out.replace(new RegExp(`\\{${k}\\}`, 'g'), pick(vals))
    }
    return out
  }
  const walk = (v) => {
    if (typeof v === 'string') return replace(v)
    if (Array.isArray(v)) return v.map(walk)
    if (v && typeof v === 'object') {
      const o = {}
      for (const [k, val] of Object.entries(v)) o[k] = walk(val)
      return o
    }
    return v
  }
  return walk(c)
}
