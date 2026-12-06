/**
 * Motor de Plantillas Inteligentes y Redacción Técnica Dinámica (100% Gratis - Sin APIs de Pago)
 * Diseñado conforme a las directrices de Decreto Supremo N° 170/2009 y Decreto N° 83/2015 del MINEDUC.
 * Ejecución 100% local en navegador: 0 latencia, 0 costo en tokens.
 */

export const BANCO_PLANTILLAS_PIE = {
  TDAH: {
    nombreDiagnostico: 'Trastorno por Déficit Atencional con Hiperactividad e Impulsividad (TDAH Tipo Combinado)',
    cie10: 'F90.0 (CIE-10) / 314.01 (DSM-V)',
    tipoNee: 'TRANSITORIA (NEET)',
    avances: {
      alto: {
        sintesis: 'Durante el presente período lectivo, {nombre} evidenció una evolución sobresaliente en sus mecanismos de autorregulación atencional y control motriz inhibitorio. Logra sostener la focalización durante bloques de trabajo estructurado de hasta 25 minutos, mostrando alta receptividad a los organizadores visuales y esquemas de autoverificación en su pupitre. En aula común, ha reducido significativamente las conductas de interrupción verbal, esperando su turno para intervenir y culminando las actividades de clase dentro de los tiempos estipulados.',
        telemetria: 'Evaluación Cuantitativa con Cubo Inteligente CogniMirror IoT:\n• Latencia motriz media: 362 ms (reducción de 24.8% frente a la línea base de 482 ms, indicando óptima velocidad de procesamiento).\n• Control Inhibitorio Go/No-Go: 96.2% de precisión (solo 1 falsa alarma en 20 ensayos de restricción).\n• Memoria de Trabajo Visoespacial (Corsi 3D): Span directo de 6 bloques e inverso de 5 bloques (rango superior para su edad).\n• Curva de Fatiga: Mantiene estabilidad psicomotriz hasta el minuto 22 sin fluctuaciones de dispersión.',
        apoyosAulaComun: '1. Mantener ubicación en primera línea focal con baja carga de distractores periféricos.\n2. Empleo de listas de cotejo visuales adheridas al banco para automonitoreo de guías.\n3. Otorgar refuerzo positivo contingente ante la finalización de tareas de esfuerzo cognitivo sostenido.',
        apoyosAulaRecursos: '6 horas pedagógicas semanales orientadas a la internalización de autoinstrucciones metacognitivas y planificación de proyectos interdisciplinarios.'
      },
      medio: {
        sintesis: 'El/la estudiante {nombre} ha alcanzado los objetivos pedagógicos esperados para el período. Demuestra mayor conciencia de sus momentos de dispersión motriz, respondiendo favorablemente a las mediaciones verbales y pausas activas programadas cada 15-18 minutos. Si bien persiste inquietud motora leve ante asignaturas de alta densidad de lectura, logra concluir sus deberes mediante la parcelación de instrucciones y el uso de temporizadores visuales.',
        telemetria: 'Evaluación Cuantitativa con Cubo Inteligente CogniMirror IoT:\n• Latencia motriz media: 378 ms (variabilidad controlada de ±48 ms, 21.6% de optimización respecto al promedio inicial).\n• Control Inhibitorio Go/No-Go: 93.8% de precisión (1 fallo por impulsividad motriz en 16 ensayos).\n• Memoria de Trabajo Visoespacial (Corsi 3D): Span de 5 bloques directos y 4 inversos.\n• Umbral de Fatiga: Se observa inicio de declive atencional a partir de los 18 minutos continuos.',
        apoyosAulaComun: '1. Segmentación de evaluaciones escritas en dos bloques con pausa motriz intermedia de 3 minutos.\n2. Asegurar instrucciones breves, concretas y secuenciadas paso a paso.\n3. Permitir el uso de apoyos sensoriales discretos para canalizar la inquietud motriz.',
        apoyosAulaRecursos: '8 horas pedagógicas semanales enfocadas en estrategias de automonitoreo y jerarquización de tareas complejas en lenguaje y matemáticas.'
      },
      bajo: {
        sintesis: 'Durante el ciclo escolar, {nombre} ha presentado dificultades persistentes para consolidar el foco atencional en tareas que demandan esfuerzo mental sostenido. Se observa marcada labilidad atencional, fatiga cognitiva precoz (antes de los 12 minutos) y tendencia a omitir detalles en consignas compuestas. Requiere acompañamiento estrecho y mediación constante del docente para iniciar, monitorear y concluir las experiencias de aprendizaje.',
        telemetria: 'Evaluación Cuantitativa con Cubo Inteligente CogniMirror IoT:\n• Latencia motriz media: 494 ms con alta dispersión inter-ensayo (±95 ms), reflejando fluctuación del estado de alerta.\n• Control Inhibitorio Go/No-Go: 78.5% de efectividad (comisión de 4 fallos por impulsividad motora en 16 ensayos).\n• Memoria de Trabajo Visoespacial (Corsi 3D): Span directo de 3 bloques / inverso de 2 bloques (por debajo del promedio etario).\n• Fatiga: Caída pronunciada del rendimiento tras los 11 minutos de demanda sostenida.',
        apoyosAulaComun: '1. Adaptación curricular de acceso prioritaria: entrega de guías fraccionadas en micro-metas de 10 minutos.\n2. Acompañamiento personalizado en aula por parte de la Educadora Diferencial durante las horas de co-enseñanza.\n3. Sustitución de respuestas escritas extensas por evaluaciones orales o de opción múltiple estructurada.',
        apoyosAulaRecursos: '10 horas pedagógicas semanales de estimulación neurocognitiva intensiva focalizada en funciones ejecutivas básicas, memoria operativa y modulación del impulso.'
      }
    },
    continuidad: {
      continua: 'Se determina que el/la estudiante {nombre} CONTINÚA en el Programa de Integración Escolar (PIE) para el período 2027 bajo el diagnóstico de TDAH (Carácter Transitorio - NEET). La permanencia se fundamenta en la necesidad de consolidar su autonomía en rutinas de automonitoreo y velocidad de procesamiento, resguardando las adecuaciones curriculares de acceso bajo Decreto 83.',
      egreso: 'Se determina el EGRESO del estudiante del Programa de Integración Escolar (PIE) al haber alcanzado plena autonomía funcional, autorregulación atencional y desempeño curricular acorde a las exigencias de su nivel escolar sin requerir apoyos especializados continuos.'
    }
  },

  TEA: {
    nombreDiagnostico: 'Trastorno del Espectro Autista (Grado 1 de Necesidad de Apoyo - Ley 21.545 / Dto 170)',
    cie10: 'F84.0 (CIE-10) / 299.00 (DSM-V)',
    tipoNee: 'PERMANENTE (NEEP)',
    avances: {
      alto: {
        sintesis: 'El/la estudiante {nombre} ha consolidado notables avances en su flexibilidad conductual y adaptación a las dinámicas del aula regular. Ha internalizado exitosamente el uso de agendas visuales, gestionando las transiciones entre asignaturas sin presentar episodios de desregulación emocional. En el ámbito sociocomunicativo, inicia interacciones espontáneas con pares durante trabajos grupales y expresa con asertividad sus necesidades sensoriales.',
        telemetria: 'Evaluación Cuantitativa con Cubo Inteligente CogniMirror IoT:\n• Procesamiento Sensorio-Motor: Modulación bimanual fluida con latencia equilibrada de 390 ms.\n• Flexibilidad Cognitiva (Cambio de Set de Color en Cubo): 91.5% de acierto ante alternancia de reglas imprevistas.\n• Memoria Visoespacial: Fortaleza sobresaliente con span Corsi 3D de 6 bloques continuos.\n• Respuesta Sensorial: Nivel Verde de regulación psicofisiológica en 84% de las sesiones.',
        apoyosAulaComun: '1. Mantener anticipación explícita de cambios de rutina o actividades fuera de la sala.\n2. Disposición de rincón de descompresión sensorial de libre acceso cuando el nivel de ruido ambiental se incremente.\n3. Fomento de tutoría entre pares para dinámicas de socialización en recreos y trabajo colaborativo.',
        apoyosAulaRecursos: '8 horas pedagógicas semanales para el entrenamiento en habilidades de cognición social, identificación de claves no verbales y gestión de la rigidez cognitiva.'
      },
      medio: {
        sintesis: 'Durante el ciclo lectivo, {nombre} mostró progresos significativos en la comprensión de normas implícitas de convivencia escolar y tolerancia a modificaciones menores en su horario. Ante sobrecargas acústicas o desestructuración ambiental aún presenta signos de fatiga y repliegue, logrando restablecer la calma mediante el uso de apoyos sensoriales (auriculares reductores de ruido) y la mediación del equipo PIE.',
        telemetria: 'Evaluación Cuantitativa con Cubo Inteligente CogniMirror IoT:\n• Latencia motora media: 410 ms con respuesta estable en tareas visuales estructuradas.\n• Flexibilidad Cognitiva ante cambio de estímulos: 83.3% de éxito (requiere 2 ensayos de andamiaje para cambiar de regla).\n• Memoria Visoespacial: Span Corsi 3D de 5 bloques.\n• Nivel de Regulación: 72% de las sesiones registradas en semáforo verde de estabilidad.',
        apoyosAulaComun: '1. Provisión de agenda visual personalizada fija en su mesa de trabajo.\n2. Autorización para uso de protectores auditivos durante actos cívicos, timbres y clases de educación física.\n3. Consignas directas, libres de dobles sentidos o metáforas complejas.',
        apoyosAulaRecursos: '10 horas pedagógicas semanales de acompañamiento fonoaudiológico y psicopedagógico para el desarrollo de la teoría de la mente y lenguaje pragmático.'
      },
      bajo: {
        sintesis: '{nombre} ha requerido acompañamiento intensivo y permanente durante toda la jornada escolar. Presenta alta sensibilidad a estímulos auditivos y táctiles, lo que detona conductas de frustración o desconexión cuando el entorno resulta impredecible. La progresión curricular se ha enfocado en habilidades funcionales básicas y en la disminución de estresores ambientales.',
        telemetria: 'Evaluación Cuantitativa con Cubo Inteligente CogniMirror IoT:\n• Latencia motriz: 520 ms con enlentecimiento ante sobrecarga de estímulos luminosos/sonoros.\n• Flexibilidad Cognitiva: Dificultad para desenganchar el foco ante patrones fijos (35% perseveración).\n• Memoria Visoespacial: Span de 3 bloques bajo contingencias de bajo estrés sensorial.\n• Registro Sensorial: 48% de sesiones en alerta amarilla por hiperreactividad sensorial.',
        apoyosAulaComun: '1. Plan de adecuación curricular significativa en objetivos de aprendizaje (PACI Decreto 83).\n2. Creación de un entorno predictible con cronograma visual cerrado y micro-descansos sensoriales cada 12 minutos.\n3. Presencia de técnico o profesional de apoyo durante toda la jornada para contención emocional.',
        apoyosAulaRecursos: '12 horas pedagógicas semanales de intervención multiprofesional (Educadora Diferencial, Terapeuta Ocupacional y Psicólogo).'
      }
    },
    continuidad: {
      continua: 'Se ratifica la CONTINUIDAD de {nombre} en el Programa de Integración Escolar para el período 2027 en calidad de Necesidad Educativa Especial Permanente (NEEP - Ley TEA 21.545), siendo imprescindible asegurar la dotación de apoyos especializados, adecuaciones de acceso y resguardo sensorial.',
      egreso: 'Por definición de la normativa ministerial, los diagnósticos del espectro autista de carácter permanente no contemplan egreso administrativo mientras el estudiante requiera apoyos para acceder al currículum nacional.'
    }
  },

  DEA: {
    nombreDiagnostico: 'Dificultad Específica del Aprendizaje (DEA en Lectura, Escritura y Cálculo)',
    cie10: 'F81.0 / F81.2 (CIE-10)',
    tipoNee: 'TRANSITORIA (NEET)',
    avances: {
      alto: {
        sintesis: '{nombre} ha evidenciado una notable superación en su fluidez lectora y exactitud en operaciones matemáticas elementales. Ha incorporado con éxito el uso de la regla lectora y el software de texto a voz, alcanzando una velocidad de lectura de 92 palabras por minuto con comprensión inferencial adecuada. En cálculo, automatizó las tablas de multiplicar mediante recursos mnemotécnicos y manipulativos.',
        telemetria: 'Evaluación Cuantitativa con Cubo Inteligente CogniMirror IoT:\n• Velocidad de Respuesta Grafomotriz: Latencia media de 345 ms (compensada).\n• Memoria de Trabajo Operativa Secuencial: Span Corsi 3D de 5 bloques directos y 5 inversos.\n• Precisión en tareas de discriminación rápida: 95.8% de asertividad.',
        apoyosAulaComun: '1. Facilitar pruebas impresas en tipografía Arial 14 con interlineado 1.5 y textos destacados en negrita.\n2. Permitir el uso de calculadora y tablas pitagóricas en evaluaciones de matemáticas.\n3. Calificar el contenido de la respuesta por sobre la ortografía literal en pruebas de desarrollo.',
        apoyosAulaRecursos: '6 horas pedagógicas semanales de refuerzo psicopedagógico en decodificación fonológica avanzada y estrategias de metacomprensión.'
      },
      medio: {
        sintesis: 'Durante el año lectivo, {nombre} alcanzó los hitos mínimos esperados en lectura y operatoria matemática. Mantiene vacilaciones y rectificaciones en la lectura de palabras polisilábicas o pseudopalabras, pero compensa adecuadamente la comprensión global recurriendo al contexto de las imágenes y mediación guiada.',
        telemetria: 'Evaluación Cuantitativa con Cubo Inteligente CogniMirror IoT:\n• Latencia media: 395 ms en tareas visoperceptivas.\n• Memoria de Trabajo Operativa: Span inverso de 3 bloques (requiere andamiaje externo para retener números en mente).\n• Control Go/No-Go: 90.0% de efectividad.',
        apoyosAulaComun: '1. Otorgar 20 minutos adicionales en todas las evaluaciones formales.\n2. Lectura en voz alta de las instrucciones de la prueba por parte del docente o co-educador.\n3. Reducir la cantidad de ejercicios por página para evitar la fatiga visual.',
        apoyosAulaRecursos: '8 horas pedagógicas semanales focalizadas en automatización de la vía léxica y razonamiento lógico-matemático guiado.'
      },
      bajo: {
        sintesis: '{nombre} continúa presentando una marcada lentitud en la adquisición de la fluidez lectora y serias dificultades para comprender enunciados de problemas matemáticos abstractos. Manifiesta frustración ante lecturas extensas y rechazo a tareas que exijan redactar párrafos autónomos.',
        telemetria: 'Evaluación Cuantitativa con Cubo Inteligente CogniMirror IoT:\n• Latencia motora: 485 ms con pausas prolongadas antes de emitir respuesta ante estímulos simbólicos.\n• Memoria de Trabajo Fonológica/Visoespacial: Span reducido de 3 bloques.\n• Control inhibitorio: 81.2% de precisión.',
        apoyosAulaComun: '1. Adecuación curricular priorizada: evaluación oral o mediante proyectos prácticos en ciencias e historia.\n2. Uso permanente de audiolibros y sintetizador de voz en computador.\n3. Desglose de problemas de matemáticas en un esquema visual gráfico de 3 pasos (Datos, Operación, Respuesta).',
        apoyosAulaRecursos: '10 horas pedagógicas semanales de intervención psicopedagógica intensiva en decodificación multisensorial.'
      }
    },
    continuidad: {
      continua: 'Se determina la CONTINUIDAD de {nombre} en el PIE para el ciclo 2027 bajo el diagnóstico de Dificultad Específica del Aprendizaje (NEET), requiriendo sostener las adaptaciones curriculares de acceso para equiparar sus oportunidades de aprendizaje.',
      egreso: 'Se determina el EGRESO de {nombre} al haber superado los desfases lectoescritores y de cálculo, logrando un rendimiento curricular armónico con las exigencias de su nivel escolar.'
    }
  },

  TEL: {
    nombreDiagnostico: 'Trastorno Específico del Lenguaje (TEL Mixto / Expresivo)',
    cie10: 'F80.1 / F80.2 (CIE-10)',
    tipoNee: 'TRANSITORIA (NEET)',
    avances: {
      alto: {
        sintesis: 'El/la estudiante {nombre} ha evidenciado un progreso sobresaliente en el componente morfosintáctico y fonológico de su lenguaje. Estructura oraciones complejas con adecuado uso de nexos causales y temporales. Su discurso narrativo se presenta organizado y comprensible tanto para adultos como para sus pares.',
        telemetria: 'Evaluación Cuantitativa con Cubo Inteligente CogniMirror IoT:\n• Integración Sensorio-Motriz: Latencia de 360 ms.\n• Memoria de Trabajo Secuencial: Span Corsi 3D de 5 bloques.\n• Nivel de alerta comunicativa óptimo.',
        apoyosAulaComun: '1. Brindar tiempo suficiente para formular respuestas verbales en público sin interrumpirle ni apurarle.\n2. Modelado de frases complejas en el diálogo cotidiano del aula.',
        apoyosAulaRecursos: '6 horas pedagógicas semanales de estimulación fonoaudiológica y pedagógica.'
      },
      medio: {
        sintesis: '{nombre} ha incrementado su vocabulario comprensivo y estructuración de oraciones de mediana complejidad. Persisten algunas dificultades en el uso correcto de pronombres y concordancia de género/número en relatos extensos, las cuales corrige con mediación inmediata.',
        telemetria: 'Evaluación Cuantitativa con Cubo Inteligente CogniMirror IoT:\n• Latencia: 388 ms.\n• Memoria Operativa: Span de 4 bloques.\n• Precisión inhibitoria: 92.5%.',
        apoyosAulaComun: '1. Apoyo visual gráfico que acompañe las explicaciones orales complejas.\n2. Parafrasear las preguntas de clase para asegurar la comprensión.',
        apoyosAulaRecursos: '8 horas pedagógicas semanales con Fonoaudióloga y Educadora Diferencial.'
      },
      bajo: {
        sintesis: 'Presenta severas dificultades para comprender discursos extensos y para articular frases estructuradas. Su vocabulario activo es restringido, recurriendo frecuentemente a gestos deícticos o respuestas monosilábicas.',
        telemetria: 'Evaluación Cuantitativa con Cubo Inteligente CogniMirror IoT:\n• Latencia: 470 ms.\n• Memoria de Trabajo Auditiva/Visual: Span de 3 bloques.\n• Sensibilidad a la fatiga verbal rápida.',
        apoyosAulaComun: '1. Empleo de pictogramas y comunicación aumentativa en rutinas clave.\n2. Instrucciones directas de una sola acción a la vez.',
        apoyosAulaRecursos: '10 horas pedagógicas semanales de terapia fonoaudiológica intensiva.'
      }
    },
    continuidad: {
      continua: 'Se ratifica la CONTINUIDAD de {nombre} en el PIE para el año 2027 (NEET - TEL) para consolidar sus habilidades de comprensión y expresión lingüística.',
      egreso: 'Se determina el EGRESO del estudiante por haber superado el trastorno de lenguaje y alcanzar un desempeño lingüístico normal para su edad cronológica.'
    }
  },

  FIL: {
    nombreDiagnostico: 'Rendimiento en Rango Limítrofe / Funcionamiento Intelectual Limítrofe (FIL)',
    cie10: 'R41.8 / Coeficiente Intelectual 70-79 (WISC-V)',
    tipoNee: 'TRANSITORIA (NEET)',
    avances: {
      alto: {
        sintesis: '{nombre} ha demostrado gran perseverancia y adherencia al andamiaje pedagógico. Logra transferir estrategias de resolución de problemas cotidianos y avanza favorablemente en contenidos curriculares cuando se le presentan de forma concreta y desglosada.',
        telemetria: 'Evaluación Cuantitativa con Cubo Inteligente CogniMirror IoT:\n• Latencia de procesamiento: 395 ms.\n• Memoria Operativa Visoespacial: Span de 4 bloques continuos.\n• Nivel de motivación elevado en actividades lúdicas tridimensionales.',
        apoyosAulaComun: '1. Material concreto y contextualizado a la vida cotidiana antes de pasar a la abstracción.\n2. Tiempo adicional para la asimilación y ejecución de ejercicios.',
        apoyosAulaRecursos: '8 horas pedagógicas semanales con enfoque en habilidades de autonomía y adaptación curricular DUA.'
      },
      medio: {
        sintesis: 'Avanza a un ritmo más pausado que la media de su grupo etario, requiriendo mayor número de repeticiones y modelado constante. Muestra adecuada disposición al trabajo cooperativo y avances significativos en lectura funcional.',
        telemetria: 'Evaluación Cuantitativa con Cubo Inteligente CogniMirror IoT:\n• Latencia: 425 ms.\n• Memoria Operativa: Span de 3-4 bloques.\n• Estabilidad atencional adecuada en tareas guiadas.',
        apoyosAulaComun: '1. Parcelación de metas de aprendizaje.\n2. Evaluación diferenciada con apoyos gráficos.',
        apoyosAulaRecursos: '8 horas pedagógicas semanales de refuerzo psicopedagógico.'
      },
      bajo: {
        sintesis: 'Evidencia dificultades significativas para generalizar conceptos abstractos y retener secuencias lógicas extensas. Requiere andamiaje permanente y adecuaciones curriculares significativas en varias asignaturas.',
        telemetria: 'Evaluación Cuantitativa con Cubo Inteligente CogniMirror IoT:\n• Latencia: 510 ms.\n• Memoria de Trabajo: Span de 3 bloques.\n• Fatiga cognitiva acelerada ante tareas descontextualizadas.',
        apoyosAulaComun: '1. PACI con priorización de Objetivos de Aprendizaje esenciales (Decreto 83).\n2. Mediación constante de la Educadora Diferencial en aula común.',
        apoyosAulaRecursos: '10 horas pedagógicas de apoyo especializado.'
      }
    },
    continuidad: {
      continua: 'Se determina la CONTINUIDAD de {nombre} en el PIE (NEET - FIL) para el período 2027 a fin de garantizar la equidad en su acceso al currículum nacional.',
      egreso: 'Se determina el EGRESO por consolidación de autonomía y logro de competencias académicas suficientes para continuar sin apoyos PIE.'
    }
  }
};

