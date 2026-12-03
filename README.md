# ControlMaster

Juego de casos sobre **Fundamentos del control** (Münch Galindo, *Administración*, cap. 6),
basado en la presentación del Equipo 04.

## Cómo funciona

- Pantalla de inicio → el equipo pone su nombre.
- Aparecen 8 casos de empresa (inventados pero realistas), en orden aleatorio.
- En cada caso el jugador debe, en 3 pasos:
  1. **Identificar la desviación**
  2. **Elegir el principio del control** que mejor aplica
  3. **Seleccionar la acción correctiva** más adecuada
- Feedback inmediato (correcto/incorrecto + explicación corta) en cada paso.
- Al final: puntuación (0–24), nivel de dominio, resumen caso por caso y una
  "chuleta" con los siete principios.

Duración: 8–15 minutos · 1 jugador o equipos turnándose.

## Los siete principios que evalúa

Equilibrio · De los objetivos · De la oportunidad · De las desviaciones ·
Costeabilidad · De excepción · De la función controlada

## Desarrollo

```bash
npm install
npm run dev      # desarrollo
npm run build    # producción (dist/)
npm run preview  # servir dist/
node tools/verify.cjs   # verificación automática con Playwright (requiere preview en :4173)
```

Hecho con React + Vite. Tipografías Fraunces, Inter y JetBrains Mono — la misma
paleta y estilo de la presentación "Fundamentos del control".
