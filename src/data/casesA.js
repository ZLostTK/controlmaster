// Casos 1–8. Los tokens {asi} se sustituyen por valores aleatorios en cada
// partida (ver instantiate en cases.js), para que no todos jueguen lo mismo.

export const CASES_A = [
  {
    id: 1,
    company: 'Distribuidora Maritza S.A. de C.V.',
    sector: 'Comercial · {emp} empleados',
    title: 'La bodega que nadie supervisaba',
    story:
      'El gerente de la sucursal Morelia delegó el manejo del almacén a su asistente y dejó de revisar los reportes de inventario durante {meses} meses. Al hacer corte anual faltan {monto} en mercancía y nadie sabe desde cuándo.',
    deviation:
      'Se delegó autoridad sin ningún grado de verificación: no había control proporcional a la responsabilidad conferida.',
    principle: 'equilibrio',
    why:
      'El principio de equilibrio exige que a cada delegación de autoridad le corresponda un grado de control equivalente. Delegar y dejar de verificar rompe ese equilibrio.',
    wrongDeviations: [
      'El asistente robó la mercancía: hay que descontarle el faltante y finiquitarlo.',
      'El sistema de inventarios está desactualizado: hay que comprar un software nuevo.',
    ],
    wrongPrinciples: ['excepcion', 'costeabilidad'],
    action: 'Restablecer la verificación proporcional',
    actionOk:
      'Definir un esquema de supervisión acorde a la autoridad delegada: arqueos e inventarios cíclicos con frecuencia proporcional al valor del almacén, y verificar el cumplimiento de la responsabilidad asignada.',
    wrongActions: [
      'Contratar a un auditor externo permanente que revise cada operación diaria del almacén',
      'Cerrar la bodega durante un mes mientras se investiga el faltante',
    ],
    whyWrong:
      'Un auditor permanente por cada operación viola la costeabilidad y la excepción; cerrar la bodega no corrige la causa (la falta de verificación) ni evita que el error se repita.',
    metric: 'Faltante de inventario: {monto}',
    dyn: {
      emp: ['180', '150', '210'],
      meses: ['ocho', 'diez', 'seis'],
      monto: ['$214 mil', '$187 mil', '$260 mil', '$231 mil'],
    },
  },
  {
    id: 2,
    company: 'Textiles del Bajío',
    sector: 'Manufactura · {emp} empleados',
    title: 'Controles para un objetivo que ya no existe',
    story:
      'La dirección instaló un sistema de control para medir la producción de una línea de telas que la empresa dejó de comercializar hace {anios} años. El nuevo objetivo del negocio es la confección de uniformes escolares, pero no existe ninguna medida del desempeño en esa línea.',
    deviation:
      'El control se aplica a una actividad que ya no corresponde a los objetivos actuales de la empresa.',
    principle: 'objetivos',
    why:
      'El principio de los objetivos establece que el control existe en función de los objetivos: no es válido si no se fundamenta en ellos ni evalúa su logro.',
    wrongDeviations: [
      'Los operarios de la línea antigua son lentos: hay que capacitarlos de nuevo.',
      'El sistema de control está mal calibrado: reporta más producción de la que hay.',
    ],
    wrongPrinciples: ['oportunidad', 'funcion-controlada'],
    action: 'Reorientar el control hacia los objetivos vigentes',
    actionOk:
      'Establecer estándares para la línea de uniformes (pedidos cumplidos, calidad, costos unitarios) y retirar los controles de la línea descontinuada.',
    wrongActions: [
      'Dejar el sistema como está para no molestar al personal que lo opera',
      'Medir todo lo que ocurre en la planta, incluida la línea antigua, con reportes diarios de cada máquina',
    ],
    whyWrong:
      'Mantener un control sin objetivo es controlar por controlar; medir todo lo contrario: dispara el costo y la burocracia sin evaluar el logro del objetivo real.',
    metric: '0 indicadores para el objetivo actual',
    dyn: { emp: ['420', '380', '460'], anios: ['dos', 'tres', 'cuatro'] },
  },
  {
    id: 3,
    company: 'Clínica Dental Sonrisa',
    sector: 'Servicios · {emp} empleados',
    title: 'El aviso que llegó tarde',
    story:
      'El software de la clínica alertó desde {mes} que la autoclave (esterilizador) estaba fallando sus pruebas de calidad. La administradora guardó los reportes "para revisarlos en las vacaciones de julio". En junio, tres pacientes se infectaron.',
    deviation:
      'La información de la desviación existía, pero el control se aplicó después de que el error ya se había materializado.',
    principle: 'oportunidad',
    why:
      'El principio de la oportunidad exige aplicar el control antes de que se efectúe el error, para tomar medidas correctivas con anticipación.',
    wrongDeviations: [
      'Los pacientes se infectaron por no seguir las indicaciones post-tratamiento.',
      'El software manda demasiadas alertas y por eso nadie les presta atención.',
    ],
    wrongPrinciples: ['desviaciones', 'excepcion'],
    action: 'Actuar de inmediato sobre la alerta temprana',
    actionOk:
      'Definir tiempos máximos de atención para alertas críticas (por ejemplo, 24 horas) y corregir la autoclave antes de que el error llegue al paciente.',
    wrongActions: [
      'Analizar a fondo las causas de la infección y publicar un informe en diciembre',
      'Esperar a que la próxima falla se repita para confirmar el diagnóstico',
    ],
    whyWrong:
      'Analizar después del daño y esperar a que el error se repita contradicen frontalmente la oportunidad: el control debe preceder al error, no seguirlo.',
    metric: '{dias} días entre la alerta y el daño',
    dyn: {
      emp: ['12', '15', '9'],
      mes: ['marzo', 'febrero', 'abril'],
      dias: ['92', '104', '76', '118'],
    },
  },
  {
    id: 4,
    company: 'Panificadora La Espiga',
    sector: 'Alimentos · {emp} empleados',
    title: 'El horno que se descompone cada semana',
    story:
      'El horno principal falla una vez por semana y detiene toda la producción. El gerente lo repara cada vez y borra el registro de la falla "para no alarmar al cliente". Nadie ha preguntado por qué falla ni si las fallas aumentan.',
    deviation:
      'Una desviación recurrente se corrige a medias y no se analiza: no se conocen sus causas ni se establecen medidas preventivas.',
    principle: 'desviaciones',
    why:
      'El principio de las desviaciones obliga a analizar detalladamente cada variación para conocer sus causas y establecer medidas preventivas y correctivas.',
    wrongDeviations: [
      'El proveedor de harina entrega tarde y eso retrasa toda la producción.',
      'Los operarios no saben usar el horno: hay que darles un curso de operación.',
    ],
    wrongPrinciples: ['equilibrio', 'oportunidad'],
    action: 'Analizar la causa raíz y prevenir',
    actionOk:
      'Investigar la causa de la falla (mantenimiento vencido, sobrecarga, refacción de mala calidad), registrar el historial y programar mantenimiento preventivo.',
    wrongActions: [
      'Seguir reparando el horno cada semana, pero un poco más rápido',
      'Comprar dos hornos extra para tener repuestos de respaldo',
    ],
    whyWrong:
      'Reparar más rápido repite el error cada semana y no lo previene; duplicar hornos ataca el síntoma con un costo altísimo sin conocer la causa.',
    metric: '{paradas} paradas de línea al mes',
    dyn: { emp: ['65', '58', '72'], paradas: ['4', '5', '3'] },
  },
  {
    id: 5,
    company: 'Consultoría Andamio',
    sector: 'Servicios · {emp} empleados',
    title: 'El reporte que cuesta más que el error',
    story:
      'El dueño pide a su asistente un reporte de tiempos de cada actividad de cada proyecto, en tres formatos distintos, que se llena a mano todos los días. El reporte consume {horas} horas semanales del asistente y las desviaciones que detecta valen menos de {pesos} pesos al mes.',
    deviation:
      'El costo del sistema de control (tiempo y dinero) supera por mucho el beneficio real que reporta.',
    principle: 'costeabilidad',
    why:
      'La costeabilidad exige que el establecimiento del control se justifique por su costo en tiempo y dinero frente a las ventajas reales que reporta.',
    wrongDeviations: [
      'El asistente es lento para llenar reportes: hay que capacitarlo en Excel.',
      'Los proyectos de la empresa son poco rentables: hay que subir las tarifas.',
    ],
    wrongPrinciples: ['objetivos', 'excepcion'],
    action: 'Redimensionar el control a su beneficio real',
    actionOk:
      'Sustituir el reporte diario por un registro semanal automatizado que solo destaque las desviaciones relevantes; liberar las horas del asistente.',
    wrongActions: [
      'Contratar a otra persona solo para llenar los tres formatos a mano',
      'Eliminar todo tipo de seguimiento de los proyectos de la empresa',
    ],
    whyWrong:
      'Contratar más personal para alimentar el reporte aumenta el costo del control; eliminar todo seguimiento tira al bebé con el agua de la bañera: el control sigue siendo útil, solo debe redimensionarse.',
    metric: '{horas} h/semana para detectar ${pesos}/mes',
    dyn: {
      emp: ['8', '6', '11'],
      horas: ['14', '12', '16'],
      pesos: ['500', '400', '650'],
    },
  },
  {
    id: 6,
    company: 'Hotel Vista Azul',
    sector: 'Turismo · {emp} empleados',
    title: 'Revisar todo, todo el tiempo',
    story:
      'La gerencia instaló firmas de autorización del gerente para cada gasto del hotel, incluidas las toallas que repone el departamento de pisos cada mañana. Los gerentes pasan el día firmando y las quejas de huéspedes por demoras se triplicaron.',
    deviation:
      'El control se aplica por igual a todas las actividades, incluidas las rutinarias de bajo impacto, en lugar de concentrarse en las excepcionales.',
    principle: 'excepcion',
    why:
      'El principio de excepción indica aplicar el control preferentemente a las actividades excepcionales o representativas, para reducir costos y tiempo.',
    wrongDeviations: [
      'Los jefes de piso compran sin autorización y no respetan las firmas.',
      'Los huéspedes se quejan de todo: el personal debe ser más amable.',
    ],
    wrongPrinciples: ['funcion-controlada', 'oportunidad'],
    action: 'Concentrar el control en lo excepcional',
    actionOk:
      'Delegar los gastos rutinarios con topes predefinidos (por ejemplo, hasta $2,000 con firma del jefe de piso) y reservar la autorización del gerente para gastos atípicos o representativos.',
    wrongActions: [
      'Firmar más rápido y digitalizar las firmas para agilizar el trámite',
      'Quitar la firma del gerente a todos los gastos, incluidos los de millones',
    ],
    whyWrong:
      'Digitalizar agiliza el trámite pero mantiene el control sobre lo rutinario; quitar toda autorización elimina el control también en lo estratégico. El punto es distinguir lo excepcional de lo rutinario.',
    metric: '{pct} de las firmas: toallas y consumibles',
    dyn: { emp: ['95', '80', '110'], pct: ['87%', '78%', '92%'] },
  },
  {
    id: 7,
    company: 'Constructora Roble',
    sector: 'Construcción · {emp} empleados',
    title: 'El que controla, ejecuta',
    story:
      'El jefe de obra supervisa la calidad del concreto y, además, es quien compra el concreto y recibe la comisión del proveedor. Las últimas pruebas de laboratorio salieron por debajo de la resistencia especificada, pero los reportes de su área dicen "todo conforme".',
    deviation:
      'La función que controla está involucrada en la actividad controlada: quien compra y gana comisión también califica el resultado.',
    principle: 'funcion-controlada',
    why:
      'El principio de la función controlada establece que quien realiza el control no debe estar involucrado con la actividad que controla, para preservar la objetividad.',
    wrongDeviations: [
      'El concreto del proveedor es de mala calidad: hay que cambiar de proveedor.',
      'El laboratorio mide mal la resistencia: hay que recalibrar sus equipos.',
    ],
    wrongPrinciples: ['equilibrio', 'costeabilidad'],
    action: 'Separar quién controla de quién ejecuta',
    actionOk:
      'Asignar el control de calidad a una persona o área independiente de compras (por ejemplo, laboratorio externo o residente de calidad sin vínculo con el proveedor).',
    wrongActions: [
      'Pedirle al jefe de obra que, por favor, ahora sí sea imparcial',
      'Subirle la comisión al jefe de obra para motivarlo a reportar mejor',
    ],
    whyWrong:
      'Pedir imparcialidad no cambia el conflicto de interés estructural; subir la comisión lo agrava. La solución es separar las funciones, no la voluntad del controlador.',
    metric: 'Resistencia real {pct} bajo especificación',
    dyn: { emp: ['240', '190', '300'], pct: ['22%', '18%', '27%'] },
  },
  {
    id: 8,
    company: 'Supermercados La Bendición',
    sector: 'Retail · {emp} empleados',
    title: 'El papeleo se come la operación',
    story:
      'Para "tener control de todo", la dirección pide ahora {reportes} reportes diarios a cada sucursal. Los gerentes pasan más tiempo llenando formatos que atendiendo la tienda, hay copias y firmas de documentos que nadie lee, y las mermas reales no han bajado.',
    deviation:
      'El deseo de controlar todo generó papeleo excesivo y burocratización, obstaculizando la eficiencia sin atacar la desviación real.',
    principle: 'costeabilidad',
    why:
      'Un sistema de control debe justificar su costo en tiempo y dinero frente a las ventajas reales. Reportes diarios que nadie usa no reditúan beneficio alguno.',
    wrongDeviations: [
      'Los gerentes de sucursal son lentos para entregar sus reportes.',
      'Las mermas suben porque los empleados roban producto en el almacén.',
    ],
    wrongPrinciples: ['desviaciones', 'funcion-controlada'],
    action: 'Depurar el sistema de información',
    actionOk:
      'Depurar los {reportes} reportes: eliminar los que nadie usa, unificar formatos, automatizar la captura y conservar solo la información que sirve para decidir sobre las desviaciones reales (mermas, faltantes, caducidades).',
    wrongActions: [
      'Agregar dos reportes más para vigilar también el tiempo que se tardan en llenar los reportes',
      'Regañar a los gerentes para que llenen los reportes más rápido',
    ],
    whyWrong:
      'Agregar reportes y presionar a los gerentes aumenta la burocracia que ya es el problema; el texto del capítulo advierte justo esto: el deseo de controlar puede obstaculizar la eficiencia.',
    metric: '{reportes} reportes diarios · mermas sin cambio',
    dyn: { emp: ['310', '260', '350'], reportes: ['14', '12', '16'] },
  },
]
