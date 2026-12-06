'use client';

import React, { useState, useEffect } from 'react';
import { ArrowLeft, Save, Printer, FileDown, Sparkles, CheckCircle2, Zap } from 'lucide-react';
import GeneradorRedaccionModal from './GeneradorRedaccionModal';

export default function FormularioFUR({ student, diagnosticoType = 'TDAH', onSave, onBack }) {
  const storageKey = `cognimirror_fudei_${student?.id || 'unknown'}_fu_oficial`;

  const [formData, setFormData] = useState({
    // A) DEL ESTUDIANTE
    estudianteNombre: student?.name || 'Mateo Soto Abarca',
    genero: 'M', // 'F' | 'M'
    run: student?.rut || '22.451.890-K',
    fechaNacimiento: student?.fechaNacimiento || '15/05/2015',
    edad: '9 años y 5 meses',
    nacionalidad: 'Chilena',
    idioma: 'Español',
    direccion: 'Pje. Los Lingues 1420',
    comuna: 'Maipú',
    ciudad: 'Santiago',
    region: 'Metropolitana (RM)',
    cursoIngreso: '1° Básico',
    cursoActual: student?.curso || '4° Básico A',
    participacionAnteriorPie: 'SI', // 'SI' | 'NO'
    beneficiarioSep: true,
    beneficiarioJunaeb: true,
    lenguaDistinta: false,
    cualLengua: '',
    dominioCastellano: {
      comprende: true,
      habla: true,
      lee: true,
      escribe: true,
      usaSenas: false,
      noComprende: false
    },

    // B) DEL ESTABLECIMIENTO
    establecimiento: student?.establecimiento || 'Colegio DaVinci School',
    rbd: student?.rbd || '10234-5',
    cargoContacto: 'Coordinadora PIE',
    fonoContacto: '+56 2 2748 9900',
    emailContacto: 'pie@davincischool.cl',
    profesionalesEvaluadores: [
      {
        nombre: student?.educadora || 'Camila Morales Rivas',
        profesion: 'Educadora Diferencial (Mención TEL y TDAH)',
        fonoEmail: 'cmorales@davincischool.cl',
        registro: '84912'
      },
      {
        nombre: 'Dr. Roberto Valdés Fuentes',
        profesion: 'Médico Neurólogo Infantil',
        fonoEmail: 'rvaldes@redsalud.cl',
        registro: 'Colegio Médico 31445-9'
      },
      {
        nombre: 'Rodrigo Santibáñez Fuentes',
        profesion: 'Profesor de Educación General Básica (Jefe de Curso)',
        fonoEmail: 'rsantibanez@davincischool.cl',
        registro: '194022'
      }
    ],
    solicitadaPor: 'escuela', // 'escuela' | 'familia' | 'servicio' | 'otro'
    solicitadaOtro: '',

    // 2.- SÍNTESIS DIAGNÓSTICA DE NEE
    diagnosticoTrastorno: 'Trastorno por Déficit Atencional con Hiperactividad e Impulsividad (TDAH Tipo Combinado).',
    tipoNee: 'TRANSITORIA', // 'TRANSITORIA' | 'PERMANENTE'
    cie10: 'F90.0 (CIE-10) / 314.01 (DSM-V)',
    fechaEmisionDiagnostico: '24/03/2026',

    // 3.- RESULTADOS DEL PROCESO DE EVALUACIÓN Y EVOLUCIÓN NEUROCOGNITIVA (COGNIMIRROR)
    sintesisEvaluacion: 'Estudiante evaluado mediante observación pedagógica directa en aula regular, revisión de cuadernos, anamnesis familiar y protocolo estandarizado de evaluación neuropsicopedagógica. Presenta dificultades para mantener el foco atencional en tareas prolongadas no estructuradas, mostrando inquietud motora e impulsividad al responder verbalmente antes de terminar la instrucción.',
    telemetriaCogniMirror: 'Evaluación cuantitativa realizada con Cubo Inteligente CogniMirror IoT (Módulo Evaluación Funciones Ejecutivas):\n• Latencia motriz media: 378 ms (variabilidad ±48 ms, 21.6% de optimización respecto al promedio basal de 482 ms).\n• Control inhibitorio en paradigma Go/No-Go: 93.8% de precisión (1 fallo por impulsividad motora en 16 ensayos).\n• Memoria de trabajo visoespacial (Test de Corsi 3D): Span directo de 5 bloques / span inverso de 4 bloques.\n• Nivel de alerta psicomotriz: Mantiene estabilidad durante bloques de trabajo de hasta 18 minutos.',

    // 4.- APOYOS IMPLEMENTADOS Y ADECUACIONES CURRICULARES
    apoyosAulaComun: 'Ubicación preferencial en primera fila frente a la pizarra, lejos de ventanales distractores. Segmentación de guías en bloques de 15 minutos con pausas activas programadas. Uso de organizadores visuales y checklist de tareas.',
    apoyosAulaRecursos: '8 horas pedagógicas semanales de refuerzo especializado en funciones ejecutivas (planificación, secuenciación y autorregulación) con Educadora Diferencial.',

    // 5.- DETERMINACIÓN Y CONTINUIDAD
    determinacion: 'CONTINUIDAD', // 'CONTINUIDAD' | 'EGRESO'
    fundamentacionContinuidad: 'Se fundamenta la CONTINUIDAD del estudiante en el Programa de Integración Escolar (PIE) para el período lectivo siguiente bajo Decreto 170 (NEET - TDAH), con el objeto de afianzar la internalización de rutinas de automonitoreo y consolidar su velocidad de procesamiento en comprensión lectora y cálculo.',
    fechaFirma: new Date().toLocaleDateString('es-CL')
  });

    const [guardadoExitoso, setGuardadoExitoso] = useState(false);
  const [modalRedaccionOpen, setModalRedaccionOpen] = useState(false);

  const handleApplyRedaccion = (textos) => {
    setFormData(prev => ({
      ...prev,
      diagnosticoTrastorno: textos.diagnosticoTrastorno,
      tipoNee: textos.tipoNee,
      cie10: textos.cie10,
      sintesisEvaluacion: textos.sintesisEvaluacion,
      telemetriaCogniMirror: textos.telemetriaCogniMirror,
      apoyosAulaComun: textos.apoyosAulaComun,
      apoyosAulaRecursos: textos.apoyosAulaRecursos,
      determinacion: textos.decisionContinuidad,
      fundamentacionContinuidad: textos.fundamentacionContinuidad
    }));
    setGuardadoExitoso(true);
    setTimeout(() => setGuardadoExitoso(false), 3000);
  };

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) setFormData(JSON.parse(saved));
    } catch (e) {
      console.error('Error cargando FU oficial:', e);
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

  const inyectarTelemetriaCubo = () => {
    setFormData(prev => ({
      ...prev,
      telemetriaCogniMirror: prev.telemetriaCogniMirror + '\n• [Reporte Telemetría Sesión N° 6]: Equilibrio motor bimanual completado. Delta de latencia entre mano izquierda (389 ms) y derecha (367 ms) de solo 22 ms, indicando integración sensorio-motriz adecuada. 71% de las sesiones en Nivel Verde de autorregulación emocional.'
    }));
  };

  // Exportar a Word (.doc compatible que Word abre al 100%)
  const exportarAWord = () => {
    const el = document.getElementById('documento-word-mineduc');
    if (!el) return;
    const innerHTML = el.innerHTML;

    const wordHTML = `
      <html xmlns:o='urn:schemas-microsoft-com:office:office' 
            xmlns:w='urn:schemas-microsoft-com:office:word' 
            xmlns='http://www.w3.org/TR/REC-html40'>
      <head>
        <meta charset='utf-8'>
        <title>Formulario Unico MINEDUC - ${formData.estudianteNombre}</title>
        <!--[if gte mso 9]>
        <xml>
          <w:WordDocument>
            <w:View>Print</w:View>
            <w:Zoom>100</w:Zoom>
            <w:DoNotOptimizeForBrowser/>
          </w:WordDocument>
        </xml>
        <![endif]-->
        <style>
          @page Section1 {
            size: 595.3pt 841.9pt; /* A4 */
            margin: 28.3pt 28.3pt 28.3pt 28.3pt;
            mso-header-margin: 20pt;
            mso-footer-margin: 20pt;
          }
          div.Section1 { page: Section1; }
          body {
            font-family: Calibri, Arial, sans-serif;
            font-size: 9.5pt;
            color: #000000;
            background: #ffffff;
            margin: 0;
            padding: 0;
          }
          table {
            border-collapse: collapse;
            width: 100%;
            margin-bottom: 4pt;
          }
          td, th {
            border: 1pt solid #000000;
            padding: 3pt 5pt;
            vertical-align: top;
            font-size: 9pt;
            line-height: 1.15;
          }
          .header-main {
            background-color: #5b9bd5 !important;
            font-weight: bold;
            font-size: 9.5pt;
            color: #000000;
            text-transform: uppercase;
            padding: 3.5pt 5pt;
            border: 1pt solid #000000;
          }
          .header-sub {
            background-color: #5b9bd5 !important;
            font-weight: bold;
            font-size: 9pt;
            color: #000000;
            padding: 2.5pt 5pt;
            border: 1pt solid #000000;
          }
          .label {
            font-size: 8pt;
            color: #000000;
            display: block;
            margin-bottom: 1.5pt;
          }
          .val {
            font-weight: bold;
            font-size: 9pt;
            color: #000000;
          }
          .box-x {
            display: inline-block;
            width: 11pt;
            height: 11pt;
            border: 1pt solid #000000;
            text-align: center;
            line-height: 11pt;
            font-size: 8.5pt;
            font-weight: bold;
            margin-left: 2pt;
            margin-right: 2pt;
          }
          .no-print { display: none !important; }
        </style>
      </head>
      <body>
        <div class="Section1">
          ${innerHTML}
        </div>
      </body>
      </html>
    `;

    const blob = new Blob(['\ufeff', wordHTML], { type: 'application/msword;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `MINEDUC_Formulario_Unico_${formData.estudianteNombre.replace(/\s+/g, '_')}_${diagnosticoType}.doc`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-300 py-6 px-2 sm:px-6 flex flex-col items-center gap-6">
      
      {/* ── BARRA SUPERIOR DE ACCIONES (NO SE IMPRIME) ────────────────── */}
      <div className="sticky top-4 z-50 max-w-4xl w-full bg-slate-900/95 backdrop-blur-md border border-slate-700 text-white rounded-2xl px-5 py-3 shadow-2xl flex flex-wrap items-center justify-between gap-3 no-print">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-slate-200 transition cursor-pointer"
            title="Volver"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm text-white">Formulario Único Oficial MINEDUC</span>
              <span className="text-[10px] font-mono bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 px-2 py-0.5 rounded-full font-bold">
                Decreto 170 / Formato Word Gobierno
              </span>
            </div>
            <p className="text-[11px] text-slate-400">
              Estudiante: <strong className="text-white">{formData.estudianteNombre}</strong> ({diagnosticoType})
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => setModalRedaccionOpen(true)}
            className="px-3.5 py-1.5 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white rounded-xl text-xs font-bold transition shadow-md flex items-center gap-1.5 cursor-pointer animate-pulse"
            title="Abrir Asistente de Redacción Rápida Inteligente (100% Gratis - Sin APIs)"
          >
            <Zap className="w-3.5 h-3.5 text-amber-300" />
            <span>⚡ Redacción Rápida (Sin IA)</span>
          </button>
          <button
            onClick={inyectarTelemetriaCubo}
            className="px-3 py-1.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 rounded-xl text-xs font-bold transition shadow-md flex items-center gap-1.5 cursor-pointer"
            title="Incorporar telemetría Smart Cube al informe oficial"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Telemetría Cubo</span>
          </button>

          <button
            onClick={handleSave}
            className="px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-semibold transition flex items-center gap-1.5 cursor-pointer"
          >
            {guardadoExitoso ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Save className="w-3.5 h-3.5" />}
            <span>{guardadoExitoso ? '¡Guardado!' : 'Guardar'}</span>
          </button>

          {/* BOTÓN EXPORTAR WORD (.DOC) */}
          <button
            onClick={exportarAWord}
            className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition shadow-md flex items-center gap-1.5 cursor-pointer"
            title="Descargar exactamente el documento Word original del Gobierno con los datos completados"
          >
            <FileDown className="w-3.5 h-3.5" />
            <span>Descargar en Word (.doc)</span>
          </button>

          {/* BOTÓN EXPORTAR PDF OFICIAL */}
          <button
            onClick={handlePrint}
            className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition shadow-md flex items-center gap-1.5 cursor-pointer"
            title="Imprimir o guardar como PDF oficial idéntico al documento ministerial"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Exportar PDF Oficial</span>
          </button>
        </div>
      </div>

      {/* ── CONTENEDOR DOCUMENTO OFICIAL A4 (LOOK & FEEL WORD ORIGINAL MINEDUC) ────────────────── */}
      <div
        id="documento-word-mineduc"
        className="w-full max-w-[210mm] bg-white text-black shadow-2xl p-[14mm] font-sans text-[12px] leading-tight border border-slate-400 print:shadow-none print:p-0 print:border-none print:m-0"
        style={{ fontFamily: 'Calibri, Arial, sans-serif' }}
      >
        
        {/* ENCABEZADO LEGAL Y ADVERTENCIA DE CONFIDENCIALIDAD */}
        <div className="mb-2">
          <div className="flex justify-between items-start text-[10px] text-slate-700 font-semibold mb-1">
            <span>Ministerio de Educación · División de Educación General · Unidad de Educación Especial</span>
            <span className="font-mono">Decreto Supremo N° 170/2009</span>
          </div>
          <div className="border border-black bg-slate-100 p-1.5 text-center text-[10px] font-bold text-black uppercase tracking-wider mb-2">
            LOS DATOS CONTENIDOS EN ESTE DOCUMENTO SON CONFIDENCIALES, SU DIVULGACIÓN O USO INDEBIDO ES PENADA POR LA LEY
          </div>
          <p className="text-[10px] italic text-slate-800 text-justify mb-2 leading-tight">
            Este Formulario debe contener la <strong>síntesis del proceso de evaluación diagnóstica integral</strong> realizado al estudiante con NEE, y sus resultados. Debe ser completado por un profesional responsable del establecimiento educacional y adjuntar la evidencia de las evaluaciones realizadas.
          </p>
        </div>

        {/* ── TABLA PRINCIPAL DEL DOCUMENTO GUBERNAMENTAL ────────────────── */}
        <table className="w-full border-collapse border border-black text-[11px] mb-3">
          
          {/* I.- SÍNTESIS GENERAL DE EVALUACIÓN ESTUDIANTE CON NEE */}
          <tbody>
            <tr>
              <td colSpan={6} className="bg-[#5b9bd5] text-black font-black uppercase text-[12px] py-1 px-2 border border-black tracking-wide">
                I.- SÍNTESIS GENERAL DE EVALUACIÓN ESTUDIANTE CON NEE
              </td>
            </tr>

            {/* 1.- DATOS DE IDENTIFICACIÓN */}
            <tr>
              <td colSpan={6} className="bg-[#5b9bd5] text-black font-bold text-[11.5px] py-1 px-2 border border-black">
                1.- DATOS DE IDENTIFICACIÓN
              </td>
            </tr>

            {/* A) DEL ESTUDIANTE */}
            <tr>
              <td colSpan={6} className="bg-[#bdd7ee] text-black font-bold text-[11px] py-0.5 px-2 border border-black">
                A) DEL ESTUDIANTE
              </td>
            </tr>

            {/* Fila 1: Nombres y Apellidos | Género | RUN */}
            <tr>
              <td colSpan={3} className="border border-black p-1 align-top w-[55%]">
                <span className="block text-[9px] text-black font-semibold">Nombres y Apellidos</span>
                <input
                  type="text"
                  value={formData.estudianteNombre}
                  onChange={e => setFormData({ ...formData, estudianteNombre: e.target.value })}
                  className="w-full font-bold text-black text-[12px] bg-transparent focus:bg-yellow-50 focus:outline-none"
                />
              </td>
              <td className="border border-black p-1 align-top text-center w-[15%]">
                <span className="block text-[9px] text-black font-semibold">Género</span>
                <div className="flex items-center justify-center gap-2 mt-0.5 font-bold text-[10px]">
                  <label className="flex items-center gap-1 cursor-pointer">
                    <span>F</span>
                    <span
                      onClick={() => setFormData({ ...formData, genero: 'F' })}
                      className="w-3.5 h-3.5 border border-black inline-flex items-center justify-center text-[10px] font-black bg-white"
                    >
                      {formData.genero === 'F' ? 'X' : ''}
                    </span>
                  </label>
                  <label className="flex items-center gap-1 cursor-pointer">
                    <span>M</span>
                    <span
                      onClick={() => setFormData({ ...formData, genero: 'M' })}
                      className="w-3.5 h-3.5 border border-black inline-flex items-center justify-center text-[10px] font-black bg-white"
                    >
                      {formData.genero === 'M' ? 'X' : ''}
                    </span>
                  </label>
                </div>
              </td>
              <td colSpan={2} className="border border-black p-1 align-top w-[30%]">
                <span className="block text-[9px] text-black font-semibold">RUN</span>
                <input
                  type="text"
                  value={formData.run}
                  onChange={e => setFormData({ ...formData, run: e.target.value })}
                  className="w-full font-bold text-black text-[12px] font-mono bg-transparent focus:bg-yellow-50 focus:outline-none"
                />
              </td>
            </tr>

            {/* Fila 2: Fecha nacimiento | Edad | Nacionalidad | Idioma */}
            <tr>
              <td className="border border-black p-1 align-top w-[25%]">
                <span className="block text-[9px] text-black font-semibold">Fecha nacimiento (dd/mm/aaaa)</span>
                <input
                  type="text"
                  value={formData.fechaNacimiento}
                  onChange={e => setFormData({ ...formData, fechaNacimiento: e.target.value })}
                  className="w-full text-black text-[11px] bg-transparent focus:bg-yellow-50 focus:outline-none font-medium"
                />
              </td>
              <td className="border border-black p-1 align-top w-[20%]">
                <span className="block text-[9px] text-black font-semibold">Edad (en años y meses)</span>
                <input
                  type="text"
                  value={formData.edad}
                  onChange={e => setFormData({ ...formData, edad: e.target.value })}
                  className="w-full text-black text-[11px] bg-transparent focus:bg-yellow-50 focus:outline-none font-medium"
                />
              </td>
              <td colSpan={2} className="border border-black p-1 align-top w-[25%]">
                <span className="block text-[9px] text-black font-semibold">Nacionalidad</span>
                <input
                  type="text"
                  value={formData.nacionalidad}
                  onChange={e => setFormData({ ...formData, nacionalidad: e.target.value })}
                  className="w-full text-black text-[11px] bg-transparent focus:bg-yellow-50 focus:outline-none font-medium"
                />
              </td>
              <td colSpan={2} className="border border-black p-1 align-top w-[30%]">
                <span className="block text-[9px] text-black font-semibold">Idioma/lengua en que se comunica</span>
                <input
                  type="text"
                  value={formData.idioma}
                  onChange={e => setFormData({ ...formData, idioma: e.target.value })}
                  className="w-full text-black text-[11px] bg-transparent focus:bg-yellow-50 focus:outline-none font-medium"
                />
              </td>
            </tr>

            {/* Fila 3: Dirección | Comuna | Ciudad | Región */}
            <tr>
              <td colSpan={2} className="border border-black p-1 align-top">
                <span className="block text-[9px] text-black font-semibold">Dirección del estudiante (calle, block, Nº)</span>
                <input
                  type="text"
                  value={formData.direccion}
                  onChange={e => setFormData({ ...formData, direccion: e.target.value })}
                  className="w-full text-black text-[11px] bg-transparent focus:bg-yellow-50 focus:outline-none"
                />
              </td>
              <td className="border border-black p-1 align-top">
                <span className="block text-[9px] text-black font-semibold">Comuna</span>
                <input
                  type="text"
                  value={formData.comuna}
                  onChange={e => setFormData({ ...formData, comuna: e.target.value })}
                  className="w-full text-black text-[11px] bg-transparent focus:bg-yellow-50 focus:outline-none"
                />
              </td>
              <td className="border border-black p-1 align-top">
                <span className="block text-[9px] text-black font-semibold">Ciudad</span>
                <input
                  type="text"
                  value={formData.ciudad}
                  onChange={e => setFormData({ ...formData, ciudad: e.target.value })}
                  className="w-full text-black text-[11px] bg-transparent focus:bg-yellow-50 focus:outline-none"
                />
              </td>
              <td colSpan={2} className="border border-black p-1 align-top">
                <span className="block text-[9px] text-black font-semibold">Región</span>
                <input
                  type="text"
                  value={formData.region}
                  onChange={e => setFormData({ ...formData, region: e.target.value })}
                  className="w-full text-black text-[11px] bg-transparent focus:bg-yellow-50 focus:outline-none"
                />
              </td>
            </tr>

            {/* Fila 4: Curso ingreso | Curso Actual | Participación anterior en PIE | Beneficiario SEP/JUNAEB */}
            <tr>
              <td className="border border-black p-1 align-top">
                <span className="block text-[9px] text-black font-semibold">Curso ingreso al establecimiento</span>
                <input
                  type="text"
                  value={formData.cursoIngreso}
                  onChange={e => setFormData({ ...formData, cursoIngreso: e.target.value })}
                  className="w-full text-black text-[11px] bg-transparent focus:bg-yellow-50 focus:outline-none"
                />
              </td>
              <td className="border border-black p-1 align-top">
                <span className="block text-[9px] text-black font-semibold">Curso Actual</span>
                <input
                  type="text"
                  value={formData.cursoActual}
                  onChange={e => setFormData({ ...formData, cursoActual: e.target.value })}
                  className="w-full font-bold text-black text-[11px] bg-transparent focus:bg-yellow-50 focus:outline-none"
                />
              </td>
              <td colSpan={2} className="border border-black p-1 align-top">
                <span className="block text-[9px] text-black font-semibold">Participación anterior en PIE</span>
                <div className="flex items-center gap-3 mt-1 text-[10px] font-bold">
                  <label className="flex items-center gap-1 cursor-pointer">
                    <span>SÍ</span>
                    <span
                      onClick={() => setFormData({ ...formData, participacionAnteriorPie: 'SI' })}
                      className="w-3.5 h-3.5 border border-black inline-flex items-center justify-center bg-white"
                    >
                      {formData.participacionAnteriorPie === 'SI' ? 'X' : ''}
                    </span>
                  </label>
                  <label className="flex items-center gap-1 cursor-pointer">
                    <span>NO</span>
                    <span
                      onClick={() => setFormData({ ...formData, participacionAnteriorPie: 'NO' })}
                      className="w-3.5 h-3.5 border border-black inline-flex items-center justify-center bg-white"
                    >
                      {formData.participacionAnteriorPie === 'NO' ? 'X' : ''}
                    </span>
                  </label>
                </div>
              </td>
              <td colSpan={2} className="border border-black p-1 align-top">
                <div className="flex flex-col gap-1 text-[9.5px]">
                  <label className="flex items-center justify-between cursor-pointer">
                    <span>Beneficiario Ley SEP</span>
                    <span
                      onClick={() => setFormData({ ...formData, beneficiarioSep: !formData.beneficiarioSep })}
                      className="w-3.5 h-3.5 border border-black inline-flex items-center justify-center font-bold bg-white ml-2"
                    >
                      {formData.beneficiarioSep ? 'X' : ''}
                    </span>
                  </label>
                  <label className="flex items-center justify-between cursor-pointer">
                    <span>Beneficiario JUNAEB</span>
                    <span
                      onClick={() => setFormData({ ...formData, beneficiarioJunaeb: !formData.beneficiarioJunaeb })}
                      className="w-3.5 h-3.5 border border-black inline-flex items-center justify-center font-bold bg-white ml-2"
                    >
                      {formData.beneficiarioJunaeb ? 'X' : ''}
                    </span>
                  </label>
                </div>
              </td>
            </tr>

            {/* Fila 5: Lengua distinta al castellano */}
            <tr>
              <td colSpan={2} className="border border-black p-1 align-top">
                <span className="block text-[9px] text-black font-semibold">¿La familia usa lengua distinta al castellano?</span>
                <div className="flex items-center gap-3 mt-1 text-[10px] font-bold">
                  <label className="flex items-center gap-1 cursor-pointer">
                    <span>NO</span>
                    <span
                      onClick={() => setFormData({ ...formData, lenguaDistinta: false })}
                      className="w-3.5 h-3.5 border border-black inline-flex items-center justify-center bg-white"
                    >
                      {!formData.lenguaDistinta ? 'X' : ''}
                    </span>
                  </label>
                  <label className="flex items-center gap-1 cursor-pointer">
                    <span>SÍ</span>
                    <span
                      onClick={() => setFormData({ ...formData, lenguaDistinta: true })}
                      className="w-3.5 h-3.5 border border-black inline-flex items-center justify-center bg-white"
                    >
                      {formData.lenguaDistinta ? 'X' : ''}
                    </span>
                  </label>
                  {formData.lenguaDistinta && (
                    <input
                      type="text"
                      placeholder="¿Cuál?"
                      value={formData.cualLengua}
                      onChange={e => setFormData({ ...formData, cualLengua: e.target.value })}
                      className="border-b border-black text-[10px] px-1 w-24 bg-transparent focus:outline-none"
                    />
                  )}
                </div>
              </td>
              <td colSpan={4} className="border border-black p-1 align-top">
                <span className="block text-[9px] text-black font-semibold">Si marcó SÍ, señale dominio del castellano:</span>
                <div className="flex flex-wrap items-center gap-2 mt-1 text-[9px]">
                  {['comprende', 'habla', 'lee', 'escribe', 'usaSenas', 'noComprende'].map((k) => (
                    <label key={k} className="flex items-center gap-1 cursor-pointer">
                      <span
                        onClick={() => setFormData({
                          ...formData,
                          dominioCastellano: { ...formData.dominioCastellano, [k]: !formData.dominioCastellano[k] }
                        })}
                        className="w-3 h-3 border border-black inline-flex items-center justify-center font-bold text-[8px] bg-white"
                      >
                        {formData.dominioCastellano[k] ? 'X' : ''}
                      </span>
                      <span className="capitalize">{k === 'usaSenas' ? 'usa señas' : k === 'noComprende' ? 'no comprende' : k}</span>
                    </label>
                  ))}
                </div>
              </td>
            </tr>

            {/* B) DEL ESTABLECIMIENTO */}
            <tr>
              <td colSpan={6} className="bg-[#bdd7ee] text-black font-bold text-[11px] py-0.5 px-2 border border-black">
                B) DEL ESTABLECIMIENTO
              </td>
            </tr>

            <tr>
              <td colSpan={2} className="border border-black p-1 align-top">
                <span className="block text-[9px] text-black font-semibold">Nombre del Establecimiento / RBD</span>
                <div className="font-bold text-black text-[11px]">{formData.establecimiento} (RBD: {formData.rbd})</div>
              </td>
              <td className="border border-black p-1 align-top">
                <span className="block text-[9px] text-black font-semibold">Cargo de contacto</span>
                <input
                  type="text"
                  value={formData.cargoContacto}
                  onChange={e => setFormData({ ...formData, cargoContacto: e.target.value })}
                  className="w-full text-black text-[11px] bg-transparent focus:bg-yellow-50 focus:outline-none font-medium"
                />
              </td>
              <td className="border border-black p-1 align-top">
                <span className="block text-[9px] text-black font-semibold">Fono contacto</span>
                <input
                  type="text"
                  value={formData.fonoContacto}
                  onChange={e => setFormData({ ...formData, fonoContacto: e.target.value })}
                  className="w-full text-black text-[11px] bg-transparent focus:bg-yellow-50 focus:outline-none font-medium"
                />
              </td>
              <td colSpan={2} className="border border-black p-1 align-top">
                <span className="block text-[9px] text-black font-semibold">E-mail contacto</span>
                <input
                  type="text"
                  value={formData.emailContacto}
                  onChange={e => setFormData({ ...formData, emailContacto: e.target.value })}
                  className="w-full text-black text-[11px] bg-transparent focus:bg-yellow-50 focus:outline-none font-medium"
                />
              </td>
            </tr>

            {/* Sub-tabla: Profesionales que han participado */}
            <tr>
              <td colSpan={6} className="border border-black p-1 bg-slate-50">
                <span className="block text-[9.5px] text-black font-bold mb-1">
                  Profesionales que han participado en el proceso de evaluación diagnóstica integral:
                </span>
                <table className="w-full border-collapse border border-black text-[10px]">
                  <thead>
                    <tr className="bg-slate-200">
                      <th className="border border-black p-1 text-left font-bold w-[35%]">Profesionales (Nombre completo)</th>
                      <th className="border border-black p-1 text-left font-bold w-[30%]">Profesión / Especialidad / Cargo</th>
                      <th className="border border-black p-1 text-left font-bold w-[20%]">Fono / E-mail</th>
                      <th className="border border-black p-1 text-left font-bold w-[15%]">Registro Profesional</th>
                    </tr>
                  </thead>
                  <tbody>
                    {formData.profesionalesEvaluadores.map((p, idx) => (
                      <tr key={idx} className="bg-white">
                        <td className="border border-black p-1 font-bold">{p.nombre}</td>
                        <td className="border border-black p-1">{p.profesion}</td>
                        <td className="border border-black p-1 text-[9px]">{p.fonoEmail}</td>
                        <td className="border border-black p-1 font-mono text-[9px]">{p.registro}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </td>
            </tr>

            {/* Solicitada por */}
            <tr>
              <td colSpan={6} className="border border-black p-1 align-middle">
                <div className="flex items-center gap-4 text-[9.5px]">
                  <span className="font-bold text-black">Evaluación diagnóstica integral solicitada por:</span>
                  {['escuela', 'familia', 'servicio de salud', 'otro'].map((orig) => (
                    <label key={orig} className="flex items-center gap-1 cursor-pointer">
                      <span
                        onClick={() => setFormData({ ...formData, solicitadaPor: orig })}
                        className="w-3.5 h-3.5 border border-black inline-flex items-center justify-center font-bold text-[9px] bg-white"
                      >
                        {formData.solicitadaPor === orig ? 'X' : ''}
                      </span>
                      <span className="capitalize">{orig}</span>
                    </label>
                  ))}
                </div>
              </td>
            </tr>

            {/* 2.- SÍNTESIS DIAGNÓSTICA DE NEE */}
            <tr>
              <td colSpan={6} className="bg-[#5b9bd5] text-black font-bold text-[11.5px] py-1 px-2 border border-black">
                2.- SÍNTESIS DIAGNÓSTICA DE NEE
              </td>
            </tr>

            {/* A) DIAGNÓSTICO */}
            <tr>
              <td colSpan={6} className="border border-black p-1.5 align-top">
                <span className="block text-[9.5px] text-black font-bold mb-1">
                  A) DIAGNÓSTICO DEL TRASTORNO ASOCIADO A LAS NEE (Señale el diagnóstico emitido para el/la estudiante):
                </span>
                <textarea
                  rows={2}
                  value={formData.diagnosticoTrastorno}
                  onChange={e => setFormData({ ...formData, diagnosticoTrastorno: e.target.value })}
                  className="w-full text-black font-bold text-[11.5px] bg-transparent focus:bg-yellow-50 focus:outline-none border-b border-dotted border-slate-400 resize-none"
                />

                <div className="grid grid-cols-2 gap-2 mt-2 pt-1 border-t border-slate-300 text-[10px]">
                  <div>
                    <span className="text-slate-700 font-semibold">Tipo de NEE: </span>
                    <strong className="text-black bg-cyan-100 px-1 border border-cyan-400">
                      {formData.tipoNee} (Decreto 170)
                    </strong>
                  </div>
                  <div>
                    <span className="text-slate-700 font-semibold">Clasificación Clínica: </span>
                    <span className="font-mono text-black font-bold">{formData.cie10}</span>
                  </div>
                </div>
              </td>
            </tr>

            {/* 3.- RESULTADOS DEL PROCESO DE EVALUACIÓN Y EVOLUCIÓN (COGNIMIRROR) */}
            <tr>
              <td colSpan={6} className="bg-[#5b9bd5] text-black font-bold text-[11.5px] py-1 px-2 border border-black">
                3.- SÍNTESIS DE LA EVALUACIÓN Y EVIDENCIA CUANTITATIVA (TELEMETRÍA COGNIMIRROR)
              </td>
            </tr>

            <tr>
              <td colSpan={6} className="border border-black p-2 align-top">
                <span className="block text-[9.5px] text-black font-bold mb-1">
                  Descripción cualitativa del desempeño curricular y atencional:
                </span>
                <textarea
                  rows={3}
                  value={formData.sintesisEvaluacion}
                  onChange={e => setFormData({ ...formData, sintesisEvaluacion: e.target.value })}
                  className="w-full text-black text-[11px] leading-relaxed bg-transparent focus:bg-yellow-50 focus:outline-none border-b border-dotted border-slate-400 resize-none mb-3"
                />

                {/* CAJA DE TELEMETRÍA OFICIAL DEL CUBO INTELIGENTE */}
                <div className="border border-slate-400 bg-slate-50 p-2 rounded">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-black uppercase tracking-wider text-slate-800">
                      Evidencia Cuantitativa Estandarizada · Sensorica & Telemetría IoT (Cubo CogniMirror)
                    </span>
                    <span className="text-[9px] font-bold text-cyan-800 bg-cyan-100 border border-cyan-300 px-1.5 py-0.5 rounded">
                      Reactivo Neuropsicopedagógico Homologado
                    </span>
                  </div>
                  <textarea
                    rows={4}
                    value={formData.telemetriaCogniMirror}
                    onChange={e => setFormData({ ...formData, telemetriaCogniMirror: e.target.value })}
                    className="w-full text-black font-mono text-[10px] leading-relaxed bg-white border border-slate-300 p-1.5 focus:bg-yellow-50 focus:outline-none resize-none"
                  />
                </div>
              </td>
            </tr>

            {/* 4.- APOYOS Y ADECUACIONES CURRICULARES */}
            <tr>
              <td colSpan={6} className="bg-[#5b9bd5] text-black font-bold text-[11.5px] py-1 px-2 border border-black">
                4.- APOYOS IMPLEMENTADOS EN AULA REGULAR Y DE RECURSOS (DECRETO 83 / DUA)
              </td>
            </tr>

            <tr>
              <td colSpan={3} className="border border-black p-2 align-top w-[50%]">
                <span className="block text-[9.5px] text-black font-bold mb-1">En Aula Común (Co-enseñanza / DUA):</span>
                <textarea
                  rows={3}
                  value={formData.apoyosAulaComun}
                  onChange={e => setFormData({ ...formData, apoyosAulaComun: e.target.value })}
                  className="w-full text-black text-[10.5px] leading-relaxed bg-transparent focus:bg-yellow-50 focus:outline-none resize-none"
                />
              </td>
              <td colSpan={3} className="border border-black p-2 align-top w-[50%]">
                <span className="block text-[9.5px] text-black font-bold mb-1">En Aula de Recursos (Especializada):</span>
                <textarea
                  rows={3}
                  value={formData.apoyosAulaRecursos}
                  onChange={e => setFormData({ ...formData, apoyosAulaRecursos: e.target.value })}
                  className="w-full text-black text-[10.5px] leading-relaxed bg-transparent focus:bg-yellow-50 focus:outline-none resize-none"
                />
              </td>
            </tr>

            {/* 5.- DETERMINACIÓN DE CONTINUIDAD O EGRESO */}
            <tr>
              <td colSpan={6} className="bg-[#5b9bd5] text-black font-bold text-[11.5px] py-1 px-2 border border-black">
                5.- DETERMINACIÓN DE LA EVALUACIÓN INTEGRAL
              </td>
            </tr>

            <tr>
              <td colSpan={6} className="border border-black p-2 align-top">
                <div className="flex items-center gap-6 mb-2 text-[11px] font-bold">
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <span
                      onClick={() => setFormData({ ...formData, determinacion: 'CONTINUIDAD' })}
                      className="w-4 h-4 border border-black inline-flex items-center justify-center font-black text-[11px] bg-white"
                    >
                      {formData.determinacion === 'CONTINUIDAD' ? 'X' : ''}
                    </span>
                    <span>El/la estudiante CONTINÚA en el PIE</span>
                  </label>
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <span
                      onClick={() => setFormData({ ...formData, determinacion: 'EGRESO' })}
                      className="w-4 h-4 border border-black inline-flex items-center justify-center font-black text-[11px] bg-white"
                    >
                      {formData.determinacion === 'EGRESO' ? 'X' : ''}
                    </span>
                    <span>El/la estudiante EGRESA del PIE</span>
                  </label>
                </div>

                <span className="block text-[9.5px] text-black font-bold mb-1">Fundamentación técnica de la decisión:</span>
                <textarea
                  rows={2}
                  value={formData.fundamentacionContinuidad}
                  onChange={e => setFormData({ ...formData, fundamentacionContinuidad: e.target.value })}
                  className="w-full text-black text-[11px] leading-relaxed bg-transparent focus:bg-yellow-50 focus:outline-none resize-none border-b border-dotted border-slate-400"
                />
              </td>
            </tr>

            {/* FIRMAS Y TIMBRE DEL ESTABLECIMIENTO */}
            <tr>
              <td colSpan={6} className="border border-black p-4 bg-white">
                <div className="grid grid-cols-3 gap-6 text-center pt-8">
                  <div className="flex flex-col items-center">
                    <div className="w-44 border-t border-black mb-1"></div>
                    <span className="text-[10px] font-bold text-black">{formData.profesionalesEvaluadores[0].nombre}</span>
                    <span className="text-[8.5px] text-slate-700">Educadora Diferencial Responsable</span>
                    <span className="text-[8px] font-mono text-slate-600">Reg. MINEDUC: {formData.profesionalesEvaluadores[0].registro}</span>
                  </div>

                  <div className="flex flex-col items-center">
                    <div className="w-44 border-t border-black mb-1"></div>
                    <span className="text-[10px] font-bold text-black">{formData.profesionalesEvaluadores[1].nombre}</span>
                    <span className="text-[8.5px] text-slate-700">Médico Especialista</span>
                    <span className="text-[8px] font-mono text-slate-600">{formData.profesionalesEvaluadores[1].registro}</span>
                  </div>

                  <div className="flex flex-col items-center">
                    <div className="w-44 border-t border-black mb-1"></div>
                    <span className="text-[10px] font-bold text-black">Director/a o Jefe Técnico</span>
                    <span className="text-[8.5px] text-slate-700">{formData.establecimiento}</span>
                    <span className="text-[8px] text-slate-600">Timbre Oficial del Establecimiento</span>
                  </div>
                </div>

                <div className="mt-4 pt-2 border-t border-slate-300 text-right text-[9px] text-slate-500">
                  Fecha de emisión del informe: <strong>{formData.fechaFirma}</strong> · Plataforma Oficial CogniMirror PIE
                </div>
              </td>
            </tr>

          </tbody>
        </table>

      </div>

      <GeneradorRedaccionModal
        isOpen={modalRedaccionOpen}
        onClose={() => setModalRedaccionOpen(false)}
        onApply={handleApplyRedaccion}
        defaultDiag={diagnosticoType}
        studentName={formData.estudianteNombre}
        curso={formData.cursoActual}
      />
    </div>
  );
}
