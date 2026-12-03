// Casos 9–16: segunda tanda, misma mecánica. Tokens {asi} = valores aleatorios
// por partida (ver instantiate en cases.js).

export const CASES_B = [
  {
    id: 9,
    company: 'Farmacia San Rafael',
    sector: 'Salud · {emp} empleados',
    title: 'Manos libres, ojos cerrados',
    story:
      'El dueño delegó en la encargada la administración completa de la sucursal: compras, caja y nómina, "para que no tuviera que estar pendiente". A los {meses} meses hay descuadres de caja, un proveedor cobrado dos veces y pedidos que nadie autorizó.',
    deviation:
      'Se delegó la autoridad completa sin establecer ningún grado de control proporcional a esa responsabilidad.',
    principle: 'equilibrio',
    why:
      'El principio de equilibrio exige verificar que la responsabilidad delegada se cumple: a mayor delegación, mayor necesidad de control acorde.',
    wrongDeviations: [
      'La encargada es deshonesta: hay que ponerle cámaras ocultas.',
      'Los proveedores cobran de más: hay que renegociar los contratos.',
    ],
    wrongPrinciples: ['excepcion', 'objetivos'],
    action: 'Emparejar control con la delegación',
    actionOk:
      'Establecer verificaciones acordes a la autoridad delegada: corte de caja semanal, doble firma en pagos a proveedores y revisión mensual de compras.',
    wrongActions: [
      'Quitarle toda la responsabilidad a la encargada y hacer todo el dueño otra vez',
      'Pedirle a la encargada que ella misma audite sus propias compras cada trimestre',
    ],
    whyWrong:
      'Centralizarlo todo destruye la delegación en lugar de equilibrarla; que la propia encargada se audite viola además el principio de la función controlada.',
    metric: '{meses} meses sin una sola verificación',
    dyn: { emp: ['22', '16', '28'], meses: ['6', '8', '10'] },
  },
  {
    id: 10,
    company: 'Gimnasio Power Fit',
    sector: 'Servicios · {emp} empleados',
    title: 'Miden lo fácil, no lo importante',
    story:
      'El objetivo del año es retener a los socios actuales. Sin embargo, el único indicador que se revisa cada mes es el número de inscripciones nuevas. Nadie sabe cuántos socios se han dado de baja ni por qué.',
    deviation:
      'El control no evalúa el logro del objetivo real (retención): mide otra cosa porque es más fácil de contar.',
    principle: 'objetivos',
    why:
      'El principio de los objetivos exige que el control se fundamente en los objetivos y evalúe su logro; un control que no los mide no es válido.',
    wrongDeviations: [
      'Las inscripciones cayeron por la publicidad: hay que invertir más en anuncios.',
      'Los instructores son malos: hay que cambiarlos todos.',
    ],
    wrongPrinciples: ['excepcion', 'oportunidad'],
    action: 'Medir el logro del objetivo',
    actionOk:
      'Incorporar indicadores de retención: cancelaciones mensuales, permanencia promedio y motivos de baja, y revisarlos junto con las inscripciones.',
    wrongActions: [
      'Contar también cuántas botellas de agua se venden en el bar del gimnasio',
      'Dejar de medir inscripciones para enfocarse solo en la retención',
    ],
    whyWrong:
      'Agregar más indicadores sin relación con el objetivo dispersa el control; eliminar el único indicador útil deja a la dirección sin información. El control debe apuntar al objetivo: retención.',
    metric: '0 datos de cancelaciones',
    dyn: { emp: ['18', '12', '25'] },
  },
  {
    id: 11,
    company: 'Taller Mecánico El Pistón',
    sector: 'Automotriz · {emp} empleados',
    title: 'La asamblea de diciembre',
    story:
      'El contador detectó que las compras de refacciones subieron {pct} sin que hubiera una obra mayor que lo justificara. Decidió "guardar el hallazgo" para presentarlo en la asamblea de diciembre, tres meses después.',
    deviation:
      'Una desviación detectada a tiempo se pospone: el control no se aplica de inmediato y el error sigue creciendo.',
    principle: 'oportunidad',
    why:
      'El principio de la oportunidad exige actuar antes de que el error se efectúe o crezca; un hallazgo guardado tres meses es un control tardío.',
    wrongDeviations: [
      'El proveedor de refacciones subió sus precios: hay que buscar otro.',
      'Los mecánicos están gastando refacciones de más: hay que descontarles.',
    ],
    wrongPrinciples: ['desviaciones', 'costeabilidad'],
    action: 'Investigar el hallazgo de inmediato',
    actionOk:
      'Revisar en esta semana las compras contra las órdenes de trabajo, comparar precios con el mercado y corregir el desvío antes de que se acumule.',
    wrongActions: [
      'Esperar a diciembre, pero preparar una presentación muy bonita del hallazgo',
      'Cerrar la compra de refacciones por un mes para "frenar" el gasto',
    ],
    whyWrong:
      'Presentar bonito no adelanta el control; frenar las compras a ciegas puede parar el taller sin atacar la causa. La desviación se investiga cuando se detecta, no cuando toca asamblea.',
    metric: '{pct} de alza en refacciones sin explicación',
    dyn: { emp: ['9', '6', '14'], pct: ['40%', '35%', '55%'] },
  },
  {
    id: 12,
    company: 'Cafetería La Alameda',
    sector: 'Alimentos · {emp} empleados',
    title: 'Quejas que se archivan',
    story:
      'Las quejas de clientes en redes sociales crecen cada mes: pedidos fríos, demoras, cobros de más. El gerente responde una por una con disculpas y archiva el comentario. Nunca ha juntado las quejas para ver qué patrón siguen.',
    deviation:
      'Las variaciones (quejas crecientes) no se analizan para conocer sus causas; solo se trata el síntoma una a una.',
    principle: 'desviaciones',
    why:
      'El principio de las desviaciones obliga a analizar detalladamente cada variación para conocer sus causas y establecer medidas preventivas y correctivas.',
    wrongDeviations: [
      'Los clientes de hoy se quejan por todo: hay que cerrar los comentarios.',
      'La competencia hace publicidad negra contra la cafetería.',
    ],
    wrongPrinciples: ['oportunidad', 'excepcion'],
    action: 'Analizar el patrón de las quejas',
    actionOk:
      'Clasificar las quejas de los últimos meses por causa (producto, servicio, tiempos, cobro), identificar la dominante y corregir ese proceso de raíz.',
    wrongActions: [
      'Contratar una agencia de respuesta en redes que conteste más rápido y con emojis',
      'Regalar un café gratis a cada cliente que se queje',
    ],
    whyWrong:
      'Responder más rápido y compensar con cortesías sigue tratando el síntoma: sin analizar las causas, las quejas seguirán creciendo y se repetirán.',
    metric: '+{pct} de quejas cada mes',
    dyn: { emp: ['14', '10', '18'], pct: ['20%', '15%', '30%'] },
  },
  {
    id: 13,
    company: 'Papelería El Compás',
    sector: 'Comercio · {emp} empleados',
    title: 'Blindaje de {costo} para una tienda chica',
    story:
      'El dueño instaló cámaras con reconocimiento facial, un sistema de punto de venta con auditoría en tiempo real y una auditoría externa trimestral, para una tienda de cuatro empleados. El conjunto costó {costo} y los faltantes anuales por robo o error nunca han pasado de {faltante}.',
    deviation:
      'El costo del sistema de control instalado supera por mucho los beneficios reales que reporta.',
    principle: 'costeabilidad',
    why:
      'La costeabilidad exige que el sistema de control se justifique en tiempo y dinero frente a las ventajas reales que reporta; aquí el remedio cuesta más que la enfermedad.',
    wrongDeviations: [
      'Los empleados roban: por eso hay que vigilarlos con todo.',
      'La caja no cuadra por errores del sistema de punto de venta antiguo.',
    ],
    wrongPrinciples: ['funcion-controlada', 'objetivos'],
    action: 'Dimensionar el control al riesgo real',
    actionOk:
      'Sustituir el esquema por controles proporcionales: arqueo de caja diario, cámara simple y conteo cíclico de inventario de alta rotación, y cancelar la auditoría externa trimestral.',
    wrongActions: [
      'Dejar las cámaras pero apagarlas por la noche para ahorrar luz',
      'Poner el sistema en otro local más para "aprovechar" la inversión',
    ],
    whyWrong:
      'Apagar las cámaras no devuelve el dinero invertido ni corrige el despropósito; replicar el sistema multiplica el costo innecesario. El control debe dimensionarse al riesgo real.',
    metric: 'Sistema: {costo} · Faltantes: {faltante}/año',
    dyn: {
      emp: ['4', '5', '3'],
      costo: ['$180,000', '$140,000', '$220,000'],
      faltante: ['$9,000', '$6,000', '$12,000'],
    },
  },
  {
    id: 14,
    company: 'Transportes Ruta Corta',
    sector: 'Logística · {emp} empleados',
    title: 'Bitácora para todo, ojo para nada',
    story:
      'Cada viaje de cada camión genera una bitácora que firma el gerente, incluidas las rutas cortas de siempre dentro de la ciudad. En cambio, el consumo de gasolina por unidad y los incidentes de carretera —donde se va el dinero— se revisan "cuando hay tiempo".',
    deviation:
      'El control se concentra en lo rutinario y repetitivo, mientras las actividades representativas (combustible, siniestros) casi no se revisan.',
    principle: 'excepcion',
    why:
      'El principio de excepción pide aplicar el control a las actividades excepcionales o representativas; firmar bitácoras de rutas rutinarias consume el tiempo que se necesita para lo importante.',
    wrongDeviations: [
      'Los choferes no llenan bien las bitácoras: hay que multarlos.',
      'La gasolina subió de precio: hay que recortar rutas.',
    ],
    wrongPrinciples: ['costeabilidad', 'desviaciones'],
    action: 'Reordenar el control hacia lo representativo',
    actionOk:
      'Eliminar la firma de bitácoras de rutas rutinarias (con GPS basta) y establecer revisión semanal de litros por kilómetro por unidad y auditoría obligatoria de cada incidente.',
    wrongActions: [
      'Firmar las bitácoras el viernes en lote, para no perder el tiempo cada día',
      'Auditar también cada tanque de gasolina de cada camión, hora por hora',
    ],
    whyWrong:
      'Firmar en lote mantiene el control en lo rutinario; auditar hora por hora cae en el extremo opuesto: controlar absolutamente todo. El punto es jerarquizar lo excepcional y representativo.',
    metric: '{pct} del tiempo del gerente en firmar bitácoras',
    dyn: { emp: ['35', '28', '45'], pct: ['60%', '50%', '70%'] },
  },
  {
    id: 15,
    company: 'Editorial Punto y Aparte',
    sector: 'Editorial · {emp} empleados',
    title: 'El autor que aprueba su propio libro',
    story:
      'La maquetadora diseña cada libro y, además, firma el "visto bueno" de calidad final antes de imprimir, porque "nadie más entiende del tema". En el último trimestre salieron {erratas} libros con erratas de formato ya en las librerías.',
    deviation:
      'La persona que realiza el control de calidad está involucrada en la actividad controlada: quien maqueta aprueba su propio trabajo.',
    principle: 'funcion-controlada',
    why:
      'El principio de la función controlada establece que quien controla no debe estar involucrado con la actividad que controla; autofirmarse el visto bueno anula la objetividad.',
    wrongDeviations: [
      'La maquetadora es descuidada: hay que sancionarla por las erratas.',
      'Las imprentas cometen los errores: hay que cambiar de imprenta.',
    ],
    wrongPrinciples: ['equilibrio', 'oportunidad'],
    action: 'Separar ejecución y verificación',
    actionOk:
      'Asignar la revisión de calidad final a un corrector o editor distinto de quien maqueta, con lista de verificación firmada antes de enviar a imprenta.',
    wrongActions: [
      'Pedirle a la maquetadora que se revise dos veces a sí misma antes de firmar',
      'Imprimir una prueba y revisarla ya publicada en la librería',
    ],
    whyWrong:
      'Auto-revisarse dos veces mantiene el mismo conflicto de interés; revisar el libro ya publicado llega tarde y cuesta el doble. La objetividad exige que otro par verifique.',
    metric: '{erratas} libros con erratas en el trimestre',
    dyn: { emp: ['11', '8', '15'], erratas: ['7', '5', '9'] },
  },
  {
    id: 16,
    company: 'Veterinaria Huellitas',
    sector: 'Servicios · {emp} empleados',
    title: 'Acta firmada por una jarra rota',
    story:
      'Desde la nueva "política de control interno", cada vez que se rompe una jeringa, una gasa o un frasco de {precio}, se levanta un acta que firman el veterinario, la recepcionista y un testigo. El acta toma {minutos} minutos y hay que levantar varias al día; mientras tanto, el inventario de medicamentos controlados —lo que de verdad importa— se cuenta solo cuando se acuerda.',
    deviation:
      'El control se aplica con el mismo peso a pérdidas triviales y rutinarias, mientras el rubro representativo (medicamentos controlados) casi no se verifica.',
    principle: 'excepcion',
    why:
      'El principio de excepción concentra el control en las actividades excepcionales o representativas; un acta con tres firmas por un frasco barato es control sobre lo trivial.',
    wrongDeviations: [
      'El personal es torpe y rompe mucho material: hay que cobrarles lo roto.',
      'Faltan jeringas porque el proveedor manda cajas incompletas.',
    ],
    wrongPrinciples: ['costeabilidad', 'funcion-controlada'],
    action: 'Jerarquizar qué se controla',
    actionOk:
      'Sustituir el acta por un registro simple de consumibles y establecer inventario periódico obligatorio (con firma única) de los medicamentos controlados.',
    wrongActions: [
      'Dejar de registrar nada roto para ahorrar tiempo en las actas',
      'Levantar el acta también para cada medicamento controlado que se use',
    ],
    whyWrong:
      'Dejar de registrar todo elimina también el control útil; actas para los controlados complica lo que necesita un control más estricto pero simple (conteo periódico con responsable único).',
    metric: '{minutos} min por acta · inventario de controlados: eventual',
    dyn: {
      emp: ['7', '5', '10'],
      precio: ['$80', '$60', '$120'],
      minutos: ['10', '8', '15'],
    },
  },
]
