// Los siete principios del control según Münch Galindo, Administración, cap. 6.
export const PRINCIPLES = [
  {
    id: 'equilibrio',
    n: '01',
    name: 'Equilibrio',
    essential:
      'A cada grupo de delegación conferido debe darse el grado de control correspondiente. Al delegar autoridad hay que verificar que la responsabilidad se cumple.',
  },
  {
    id: 'objetivos',
    n: '02',
    name: 'De los objetivos',
    essential:
      'El control existe en función de los objetivos: ningún control es válido si no se fundamenta en ellos y si no evalúa su logro.',
  },
  {
    id: 'oportunidad',
    n: '03',
    name: 'De la oportunidad',
    essential:
      'Debe aplicarse antes de que se efectúe el error, de modo que sea posible tomar medidas correctivas con anticipación.',
  },
  {
    id: 'desviaciones',
    n: '04',
    name: 'De las desviaciones',
    essential:
      'Todas las variaciones deben analizarse detalladamente para conocer sus causas y establecer medidas preventivas y correctivas.',
  },
  {
    id: 'costeabilidad',
    n: '05',
    name: 'Costeabilidad',
    essential:
      'El sistema de control debe justificar su costo en tiempo y dinero frente a las ventajas reales que reporta.',
  },
  {
    id: 'excepcion',
    n: '06',
    name: 'De excepción',
    essential:
      'El control debe aplicarse preferentemente a las actividades excepcionales o representativas, para reducir costos y tiempo.',
  },
  {
    id: 'funcion-controlada',
    n: '07',
    name: 'De la función controlada',
    essential:
      'La persona o la función que realiza el control no debe estar involucrada con la actividad que controla.',
  },
]

export const principleById = (id) => PRINCIPLES.find((p) => p.id === id)
