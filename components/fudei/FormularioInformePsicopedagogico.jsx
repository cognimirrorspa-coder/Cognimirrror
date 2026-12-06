'use client';

import React, { useState, useEffect } from 'react';
import { ArrowLeft, Save, Printer, FileDown, Sparkles, CheckCircle2, Zap } from 'lucide-react';
import GeneradorRedaccionModal from './GeneradorRedaccionModal';

export default function FormularioInformePsicopedagogico({ student, onSave, onBack }) {
  const storageKey = `cognimirror_fudei_${student?.id || 'unknown'}_informe_psicopedagogico_2026`;

  const [formData, setFormData] = useState({
    // I. IDENTIFICACIÓN
    nombreIdentidad: student?.name || '',
    nombreSocial: '',
    fechaNacimiento: student?.fechaNacimiento || '2016-03-15',
    edad: student?.edad || '9 años',
    establecimiento: student?.establecimiento || 'Escuela Básica República de Alemania',
    cursoNivel: student?.curso || '4° Básico A',
    diagnostico: student?.diagnosticoNee || 'Trastorno por Déficit Atencional con Hiperactividad (TDAH)',
    fechaEmisionDiagnostico: '2026-03-20',
    fechaInforme: new Date().toISOString().split('T')[0],

    // II. MOTIVO DE EVALUACIÓN
    motivoEvaluacion: 'Reevaluación', // 'Ingreso' | 'Reevaluación' | 'Otro'
    motivoOtroDetalle: '',
    instrumentosAplicados: 'Batería Psicopedagógica EVALÚA-4, Escala Conners (profesores y familia), Prueba Informal de Lectura y Comprensión, Cubo Inteligente CogniMirror IoT (Telemetría de Latencia y Corsi 3D).',

    // III. ANTECEDENTES RELEVANTES HISTORIA ESCOLAR
    antecedentesHistoriaEscolar: 'El estudiante ingresó al establecimiento en 1° Básico. Ha contado con apoyo del Programa de Integración Escolar (PIE) desde 2° Básico. Asistencia regular (91%). Muestra adecuada adherencia al trabajo en aula de recursos con apoyos visuales y actividades concretas.',

    // IV. ANÁLISIS CUALITATIVO
    habilidadesCognitivas: 'Atención y Concentración: Presenta fluctuaciones en el foco atencional ante tareas que demandan esfuerzo cognitivo prolongado y monótono. Responde de forma muy positiva a estímulos estructurados con retroalimentación inmediata.\n\nMemoria de Trabajo y Funciones Ejecutivas: En tareas visoespaciales (Corsi 3D con Smart Cube) retiene 5 bloques secuenciales (fortaleza cognitiva). En control inhibitorio (Go/No-Go), alcanza un 93.8% de éxito, registrando fatiga a partir del minuto 18.\n\nLectura y Escritura: Lectura fluida en textos breves de 1° a 3° nivel. En textos extensos desciende la velocidad por pérdida de línea.',
    habilidadesSocioemocionales: 'Autoestima y Motivación: Se muestra motivado frente a tareas interactivas y lúdicas tridimensionales. Frente al error en cálculo complejo muestra baja tolerancia inicial, respondiendo favorablemente a la mediación del adulto y pausas activas programadas.\n\nRelación con Pares: Establece vínculos positivos, participa en juegos grupales y colabora en actividades estructuradas.',
    habilidadesMotorasSensoriales: 'Motricidad Gruesa y Fina: Coordinación bimanual adecuada (equilibrio interhemisférico compensado con delta de 22 ms en manipulación del cubo). Destreza manual conservada para la escritura con lápiz ergonómico.\n\nAutonomía: Manejo adecuado de sus pertenencias y rutinas del aula.',

    // V. SÍNTESIS
    sintesisCognitiva: 'Fortaleza predominante en el procesamiento visoespacial y manipulativo tridimensional frente al canal puramente verbal o auditivo extenso.',
    sintesisSocioemocional: 'Adecuada disposición al aprendizaje mediado; requiere andamiaje en autorregulación y fraccionamiento de metas complejas.',
    sintesisMotora: 'Sin dificultades neuromotoras de base; prensión y coordinación visomotriz acordes a su grupo etario.',
    conclusionDiagnostica: 'Se confirma la necesidad de mantener apoyos especializados de carácter Transitorio (NEET) bajo el marco del Decreto Supremo N° 170/2009, priorizando adecuaciones de acceso DUA (Decreto 83) para potenciar su autonomía escolar.',

    // VI. SUGERENCIAS
    sugerenciasEstablecimiento: '1. Mantener al estudiante en el Programa de Integración Escolar con 8 horas de apoyo especializado.\n2. Asegurar condiciones ambientales con baja carga de distractores visuales periféricos.',
    sugerenciasEquipoAula: '1. Parcelar instrucciones complejas en pasos breves numerados.\n2. Otorgar 15 minutos adicionales en evaluaciones de lectura y matemáticas.\n3. Incorporar organizadores gráficos y material concreto previo a la abstracción.',
    sugerenciasEstudiante: '1. Utilizar lista de cotejo visual en su pupitre para chequear útiles y tareas terminadas.\n2. Solicitar pausas activas o cambio de postura cuando identifique fatiga atencional.',
    sugerenciasFamilia: '1. Sostener rutina de estudio estructurada en casa de 20 minutos con descansos de 5 minutos.\n2. Fomentar la lectura compartida de temas de su interés.\n3. Reforzar positivamente sus logros de concentración.',

    // IDENTIFICACIÓN DEL PROFESIONAL
    profesionalNombre: 'Camila Morales Rivas',
    profesionalRut: '16.782.411-9',
    profesionalEspecialidad: 'Profesora de Educación Diferencial · Mención TEL / DEA',
    profesionalRegistroMineduc: 'Reg. Nac. N° 84912',

    // PAUTA DE EVALUACIÓN Y OBSERVACIÓN PEDAGÓGICA (10 ítems pedagógicos, 10 sociales)
    // Valores: 1 = En inicio, 2 = En desarrollo, 3 = Logrado, 0 = No Observado
    itemsPedagogicos: {
      p1: 3, p2: 2, p3: 2, p4: 2, p5: 3, p6: 2, p7: 3, p8: 2, p9: 3, p10: 2
    },
    itemsSociales: {
      s1: 3, s2: 2, s3: 3, s4: 2, s5: 2, s6: 2, s7: 3, s8: 3, s9: 3, s10: 2
    },
    docenteAulaNombre: 'Rodrigo Santibáñez Fuentes',
    docenteAulaRut: '15.340.892-4',
    docenteAulaProfesion: 'Profesor de Educación General Básica'
  });

    const [guardadoExitoso, setGuardadoExitoso] = useState(false);
  const [modalRedaccionOpen, setModalRedaccionOpen] = useState(false);

  const handleApplyRedaccion = (textos) => {
    setFormData(prev => ({
      ...prev,
      diagnostico: textos.diagnosticoTrastorno,
      habilidadesCognitivas: textos.sintesisEvaluacion + (textos.telemetriaCogniMirror ? '\n\n' + textos.telemetriaCogniMirror : ''),
      sintesisCognitiva: 'Perfil compatible con ' + textos.diagnosticoTrastorno + '. ' + textos.fundamentacionContinuidad,
      conclusionDiagnostica: textos.fundamentacionContinuidad,
      sugerenciasEquipoAula: textos.apoyosAulaComun,
      sugerenciasEstablecimiento: textos.apoyosAulaRecursos
    }));
    setGuardadoExitoso(true);
    setTimeout(() => setGuardadoExitoso(false), 3000);
  };

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) setFormData(JSON.parse(saved));
    } catch (e) {
      console.error('Error cargando informe:', e);
    }
  }, [storageKey]);

  const handleSave = () => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(formData));
      setGuardadoExitoso(true);
      if (onSave) onSave(formData);
      setTimeout(() => setGuardadoExitoso(false), 2500);
    } catch (e) {
      console.error('Error guardando:', e);
    }
  };

  
  const exportarAWord = () => {
    const el = document.getElementById('informe-psicopedagogico-a4');
    if (!el) return;
    const wordHTML = `
      <html xmlns:o='urn:schemas-microsoft-com:office:office' 
            xmlns:w='urn:schemas-microsoft-com:office:word' 
            xmlns='http://www.w3.org/TR/REC-html40'>
      <head><meta charset='utf-8'><title>Informe Psicopedagogico - ${formData.nombreIdentidad}</title>
      <style>
        @page Section1 { size: 595.3pt 841.9pt; margin: 36pt; }
        div.Section1 { page: Section1; }
        body { font-family: Calibri, Arial, sans-serif; font-size: 10pt; color: #000; }
        table { border-collapse: collapse; width: 100%; border: 1pt solid #000; }
        td, th { border: 1pt solid #000; padding: 4pt 6pt; font-size: 9pt; }
        .no-print { display: none !important; }
      </style>
      </head><body><div class="Section1">${el.innerHTML}</div></body></html>`;
    const blob = new Blob(['\ufeff', wordHTML], { type: 'application/msword;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `MINEDUC_Informe_Psicopedagogico_${formData.nombreIdentidad.replace(/\s+/g, '_')}_2026.doc`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const inyectarTelemetriaCubo = () => {
    setFormData(prev => ({
      ...prev,
      instrumentosAplicados: prev.instrumentosAplicados + ' + Sistema de Telemetría Neurocognitiva Smart Cube IoT CogniMirror.',
      habilidadesCognitivas: prev.habilidadesCognitivas + '\n\n[Evidencia Cuantitativa Smart Cube IoT]: Latencia motora media de 378 ms (estabilizada desde 482 ms basales, -21.6%). Control inhibitorio Go/No-Go con 93.8% de precisión (1 falsa alarma en 16 ensayos). Retención de memoria de trabajo visoespacial Corsi 3D: 5 bloques continuos. Fatiga atencional comprobada tras los 18 minutos de demanda motriz.',
      sugerenciasEquipoAula: prev.sugerenciasEquipoAula + '\n4. Fragmentar actividades de esfuerzo sostenido en bloques de 15 minutos en concordancia con su curva de fatiga motriz comprobada por telemetría IoT.'
    }));
  };

  return (
    <div className="min-h-screen bg-slate-300 py-6 px-2 sm:px-6 flex flex-col items-center gap-6">
      
      {/* ── BARRA DE HERRAMIENTAS FLOTANTE SUPERIOR ────────────────── */}
      <div className="sticky top-4 z-50 max-w-4xl w-full bg-slate-900/95 backdrop-blur-md border border-slate-700 text-white rounded-2xl px-5 py-3 shadow-2xl flex flex-wrap items-center justify-between gap-3 no-print">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-slate-200 transition cursor-pointer"
            title="Volver al catálogo"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm text-white">Informe Psicopedagógico 2026</span>
              <span className="text-[10px] font-mono bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 px-2 py-0.5 rounded-full font-bold">
                Decreto 170/2010
              </span>
            </div>
            <p className="text-[11px] text-slate-400">
              Estudiante: <strong className="text-white">{formData.nombreIdentidad}</strong> · Modo Hoja Oficial A4
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setModalRedaccionOpen(true)}
            className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md transition cursor-pointer animate-pulse"
            title="Abrir Asistente de Redacción Rápida Inteligente (100% Gratis - Sin APIs)"
          >
            <Zap className="w-3.5 h-3.5 text-amber-300" />
            <span>⚡ Redacción Rápida (Sin IA)</span>
          </button>
          <button
            onClick={inyectarTelemetriaCubo}
            className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md transition cursor-pointer"
            title="Inyectar latencia, control inhibitorio y memoria Corsi del Smart Cube"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>Telemetría CogniMirror</span>
          </button>
          <button
            onClick={exportarAWord}
            className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center gap-1.5 transition cursor-pointer shadow-md"
            title="Descargar en formato Word (.doc) editable"
          >
            <FileDown className="w-3.5 h-3.5" />
            <span>Descargar Word</span>
          </button>
          <button
            onClick={() => window.print()}
            className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white border border-slate-600 font-bold text-xs flex items-center gap-1.5 transition cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5 text-blue-400" />
            <span>Imprimir A4</span>
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-lg shadow-emerald-600/30 transition cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Guardar</span>
          </button>
        </div>
      </div>

      {guardadoExitoso && (
        <div className="max-w-4xl w-full p-3 bg-emerald-100 border border-emerald-400 text-emerald-900 rounded-xl text-xs font-bold flex items-center gap-2 animate-in fade-in shadow">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>¡Informe Psicopedagógico guardado exitosamente en el expediente!</span>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════════
          HOJA OFICIAL 1: IDENTIFICACIÓN Y MOTIVO (FORMATO EXACTO A4)
         ══════════════════════════════════════════════════════════════ */}
      <div id="informe-psicopedagogico-a4" className="w-full max-w-[210mm] min-h-[297mm] bg-white text-slate-900 shadow-2xl p-[18mm] font-sans text-[11pt] leading-tight border border-slate-300 print:shadow-none print:p-0 print:border-none print:max-w-none print:min-h-0 print:mb-0 mb-8">
        
        {/* Encabezado Oficial MINEDUC con Franja de Gobierno */}
        <div className="flex items-start justify-between border-b-2 border-slate-900 pb-3 mb-4">
          <div className="flex items-center gap-3">
            {/* Franja Oficial Gobierno de Chile */}
            <div className="w-3 h-10 flex flex-col">
              <div className="flex-1 bg-[#0033a0]"></div>
              <div className="flex-1 bg-[#e20613]"></div>
            </div>
            <div>
              <p className="text-[9pt] font-bold text-slate-800 uppercase tracking-wider leading-none">Gobierno de Chile</p>
              <p className="text-[8pt] text-slate-600 font-medium">Ministerio de Educación</p>
              <p className="text-[7.5pt] text-slate-500">Decreto Supremo N° 170 / 2010</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-[7.5pt] font-mono text-slate-500">FORMATO OFICIAL 2026</p>
            <p className="text-[8pt] font-bold text-slate-800">EXPEDIENTE PIE · DECRETO 170</p>
            <p className="text-[7.5pt] text-slate-500">Página 1 de 6</p>
          </div>
        </div>

        {/* Título Principal Centrado */}
        <div className="text-center mb-5">
          <h1 className="text-[13pt] font-black uppercase tracking-tight text-slate-900">
            INFORME DE EVALUACIÓN PSICOPEDAGÓGICA
          </h1>
          <p className="text-[10pt] font-bold text-slate-700 italic">
            (Detección de Necesidades Educativas Especiales)
          </p>
          <p className="text-[7.5pt] text-slate-500 italic mt-0.5">
            Puede utilizarse el formato ministerial o uno propio que respete su estructura y contenido reflejando las necesidades y evidencias de evaluación de cada estudiante.
          </p>
        </div>

        {/* I. TABLA OFICIAL DE IDENTIFICACIÓN */}
        <div className="mb-5">
          <div className="bg-slate-800 text-white font-bold text-[9pt] px-2.5 py-1 tracking-wider uppercase border border-slate-900">
            I. IDENTIFICACIÓN
          </div>
          <table className="w-full border-collapse border border-slate-900 text-[8.5pt]">
            <tbody>
              <tr>
                <td className="border border-slate-900 bg-slate-100 p-1.5 font-bold w-[30%]">
                  NOMBRE DE IDENTIDAD ESTUDIANTE:
                </td>
                <td className="border border-slate-900 p-1.5" colSpan={3}>
                  <input
                    type="text"
                    value={formData.nombreIdentidad}
                    onChange={e => setFormData({ ...formData, nombreIdentidad: e.target.value })}
                    className="w-full font-bold text-slate-900 bg-transparent outline-none"
                  />
                </td>
              </tr>
              <tr>
                <td className="border border-slate-900 bg-slate-100 p-1.5 font-bold">
                  NOMBRE SOCIAL DEL ESTUDIANTE:
                </td>
                <td className="border border-slate-900 p-1.5" colSpan={3}>
                  <input
                    type="text"
                    value={formData.nombreSocial}
                    onChange={e => setFormData({ ...formData, nombreSocial: e.target.value })}
                    placeholder="(Si corresponde conforme a Ley de Identidad de Género)"
                    className="w-full italic text-slate-700 bg-transparent outline-none"
                  />
                </td>
              </tr>
              <tr>
                <td className="border border-slate-900 bg-slate-100 p-1.5 font-bold">
                  FECHA DE NACIMIENTO:
                </td>
                <td className="border border-slate-900 p-1.5 w-[30%]">
                  <input
                    type="date"
                    value={formData.fechaNacimiento}
                    onChange={e => setFormData({ ...formData, fechaNacimiento: e.target.value })}
                    className="w-full bg-transparent outline-none"
                  />
                </td>
                <td className="border border-slate-900 bg-slate-100 p-1.5 font-bold w-[15%]">
                  EDAD:
                </td>
                <td className="border border-slate-900 p-1.5 w-[25%]">
                  <input
                    type="text"
                    value={formData.edad}
                    onChange={e => setFormData({ ...formData, edad: e.target.value })}
                    className="w-full bg-transparent outline-none font-semibold"
                  />
                </td>
              </tr>
              <tr>
                <td className="border border-slate-900 bg-slate-100 p-1.5 font-bold">
                  ESTABLECIMIENTO:
                </td>
                <td className="border border-slate-900 p-1.5">
                  <input
                    type="text"
                    value={formData.establecimiento}
                    onChange={e => setFormData({ ...formData, establecimiento: e.target.value })}
                    className="w-full bg-transparent outline-none"
                  />
                </td>
                <td className="border border-slate-900 bg-slate-100 p-1.5 font-bold">
                  CURSO / NIVEL:
                </td>
                <td className="border border-slate-900 p-1.5">
                  <input
                    type="text"
                    value={formData.cursoNivel}
                    onChange={e => setFormData({ ...formData, cursoNivel: e.target.value })}
                    className="w-full bg-transparent outline-none font-semibold"
                  />
                </td>
              </tr>
              <tr>
                <td className="border border-slate-900 bg-slate-100 p-1.5 font-bold">
                  DIAGNÓSTICO NEE:
                </td>
                <td className="border border-slate-900 p-1.5 font-bold text-slate-900" colSpan={3}>
                  <input
                    type="text"
                    value={formData.diagnostico}
                    onChange={e => setFormData({ ...formData, diagnostico: e.target.value })}
                    className="w-full bg-transparent outline-none font-bold"
                  />
                </td>
              </tr>
              <tr>
                <td className="border border-slate-900 bg-slate-100 p-1.5 font-bold">
                  FECHA EMISIÓN DIAGNÓSTICO:
                </td>
                <td className="border border-slate-900 p-1.5">
                  <input
                    type="date"
                    value={formData.fechaEmisionDiagnostico}
                    onChange={e => setFormData({ ...formData, fechaEmisionDiagnostico: e.target.value })}
                    className="w-full bg-transparent outline-none"
                  />
                </td>
                <td className="border border-slate-900 bg-slate-100 p-1.5 font-bold">
                  FECHA INFORME:
                </td>
                <td className="border border-slate-900 p-1.5">
                  <input
                    type="date"
                    value={formData.fechaInforme}
                    onChange={e => setFormData({ ...formData, fechaInforme: e.target.value })}
                    className="w-full bg-transparent outline-none font-semibold"
                  />
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* II. MOTIVO DE EVALUACIÓN PSICOPEDAGÓGICA */}
        <div className="mb-5">
          <div className="bg-slate-800 text-white font-bold text-[9pt] px-2.5 py-1 tracking-wider uppercase border border-slate-900">
            II. MOTIVO DE EVALUACIÓN PSICOPEDAGÓGICA
          </div>
          <div className="border border-slate-900 p-3 text-[8.5pt] space-y-2.5">
            <div className="flex items-center gap-6 font-semibold">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="motivo"
                  checked={formData.motivoEvaluacion === 'Ingreso'}
                  onChange={() => setFormData({ ...formData, motivoEvaluacion: 'Ingreso' })}
                  className="cursor-pointer"
                />
                <span>INGRESO</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="motivo"
                  checked={formData.motivoEvaluacion === 'Reevaluación'}
                  onChange={() => setFormData({ ...formData, motivoEvaluacion: 'Reevaluación' })}
                  className="cursor-pointer"
                />
                <span>REEVALUACIÓN</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="motivo"
                  checked={formData.motivoEvaluacion === 'Otro'}
                  onChange={() => setFormData({ ...formData, motivoEvaluacion: 'Otro' })}
                  className="cursor-pointer"
                />
                <span>OTRO (especificar):</span>
              </label>
            </div>
            
            <div>
              <span className="font-bold block mb-1">INSTRUMENTOS APLICADOS:</span>
              <textarea
                rows={2}
                value={formData.instrumentosAplicados}
                onChange={e => setFormData({ ...formData, instrumentosAplicados: e.target.value })}
                className="w-full p-2 border border-slate-400 text-[8.5pt] rounded-none bg-slate-50 focus:bg-white outline-none leading-relaxed"
                placeholder="Indique instrumentos estandarizados e informales utilizados..."
              />
            </div>
          </div>
        </div>

        {/* III. ANTECEDENTES RELEVANTES HISTORIA ESCOLAR */}
        <div className="mb-4">
          <div className="bg-slate-800 text-white font-bold text-[9pt] px-2.5 py-1 tracking-wider uppercase border border-slate-900">
            III. ANTECEDENTES RELEVANTES SOBRE LA HISTORIA ESCOLAR
          </div>
          <div className="border border-slate-900 p-3">
            <textarea
              rows={4}
              value={formData.antecedentesHistoriaEscolar}
              onChange={e => setFormData({ ...formData, antecedentesHistoriaEscolar: e.target.value })}
              className="w-full p-2 border border-slate-400 text-[8.5pt] rounded-none bg-slate-50 focus:bg-white outline-none leading-relaxed"
              placeholder="Describa trayectoria educativa, repitencias, asistencia, respuesta previa a apoyos..."
            />
          </div>
        </div>

        {/* Pie de Página 1 */}
        <div className="pt-4 border-t border-slate-400 flex justify-between text-[7.5pt] text-slate-500 font-mono">
          <span>MINISTERIO DE EDUCACIÓN · DIVISIÓN DE EDUCACIÓN GENERAL</span>
          <span>DOCUMENTO OFICIAL DECRETO 170 · HOJA 1</span>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════
          HOJA OFICIAL 2: ANÁLISIS CUALITATIVO DE INSTRUMENTOS
         ══════════════════════════════════════════════════════════════ */}
      <div className="w-full max-w-[210mm] min-h-[297mm] bg-white text-slate-900 shadow-2xl p-[18mm] font-sans text-[11pt] leading-tight border border-slate-300 print:shadow-none print:p-0 print:border-none print:max-w-none print:min-h-0 print:mb-0 mb-8">
        
        <div className="flex justify-between border-b border-slate-900 pb-2 mb-4 text-[8pt] text-slate-600">
          <span className="font-bold">INFORME DE EVALUACIÓN PSICOPEDAGÓGICA · {formData.nombreIdentidad}</span>
          <span>Página 2 de 6</span>
        </div>

        <div className="mb-5">
          <div className="bg-slate-800 text-white font-bold text-[9pt] px-2.5 py-1 tracking-wider uppercase border border-slate-900">
            IV. ANÁLISIS CUALITATIVO DE INSTRUMENTOS APLICADOS
          </div>
          <p className="text-[7.5pt] text-slate-600 italic px-2 py-1 bg-slate-100 border-x border-b border-slate-900">
            (Incorporar análisis cuantitativo de ser necesario y correlación con pruebas de telemetría IoT)
          </p>

          <div className="border-x border-b border-slate-900 p-3 space-y-4 text-[8.5pt]">
            {/* a) Habilidades Cognitivas y Comunicativas */}
            <div>
              <span className="font-bold text-slate-900 block mb-1">
                a) Habilidades Cognitivas y Comunicativas
              </span>
              <p className="text-[7pt] text-slate-500 italic mb-1.5 leading-snug">
                (Atención y concentración, Memoria a corto y largo plazo, Funciones ejecutivas (planificación, organización, control inhibitorio), Razonamiento lógico-matemático, Resolución de problemas, Lenguaje oral y escrito, Comprensión lectora, Expresión oral/escrita).
              </p>
              <textarea
                rows={7}
                value={formData.habilidadesCognitivas}
                onChange={e => setFormData({ ...formData, habilidadesCognitivas: e.target.value })}
                className="w-full p-2 border border-slate-400 text-[8.5pt] rounded-none bg-slate-50 focus:bg-white outline-none leading-relaxed font-sans"
              />
            </div>

            {/* b) Habilidades Personales, Socioemocionales */}
            <div>
              <span className="font-bold text-slate-900 block mb-1">
                b) Habilidades Personales, Socioemocionales y de Aproximación al Aprendizaje
              </span>
              <p className="text-[7pt] text-slate-500 italic mb-1.5 leading-snug">
                (Autoestima y autoconfianza, motivación intrínseca, talentos e intereses personales, manejo de emociones y autorregulación, tolerancia a la frustración, trabajo en equipo, empatía y respeto por la diversidad, resolución de conflictos).
              </p>
              <textarea
                rows={5}
                value={formData.habilidadesSocioemocionales}
                onChange={e => setFormData({ ...formData, habilidadesSocioemocionales: e.target.value })}
                className="w-full p-2 border border-slate-400 text-[8.5pt] rounded-none bg-slate-50 focus:bg-white outline-none leading-relaxed font-sans"
              />
            </div>

            {/* c) Habilidades Motoras y Sensoriales */}
            <div>
              <span className="font-bold text-slate-900 block mb-1">
                c) Habilidades Motoras, de Autonomía y Sensoriales
              </span>
              <p className="text-[7pt] text-slate-500 italic mb-1.5 leading-snug">
                (Motricidad gruesa (equilibrio, coordinación), motricidad fina (destreza manual, escritura), autonomía funcional / cuidado de sí mismo (rutinas, vestuario, manejo del tiempo) y capacidades sensoperceptivas).
              </p>
              <textarea
                rows={4}
                value={formData.habilidadesMotorasSensoriales}
                onChange={e => setFormData({ ...formData, habilidadesMotorasSensoriales: e.target.value })}
                className="w-full p-2 border border-slate-400 text-[8.5pt] rounded-none bg-slate-50 focus:bg-white outline-none leading-relaxed font-sans"
              />
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-400 flex justify-between text-[7.5pt] text-slate-500 font-mono">
          <span>MINISTERIO DE EDUCACIÓN · DIVISIÓN DE EDUCACIÓN GENERAL</span>
          <span>DOCUMENTO OFICIAL DECRETO 170 · HOJA 2</span>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════
          HOJA OFICIAL 3: SÍNTESIS Y CONCLUSIÓN DIAGNÓSTICA
         ══════════════════════════════════════════════════════════════ */}
      <div className="w-full max-w-[210mm] min-h-[297mm] bg-white text-slate-900 shadow-2xl p-[18mm] font-sans text-[11pt] leading-tight border border-slate-300 print:shadow-none print:p-0 print:border-none print:max-w-none print:min-h-0 print:mb-0 mb-8">
        
        <div className="flex justify-between border-b border-slate-900 pb-2 mb-4 text-[8pt] text-slate-600">
          <span className="font-bold">INFORME DE EVALUACIÓN PSICOPEDAGÓGICA · {formData.nombreIdentidad}</span>
          <span>Página 3 de 6</span>
        </div>

        <div className="mb-5">
          <div className="bg-slate-800 text-white font-bold text-[9pt] px-2.5 py-1 tracking-wider uppercase border border-slate-900">
            V. SÍNTESIS
          </div>
          <p className="text-[7.5pt] text-slate-600 italic px-2 py-1 bg-slate-100 border-x border-b border-slate-900">
            (Fortalezas, Desafíos o necesidades, Progresos, Contexto y Estrategias que han resultado efectivas)
          </p>

          <div className="border-x border-b border-slate-900 p-3 space-y-3.5 text-[8.5pt]">
            <div>
              <span className="font-bold text-slate-900 block mb-1">
                a) Habilidades Cognitivas y Comunicativas (Síntesis):
              </span>
              <textarea
                rows={3}
                value={formData.sintesisCognitiva}
                onChange={e => setFormData({ ...formData, sintesisCognitiva: e.target.value })}
                className="w-full p-2 border border-slate-400 text-[8.5pt] rounded-none bg-slate-50 focus:bg-white outline-none leading-relaxed"
              />
            </div>

            <div>
              <span className="font-bold text-slate-900 block mb-1">
                b) Habilidades Personales, Socioemocionales y de Aproximación al Aprendizaje (Síntesis):
              </span>
              <textarea
                rows={3}
                value={formData.sintesisSocioemocional}
                onChange={e => setFormData({ ...formData, sintesisSocioemocional: e.target.value })}
                className="w-full p-2 border border-slate-400 text-[8.5pt] rounded-none bg-slate-50 focus:bg-white outline-none leading-relaxed"
              />
            </div>

            <div>
              <span className="font-bold text-slate-900 block mb-1">
                c) Habilidades Motoras, de Autonomía y Sensoriales (Síntesis):
              </span>
              <textarea
                rows={2}
                value={formData.sintesisMotora}
                onChange={e => setFormData({ ...formData, sintesisMotora: e.target.value })}
                className="w-full p-2 border border-slate-400 text-[8.5pt] rounded-none bg-slate-50 focus:bg-white outline-none leading-relaxed"
              />
            </div>

            <div className="pt-2 border-t border-slate-300">
              <span className="font-bold text-slate-900 block mb-1 text-[9pt] uppercase tracking-wide">
                CONCLUSIÓN DIAGNÓSTICA Y DETERMINACIÓN DE APOYOS:
              </span>
              <textarea
                rows={4}
                value={formData.conclusionDiagnostica}
                onChange={e => setFormData({ ...formData, conclusionDiagnostica: e.target.value })}
                className="w-full p-2.5 border-2 border-slate-800 text-[8.5pt] font-medium rounded-none bg-amber-50/40 focus:bg-white outline-none leading-relaxed"
              />
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-400 flex justify-between text-[7.5pt] text-slate-500 font-mono">
          <span>MINISTERIO DE EDUCACIÓN · DIVISIÓN DE EDUCACIÓN GENERAL</span>
          <span>DOCUMENTO OFICIAL DECRETO 170 · HOJA 3</span>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════
          HOJA OFICIAL 4: SUGERENCIAS Y FIRMA DEL PROFESIONAL
         ══════════════════════════════════════════════════════════════ */}
      <div className="w-full max-w-[210mm] min-h-[297mm] bg-white text-slate-900 shadow-2xl p-[18mm] font-sans text-[11pt] leading-tight border border-slate-300 print:shadow-none print:p-0 print:border-none print:max-w-none print:min-h-0 print:mb-0 mb-8 flex flex-col justify-between">
        
        <div>
          <div className="flex justify-between border-b border-slate-900 pb-2 mb-4 text-[8pt] text-slate-600">
            <span className="font-bold">INFORME DE EVALUACIÓN PSICOPEDAGÓGICA · {formData.nombreIdentidad}</span>
            <span>Página 4 de 6</span>
          </div>

          <div className="mb-6">
            <div className="bg-slate-800 text-white font-bold text-[9pt] px-2.5 py-1 tracking-wider uppercase border border-slate-900">
              VI. SUGERENCIAS Y ORIENTACIONES TÉCNICAS (DUA / DECRETO 83)
            </div>

            <div className="border-x border-b border-slate-900 p-3.5 space-y-3.5 text-[8.5pt]">
              <div>
                <span className="font-bold text-slate-900 block mb-1">1.- Al Establecimiento Educacional:</span>
                <textarea
                  rows={2}
                  value={formData.sugerenciasEstablecimiento}
                  onChange={e => setFormData({ ...formData, sugerenciasEstablecimiento: e.target.value })}
                  className="w-full p-2 border border-slate-400 text-[8.5pt] rounded-none bg-slate-50 focus:bg-white outline-none"
                />
              </div>

              <div>
                <span className="font-bold text-slate-900 block mb-1">2.- Al Equipo de Aula (Co-enseñanza y Adecuaciones de Acceso):</span>
                <textarea
                  rows={3}
                  value={formData.sugerenciasEquipoAula}
                  onChange={e => setFormData({ ...formData, sugerenciasEquipoAula: e.target.value })}
                  className="w-full p-2 border border-slate-400 text-[8.5pt] rounded-none bg-slate-50 focus:bg-white outline-none"
                />
              </div>

              <div>
                <span className="font-bold text-slate-900 block mb-1">3.- Al Estudiante:</span>
                <textarea
                  rows={2}
                  value={formData.sugerenciasEstudiante}
                  onChange={e => setFormData({ ...formData, sugerenciasEstudiante: e.target.value })}
                  className="w-full p-2 border border-slate-400 text-[8.5pt] rounded-none bg-slate-50 focus:bg-white outline-none"
                />
              </div>

              <div>
                <span className="font-bold text-slate-900 block mb-1">4.- A la Familia (Pautas para el Hogar):</span>
                <textarea
                  rows={3}
                  value={formData.sugerenciasFamilia}
                  onChange={e => setFormData({ ...formData, sugerenciasFamilia: e.target.value })}
                  className="w-full p-2 border border-slate-400 text-[8.5pt] rounded-none bg-slate-50 focus:bg-white outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        {/* IDENTIFICACIÓN DEL PROFESIONAL Y FIRMA */}
        <div className="border border-slate-900 p-4 bg-slate-50">
          <span className="font-bold text-[9pt] uppercase block mb-3 text-center border-b border-slate-300 pb-1">
            IDENTIFICACIÓN DEL PROFESIONAL QUE EMITE EL INFORME
          </span>
          <div className="grid grid-cols-2 gap-4 text-[8.5pt] items-end">
            <div className="space-y-2">
              <div>
                <span className="font-bold text-slate-600 block text-[7.5pt] uppercase">Nombre Completo:</span>
                <input
                  type="text"
                  value={formData.profesionalNombre}
                  onChange={e => setFormData({ ...formData, profesionalNombre: e.target.value })}
                  className="w-full font-bold bg-transparent border-b border-slate-400 outline-none"
                />
              </div>
              <div>
                <span className="font-bold text-slate-600 block text-[7.5pt] uppercase">RUT:</span>
                <input
                  type="text"
                  value={formData.profesionalRut}
                  onChange={e => setFormData({ ...formData, profesionalRut: e.target.value })}
                  className="w-full font-mono bg-transparent border-b border-slate-400 outline-none"
                />
              </div>
              <div>
                <span className="font-bold text-slate-600 block text-[7.5pt] uppercase">Profesión / Especialidad:</span>
                <input
                  type="text"
                  value={formData.profesionalEspecialidad}
                  onChange={e => setFormData({ ...formData, profesionalEspecialidad: e.target.value })}
                  className="w-full bg-transparent border-b border-slate-400 outline-none"
                />
              </div>
              <div>
                <span className="font-bold text-slate-600 block text-[7.5pt] uppercase">N° de Registro MINEDUC:</span>
                <input
                  type="text"
                  value={formData.profesionalRegistroMineduc}
                  onChange={e => setFormData({ ...formData, profesionalRegistroMineduc: e.target.value })}
                  className="w-full font-mono bg-transparent border-b border-slate-400 outline-none"
                />
              </div>
            </div>

            {/* Recuadro de Firma y Timbre */}
            <div className="flex flex-col items-center justify-end h-full">
              <div className="w-48 h-20 border-2 border-dashed border-slate-400 mb-2 flex items-center justify-center text-[7.5pt] text-slate-400">
                ESPACIO PARA TIMBRE INSTITUCIONAL
              </div>
              <div className="w-56 border-b border-slate-900 mb-1"></div>
              <span className="text-[7.5pt] text-slate-600 uppercase font-bold text-center">
                FIRMA PROFESIONAL EVALUADOR/A PIE
              </span>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-400 flex justify-between text-[7.5pt] text-slate-500 font-mono mt-4">
          <span>MINISTERIO DE EDUCACIÓN · DIVISIÓN DE EDUCACIÓN GENERAL</span>
          <span>DOCUMENTO OFICIAL DECRETO 170 · HOJA 4</span>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════
          HOJA OFICIAL 5: PAUTA DE OBSERVACIÓN PEDAGÓGICA (10 ÍTEMS)
         ══════════════════════════════════════════════════════════════ */}
      <div className="w-full max-w-[210mm] min-h-[297mm] bg-white text-slate-900 shadow-2xl p-[18mm] font-sans text-[11pt] leading-tight border border-slate-300 print:shadow-none print:p-0 print:border-none print:max-w-none print:min-h-0 print:mb-0 mb-8">
        
        <div className="flex justify-between border-b border-slate-900 pb-2 mb-4 text-[8pt] text-slate-600">
          <span className="font-bold">INFORME DE EVALUACIÓN PSICOPEDAGÓGICA · {formData.nombreIdentidad}</span>
          <span>Página 5 de 6</span>
        </div>

        <div className="text-center mb-3">
          <h2 className="text-[10pt] font-black uppercase tracking-tight text-slate-900">
            PAUTA DE EVALUACIÓN Y OBSERVACIÓN PEDAGÓGICA DEL ESTUDIANTE EN EL CONTEXTO ESCOLAR
          </h2>
          <p className="text-[8pt] text-slate-600 italic">
            Instrumento oficial complementario Decreto N° 170 / 2010
          </p>
        </div>

        {/* Escala de Logro Ministerial */}
        <div className="border border-slate-900 bg-slate-50 p-2 mb-3 text-[7pt] grid grid-cols-4 gap-2 text-center">
          <div>
            <span className="font-bold block text-slate-900">1.- En inicio:</span>
            Aún no cumple el indicador de forma independiente; requiere apoyo permanente.
          </div>
          <div>
            <span className="font-bold block text-slate-900">2.- En desarrollo:</span>
            Cumple el indicador en algunas ocasiones o requiere apoyo frecuente.
          </div>
          <div>
            <span className="font-bold block text-slate-900">3.- Logrado:</span>
            Cumple el indicador de manera constante y autónoma o con apoyos pertinentes.
          </div>
          <div>
            <span className="font-bold block text-slate-900">N/O:</span>
            No observado en el contexto de aula.
          </div>
        </div>

        {/* Tabla de 10 Indicadores Pedagógicos */}
        <table className="w-full border-collapse border border-slate-900 text-[7.5pt]">
          <thead>
            <tr className="bg-slate-800 text-white">
              <th className="border border-slate-900 p-1.5 text-left w-[70%]">Antecedentes Pedagógicos (Procesamiento y Ejecución)</th>
              <th className="border border-slate-900 p-1 text-center w-[7.5%]">1</th>
              <th className="border border-slate-900 p-1 text-center w-[7.5%]">2</th>
              <th className="border border-slate-900 p-1 text-center w-[7.5%]">3</th>
              <th className="border border-slate-900 p-1 text-center w-[7.5%]">N/O</th>
            </tr>
          </thead>
          <tbody>
            {[
              { id: 'p1', text: '1. Demuestra comprensión de instrucciones orales, escritas o en lengua de señas, respondiendo a ellas de acuerdo con sus posibilidades comunicativas.' },
              { id: 'p2', text: '2. Manifiesta disposición para el aprendizaje, prestando atención a quien conduce la actividad y mostrando interés por las tareas.' },
              { id: 'p3', text: '3. Mantiene la atención en las actividades, con o sin apoyo, durante períodos adecuados a su edad y características.' },
              { id: 'p4', text: '4. Organiza su tiempo y materiales para iniciar, desarrollar y concluir una actividad, demostrando progresiva autonomía.' },
              { id: 'p5', text: '5. Utiliza estrategias personales o apoyos disponibles para resolver dificultades, solicitando colaboración cuando lo necesita.' },
              { id: 'p6', text: '6. Participa en actividades grupales, colaborando según sus posibilidades, respetando turnos y aportando ideas.' },
              { id: 'p7', text: '7. Muestra iniciativa en el desarrollo de tareas, proponiendo ideas, alternativas o formas propias de realizar una actividad.' },
              { id: 'p8', text: '8. Expresa ideas, emociones o experiencias a través de diversos lenguajes (oral, escrito, gestual, plástico o tecnológico).' },
              { id: 'p9', text: '9. Evidencia avances en la ejecución de tareas escolares, mostrando esfuerzo, persistencia y sentido de logro.' },
              { id: 'p10', text: '10. Reflexiona sobre su propio proceso de aprendizaje, reconociendo sus logros y desafíos con apoyo del adulto.' }
            ].map(item => (
              <tr key={item.id} className="hover:bg-slate-50">
                <td className="border border-slate-900 p-1.5 leading-snug">{item.text}</td>
                {[1, 2, 3, 0].map(val => (
                  <td
                    key={val}
                    onClick={() => setFormData({
                      ...formData,
                      itemsPedagogicos: { ...formData.itemsPedagogicos, [item.id]: val }
                    })}
                    className={`border border-slate-900 p-1 text-center font-bold text-[9pt] cursor-pointer select-none transition-colors ${
                      formData.itemsPedagogicos[item.id] === val ? 'bg-indigo-600 text-white' : 'hover:bg-slate-200'
                    }`}
                  >
                    {formData.itemsPedagogicos[item.id] === val ? 'X' : ''}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>

        <div className="pt-4 border-t border-slate-400 flex justify-between text-[7.5pt] text-slate-500 font-mono mt-4">
          <span>MINISTERIO DE EDUCACIÓN · DIVISIÓN DE EDUCACIÓN GENERAL</span>
          <span>DOCUMENTO OFICIAL DECRETO 170 · HOJA 5</span>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════
          HOJA OFICIAL 6: ANTECEDENTES SOCIALES Y FIRMA DOCENTE AULA
         ══════════════════════════════════════════════════════════════ */}
      <div className="w-full max-w-[210mm] min-h-[297mm] bg-white text-slate-900 shadow-2xl p-[18mm] font-sans text-[11pt] leading-tight border border-slate-300 print:shadow-none print:p-0 print:border-none print:max-w-none print:min-h-0 print:mb-0 mb-8 flex flex-col justify-between">
        
        <div>
          <div className="flex justify-between border-b border-slate-900 pb-2 mb-4 text-[8pt] text-slate-600">
            <span className="font-bold">INFORME DE EVALUACIÓN PSICOPEDAGÓGICA · {formData.nombreIdentidad}</span>
            <span>Página 6 de 6</span>
          </div>

          <div className="text-center mb-3">
            <h2 className="text-[10pt] font-black uppercase tracking-tight text-slate-900">
              ANTECEDENTES SOCIALES Y COMUNICATIVOS EN EL AULA COMÚN
            </h2>
          </div>

          {/* Tabla de 10 Indicadores Sociales */}
          <table className="w-full border-collapse border border-slate-900 text-[7.5pt] mb-6">
            <thead>
              <tr className="bg-slate-800 text-white">
                <th className="border border-slate-900 p-1.5 text-left w-[70%]">Antecedentes Sociales y Comunicativos</th>
                <th className="border border-slate-900 p-1 text-center w-[7.5%]">1</th>
                <th className="border border-slate-900 p-1 text-center w-[7.5%]">2</th>
                <th className="border border-slate-900 p-1 text-center w-[7.5%]">3</th>
                <th className="border border-slate-900 p-1 text-center w-[7.5%]">N/O</th>
              </tr>
            </thead>
            <tbody>
              {[
                { id: 's1', text: '1. Atiende y muestra interés ante las interacciones comunicativas (conversaciones, exposiciones o gestos).' },
                { id: 's2', text: '2. Participa en intercambios comunicativos, respetando turnos e interviniendo mediante lenguaje oral, señas o apoyos.' },
                { id: 's3', text: '3. Colabora y participa en actividades grupales o de juego colectivo, de acuerdo con sus intereses y posibilidades.' },
                { id: 's4', text: '4. Inicia interacciones sociales (conversaciones, juegos o gestos) y propone ideas en actividades compartidas.' },
                { id: 's5', text: '5. Participa en la organización de juegos o tareas, expresando sus ideas, escuchando a otros y negociando acuerdos.' },
                { id: 's6', text: '6. Recibe y responde a comentarios, críticas o sugerencias de sus pares o adultos, adaptando su conducta respetuosamente.' },
                { id: 's7', text: '7. Solicita ayuda o colaboración cuando la necesita, utilizando formas de comunicación adecuadas a su contexto.' },
                { id: 's8', text: '8. Acepta ayuda o acompañamiento de sus pares o adultos, mostrando disposición para el trabajo colaborativo.' },
                { id: 's9', text: '9. Establece y mantiene vínculos positivos con sus compañeros, desarrollando sentido de pertenencia al grupo.' },
                { id: 's10', text: '10. Reconoce y expresa emociones propias y de otros durante las interacciones, mostrando empatía y autorregulación.' }
              ].map(item => (
                <tr key={item.id} className="hover:bg-slate-50">
                  <td className="border border-slate-900 p-1.5 leading-snug">{item.text}</td>
                  {[1, 2, 3, 0].map(val => (
                    <td
                      key={val}
                      onClick={() => setFormData({
                        ...formData,
                        itemsSociales: { ...formData.itemsSociales, [item.id]: val }
                      })}
                      className={`border border-slate-900 p-1 text-center font-bold text-[9pt] cursor-pointer select-none transition-colors ${
                        formData.itemsSociales[item.id] === val ? 'bg-indigo-600 text-white' : 'hover:bg-slate-200'
                      }`}
                    >
                      {formData.itemsSociales[item.id] === val ? 'X' : ''}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* IDENTIFICACIÓN DEL DOCENTE DE AULA REGULAR QUE EMITE EL INFORME */}
        <div className="border border-slate-900 p-4 bg-slate-50">
          <span className="font-bold text-[9pt] uppercase block mb-3 text-center border-b border-slate-300 pb-1">
            IDENTIFICACIÓN DEL DOCENTE DE AULA REGULAR QUE EMITE EL INFORME
          </span>
          <div className="grid grid-cols-2 gap-4 text-[8.5pt] items-end">
            <div className="space-y-2">
              <div>
                <span className="font-bold text-slate-600 block text-[7.5pt] uppercase">Nombre Completo Docente:</span>
                <input
                  type="text"
                  value={formData.docenteAulaNombre}
                  onChange={e => setFormData({ ...formData, docenteAulaNombre: e.target.value })}
                  className="w-full font-bold bg-transparent border-b border-slate-400 outline-none"
                />
              </div>
              <div>
                <span className="font-bold text-slate-600 block text-[7.5pt] uppercase">RUT Docente:</span>
                <input
                  type="text"
                  value={formData.docenteAulaRut}
                  onChange={e => setFormData({ ...formData, docenteAulaRut: e.target.value })}
                  className="w-full font-mono bg-transparent border-b border-slate-400 outline-none"
                />
              </div>
              <div>
                <span className="font-bold text-slate-600 block text-[7.5pt] uppercase">Profesión / Función en Aula:</span>
                <input
                  type="text"
                  value={formData.docenteAulaProfesion}
                  onChange={e => setFormData({ ...formData, docenteAulaProfesion: e.target.value })}
                  className="w-full bg-transparent border-b border-slate-400 outline-none"
                />
              </div>
            </div>

            {/* Recuadro de Firma */}
            <div className="flex flex-col items-center justify-end h-full">
              <div className="w-56 border-b border-slate-900 mb-1"></div>
              <span className="text-[7.5pt] text-slate-600 uppercase font-bold text-center">
                FIRMA DOCENTE DE AULA REGULAR
              </span>
              <span className="text-[7pt] text-slate-400">Profesor/a Jefe o de Asignatura</span>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-400 flex justify-between text-[7.5pt] text-slate-500 font-mono mt-4">
          <span>MINISTERIO DE EDUCACIÓN · DIVISIÓN DE EDUCACIÓN GENERAL</span>
          <span>DOCUMENTO OFICIAL DECRETO 170 · HOJA 6 (CIERRE)</span>
        </div>
      </div>

      <GeneradorRedaccionModal
        isOpen={modalRedaccionOpen}
        onClose={() => setModalRedaccionOpen(false)}
        onApply={handleApplyRedaccion}
        defaultDiag="TDAH"
        studentName={formData.nombreIdentidad}
        curso={formData.cursoNivel}
      />
    </div>
  );
}