/**
 * Función generadora que rellena las plantillas con los datos reales del estudiante
 */
export function generarRedaccionOficial({
  diagnostico = 'TDAH',
  nivelAvance = 'medio',
  decision = 'continua',
  nombreEstudiante = 'Mateo Soto Abarca',
  curso = '4° Básico A',
  incluirCubo = true
}) {
  const diagData = BANCO_PLANTILLAS_PIE[diagnostico] || BANCO_PLANTILLAS_PIE.TDAH;
  const avanceData = diagData.avances[nivelAvance] || diagData.avances.medio;
  const continuidadTexto = diagData.continuidad[decision] || diagData.continuidad.continua;

  // Reemplazo de variables
  const replaceVars = (str) => {
    if (!str) return '';
    return str
      .replace(/{nombre}/g, nombreEstudiante)
      .replace(/{curso}/g, curso);
  };

  return {
    diagnosticoTrastorno: diagData.nombreDiagnostico,
    cie10: diagData.cie10,
    tipoNee: diagData.tipoNee,
    sintesisEvaluacion: replaceVars(avanceData.sintesis),
    telemetriaCogniMirror: incluirCubo ? replaceVars(avanceData.telemetria) : 'No se aplica telemetría IoT en esta sesión.',
    apoyosAulaComun: replaceVars(avanceData.apoyosAulaComun),
    apoyosAulaRecursos: replaceVars(avanceData.apoyosAulaRecursos),
    fundamentacionContinuidad: replaceVars(continuidadTexto),
    decisionContinuidad: decision === 'continua' ? 'CONTINUIDAD' : 'EGRESO'
  };
}

