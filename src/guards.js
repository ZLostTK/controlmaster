// Protecciones anti-trampa, activas SOLO en el build de producción
// (npm run build). En desarrollo (npm run dev) no hacen nada, para poder
// depurar con normalidad.

export function initGuards() {
  if (!import.meta.env.PROD) return

  // 1. Sin menú contextual (clic derecho)
  document.addEventListener('contextmenu', (e) => e.preventDefault())

  // 2. Atajos comunes de herramientas de desarrollador bloqueados:
  //    F12 · Ctrl+Shift+I/J/C · Ctrl+U (ver código fuente)
  document.addEventListener(
    'keydown',
    (e) => {
      const k = (e.key || '').toUpperCase()
      if (
        e.key === 'F12' ||
        (e.ctrlKey && e.shiftKey && ['I', 'J', 'C'].includes(k)) ||
        (e.ctrlKey && k === 'U')
      ) {
        e.preventDefault()
        e.stopPropagation()
      }
    },
    true,
  )

  // 3. Detector de panel abierto (diferencia de tamaño de ventana):
  //    se difumina toda la app mientras las devtools estén abiertas.
  const root = document.getElementById('root')
  let open = false
  const check = () => {
    const nowOpen =
      window.outerWidth - window.innerWidth > 170 ||
      window.outerHeight - window.innerHeight > 170
    if (nowOpen !== open) {
      open = nowOpen
      root.style.filter = open ? 'blur(18px)' : ''
      root.style.userSelect = open ? 'none' : ''
      root.style.pointerEvents = open ? 'none' : ''
    }
  }
  setInterval(check, 700)
  check()
}
