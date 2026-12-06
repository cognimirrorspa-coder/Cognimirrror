'use client';

import React, { useState, useEffect } from 'react';
import { ArrowLeft, Save, Printer, FileDown, Sparkles, Plus, Trash2, CheckCircle2, BookOpen } from 'lucide-react';
import SelectorCurricularModal from './SelectorCurricularModal';

export default function FormularioPACI({ student, onSave, onBack }) {
  const storageKey = `cognimirror_fudei_${student?.id || 'unknown'}_paci`;

  const [formData, setFormData] = useState({
    // I. Identificación
    periodoEscolar: '2026',
    fechaElaboracion: new Date().toISOString().split('T')[0],
    duracionMeses: 'Anual (Marzo - Diciembre)',
    docenteAulaRegular: '',
    profesionalDiferencial: student?.educadora || '',
    profesionalesApoyo: 'Psicólogo/a, Fonoaudiólogo/a',
    
    // II. Tipo de Adecuación Curricular (Decreto 83)
    acceso: {
      presentacionInfo: true,
      formasRespuesta: true,
      entorno: false,
      organizacionTiempo: true,
    },
    detalleAcceso: 'Uso prioritario de apoyos visuales y manipulativos. Parcelación de instrucciones en pasos simples. 15 minutos adicionales en evaluaciones escritas.',
    
    objetivos: {
      graduacionComplejidad: true,
      priorizacionOA: true,
      temporalizacion: true,
      enriquecimiento: false,
      eliminacionOA: false,
    },
    detalleObjetivos: 'Priorización de OA troncales en lectura comprensiva y resolución de problemas matemáticos de estructura simple.',
    
    // III. Asignaturas y Planificación por OA
    asignaturas: [
      {
        id: 1,
        asignatura: 'Lenguaje y Comunicación',
        oaPriorizado: 'OA 4: Leer independientemente y familiarizarse con un amplio repertorio de literatura.',
        adecuacionPropuesta: 'Lectura guiada de párrafos breves con apoyo de organizadores gráficos y preguntas explícitas.',
        estrategiaDUA: 'Múltiples formas de representación: soporte visual y glosario de términos.',
        evaluacion: 'Rúbrica con indicadores parcelados y evaluación formativa continua.'
      },
      {
        id: 2,
        asignatura: 'Matemáticas',
        oaPriorizado: 'OA 9: Demostrar que comprenden la adición y sustracción en el ámbito hasta 1000.',
        adecuacionPropuesta: 'Uso de material concreto tridimensional (cubos multibase y Smart Cube) antes de pasar al plano pictórico y simbólico.',
        estrategiaDUA: 'Múltiples formas de acción y expresión: modelado físico y cálculo estructurado en bloques de 15 minutos.',
        evaluacion: 'Evaluación de proceso y autoevaluación con escala de logro visual.'
      }
    ],

    // IV. Criterios de Evaluación y Promoción
    criteriosPromocion: 'Evaluación conforme al Decreto N° 67/2018 y Decreto N° 83/2015. El estudiante será promovido considerando el logro de los OA adaptados en su PACI, registrando calificaciones ponderadas con escalas diferenciadas.',
    
    // V. Colaboración con la Familia
    compromisosFamilia: 'Acompañamiento en la rutina de estudio diaria de 20 minutos. Refuerzo positivo de la autonomía y firma semanal del cuaderno de comunicación PIE.',
    
    // VI. Firmas
    firmaDocente: '',
    firmaDiferencial: '',
    firmaCoordinacion: '',
    firmaApoderado: ''
  });

    const [guardadoExitoso, setGuardadoExitoso] = useState(false);
  const [modalCurricularOpen, setModalCurricularOpen] = useState(false);

  const handleSelectOA = (nuevoOA) => {
    setFormData(prev => ({
      ...prev,
      asignaturas: [
        ...prev.asignaturas,
        {
          id: Date.now(),
          asignatura: nuevoOA.asignatura,
          oaPriorizado: nuevoOA.oaPriorizado,
          adecuacionPropuesta: nuevoOA.adecuacionPropuesta,
          estrategiaDUA: nuevoOA.estrategiaDUA,
          evaluacion: nuevoOA.evaluacion
        }
      ]
    }));
    setGuardadoExitoso(true);
    setTimeout(() => setGuardadoExitoso(false), 2500);
  };

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        setFormData(JSON.parse(saved));
      }
    } catch (e) {
      console.error('Error al cargar PACI:', e);
    }
  }, [storageKey]);

  const handleSave = () => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(formData));
      setGuardadoExitoso(true);
      if (onSave) onSave(formData);
      setTimeout(() => setGuardadoExitoso(false), 3000);
    } catch (e) {
      console.error('Error al guardar PACI:', e);
    }
  };

  const addAsignatura = () => {
    setFormData(prev => ({
      ...prev,
      asignaturas: [
        ...prev.asignaturas,
        {
          id: Date.now(),
          asignatura: 'Nueva Asignatura',
          oaPriorizado: '',
          adecuacionPropuesta: '',
          estrategiaDUA: '',
          evaluacion: ''
        }
      ]
    }));
  };

  const removeAsignatura = (id) => {
    setFormData(prev => ({
      ...prev,
      asignaturas: prev.asignaturas.filter(a => a.id !== id)
    }));
  };

  const aplicarSugerenciaCogniMirror = () => {
    setFormData(prev => ({
      ...prev,
      detalleAcceso: prev.detalleAcceso + ' [Telemetría Smart Cube: La latencia motriz de ' + (student?.name || 'el estudiante') + ' evidencia fatiga atencional a partir del minuto 18. Se sugiere estructurar el trabajo de aula en bloques breves de 15 minutos con retroalimentación inmediata, apalancando su memoria visoespacial tridimensional de 5 bloques].',
      compromisosFamilia: prev.compromisosFamilia + ' Estimulación lúdica de memoria de trabajo y freno motor mediante resolución estructurada del cubo 10 minutos al día.'
    }));
  };

  return (
    <div className="min-h-screen bg-slate-300 py-6 px-2 sm:px-6 flex flex-col items-center gap-6">
      
      {/* Barra de Acciones */}
      <div className="sticky top-4 z-50 max-w-4xl w-full bg-slate-900/95 backdrop-blur-md border border-slate-700 text-slate-900 rounded-2xl px-5 py-3 shadow-2xl flex flex-wrap items-center justify-between gap-3 no-print">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-slate-200 transition cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-bold text-slate-900">
                PACI · Plan de Adecuación Curricular Individual
              </h2>
              <span className="text-[10px] font-mono font-bold bg-indigo-500/20 text-indigo-900 font-bold border border-indigo-500/40 px-2 py-0.5 rounded-full">
                Decreto 83 / 2015 · DUA
              </span>
            </div>
            <p className="text-[11px] text-slate-400">
              Estudiante: <strong className="text-slate-900">{student?.name}</strong> · Modo Hoja Oficial A4
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <button
            onClick={aplicarSugerenciaCogniMirror}
            className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-slate-900 font-bold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer shadow-md"
            title="Inyectar recomendaciones psicométricas y de fatiga atencional del Cubo"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>Sugerir con Telemetría</span>
          </button>
          <button
            onClick={() => window.print()}
            className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-900 border border-slate-600 font-bold text-xs flex items-center gap-1.5 transition cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5 text-blue-400" />
            <span>Imprimir A4</span>
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-slate-900 font-bold text-xs flex items-center gap-1.5 transition cursor-pointer shadow-lg shadow-emerald-600/30"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Guardar PACI</span>
          </button>
        </div>
      </div>

      {guardadoExitoso && (
        <div className="max-w-4xl w-full p-3 bg-emerald-100 border border-emerald-400 text-emerald-900 rounded-xl text-xs font-bold flex items-center gap-2 animate-in fade-in shadow">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>¡Plan de Adecuación Curricular Individual guardado exitosamente!</span>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════════
          HOJA OFICIAL BLANCA A4: PACI (FORMATO PAPEL MINEDUC)
         ══════════════════════════════════════════════════════════════ */}
      <div className="w-full max-w-[210mm] min-h-[297mm] bg-white text-slate-900 shadow-2xl p-[18mm] font-sans text-[10pt] leading-tight border border-slate-300 print:shadow-none print:p-0 print:border-none print:max-w-none print:min-h-0 print:mb-0 mb-8 flex flex-col gap-5">
        
        {/* Encabezado Oficial con Franja de Gobierno */}
        <div className="flex items-start justify-between border-b-2 border-slate-900 pb-2">
          <div className="flex items-center gap-3">
            <div className="w-3 h-10 flex flex-col">
              <div className="flex-1 bg-[#0033a0]"></div>
              <div className="flex-1 bg-[#e20613]"></div>
            </div>
            <div>
              <p className="text-[9pt] font-bold text-slate-800 uppercase tracking-wider leading-none">Gobierno de Chile</p>
              <p className="text-[8pt] text-slate-600 font-medium">Ministerio de Educación · División de Educación General</p>
              <p className="text-[7.5pt] text-slate-500">Decreto Supremo N° 83/2015 · Criterios y Orientaciones de Adecuación Curricular</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-[8.5pt] font-mono font-bold text-slate-800">PACI · 2026</p>
            <p className="text-[7pt] text-slate-500">RBD: {student?.rbd || '14528-9'}</p>
          </div>
        </div>

        <div className="text-center">
          <h1 className="text-[13pt] font-black uppercase tracking-tight text-slate-900">
            PLAN DE ADECUACIÓN CURRICULAR INDIVIDUAL (PACI)
          </h1>
          <p className="text-[8pt] text-slate-600 italic mt-0.5">
            {student?.establecimiento || 'Colegio DaVinci School'} · Período Escolar {formData.periodoEscolar}
          </p>
        </div>

        {/* Sección 1: Identificación */}
        <div className="bg-slate-50 border-slate-300 text-slate-900 print:bg-slate-50 border border-white/5 print:border-slate-300 rounded-2xl p-4 space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-900 font-bold print:text-indigo-900 border-b border-white/5 print:border-slate-200 pb-2">
            I. Identificación del Estudiante y Equipo Responsable
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div>
              <span className="text-slate-500 print:text-slate-600 text-[10px] font-bold block">Estudiante:</span>
              <strong className="text-slate-900 print:text-black">{student?.name}</strong>
            </div>
            <div>
              <span className="text-slate-500 print:text-slate-600 text-[10px] font-bold block">RUN:</span>
              <span className="font-mono">{student?.rut}</span>
            </div>
            <div>
              <span className="text-slate-500 print:text-slate-600 text-[10px] font-bold block">Curso:</span>
              <span>{student?.curso}</span>
            </div>
            <div>
              <span className="text-slate-500 print:text-slate-600 text-[10px] font-bold block">Diagnóstico NEE:</span>
              <span className="text-indigo-900 font-bold print:text-indigo-800 font-bold">{student?.diagnosticoNee}</span>
            </div>
            <div>
              <span className="text-slate-500 print:text-slate-600 text-[10px] font-bold block">Prof. Especialista / Ed. Dif.:</span>
              <input
                type="text"
                value={formData.profesionalDiferencial}
                onChange={e => setFormData({ ...formData, profesionalDiferencial: e.target.value })}
                className="w-full bg-white border-slate-300 text-slate-900 print:bg-white border border-white/10 print:border-slate-300 rounded-lg px-2 py-1 text-xs text-slate-900 print:text-black"
                placeholder="Nombre educadora..."
              />
            </div>
            <div>
              <span className="text-slate-500 print:text-slate-600 text-[10px] font-bold block">Docente Aula Regular:</span>
              <input
                type="text"
                value={formData.docenteAulaRegular}
                onChange={e => setFormData({ ...formData, docenteAulaRegular: e.target.value })}
                className="w-full bg-white border-slate-300 text-slate-900 print:bg-white border border-white/10 print:border-slate-300 rounded-lg px-2 py-1 text-xs text-slate-900 print:text-black"
                placeholder="Profesor/a jefe o de asignatura..."
              />
            </div>
          </div>
        </div>

        {/* Sección 2: Tipos de Adecuación Curricular */}
        <div className="bg-slate-50 border-slate-300 text-slate-900 print:bg-slate-50 border border-white/5 print:border-slate-300 rounded-2xl p-4 space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-900 font-bold print:text-indigo-900 border-b border-white/5 print:border-slate-200 pb-2">
            II. Tipos de Adecuaciones Curriculares Determinadas (Decreto 83)
          </h3>
          
          {/* Adecuaciones de Acceso */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-slate-900 print:text-black block">A. Adecuaciones de Acceso:</span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.acceso.presentacionInfo}
                  onChange={e => setFormData({ ...formData, acceso: { ...formData.acceso, presentacionInfo: e.target.checked } })}
                  className="rounded text-indigo-600"
                />
                <span>Presentación de la Información</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.acceso.formasRespuesta}
                  onChange={e => setFormData({ ...formData, acceso: { ...formData.acceso, formasRespuesta: e.target.checked } })}
                  className="rounded text-indigo-600"
                />
                <span>Formas de Respuesta</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.acceso.entorno}
                  onChange={e => setFormData({ ...formData, acceso: { ...formData.acceso, entorno: e.target.checked } })}
                  className="rounded text-indigo-600"
                />
                <span>Entorno Escolar</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.acceso.organizacionTiempo}
                  onChange={e => setFormData({ ...formData, acceso: { ...formData.acceso, organizacionTiempo: e.target.checked } })}
                  className="rounded text-indigo-600"
                />
                <span>Organización del Tiempo</span>
              </label>
            </div>
            <textarea
              rows={2}
              value={formData.detalleAcceso}
              onChange={e => setFormData({ ...formData, detalleAcceso: e.target.value })}
              className="w-full bg-white border-slate-300 text-slate-900 print:bg-white border border-white/10 print:border-slate-300 rounded-xl p-2.5 text-xs text-slate-900 print:text-black"
              placeholder="Detalle de adaptaciones de acceso..."
            />
          </div>

          {/* Adecuaciones a los Objetivos de Aprendizaje */}
          <div className="space-y-2 pt-2 border-t border-white/5 print:border-slate-200">
            <span className="text-xs font-bold text-slate-900 print:text-black block">B. Adecuaciones en los Objetivos de Aprendizaje:</span>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.objetivos.graduacionComplejidad}
                  onChange={e => setFormData({ ...formData, objetivos: { ...formData.objetivos, graduacionComplejidad: e.target.checked } })}
                  className="rounded text-indigo-600"
                />
                <span>Graduación de Complejidad</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.objetivos.priorizacionOA}
                  onChange={e => setFormData({ ...formData, objetivos: { ...formData.objetivos, priorizacionOA: e.target.checked } })}
                  className="rounded text-indigo-600"
                />
                <span>Priorización de OA</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.objetivos.temporalizacion}
                  onChange={e => setFormData({ ...formData, objetivos: { ...formData.objetivos, temporalizacion: e.target.checked } })}
                  className="rounded text-indigo-600"
                />
                <span>Temporalización</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.objetivos.enriquecimiento}
                  onChange={e => setFormData({ ...formData, objetivos: { ...formData.objetivos, enriquecimiento: e.target.checked } })}
                  className="rounded text-indigo-600"
                />
                <span>Enriquecimiento</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.objetivos.eliminacionOA}
                  onChange={e => setFormData({ ...formData, objetivos: { ...formData.objetivos, eliminacionOA: e.target.checked } })}
                  className="rounded text-indigo-600"
                />
                <span>Eliminación de OA</span>
              </label>
            </div>
            <textarea
              rows={2}
              value={formData.detalleObjetivos}
              onChange={e => setFormData({ ...formData, detalleObjetivos: e.target.value })}
              className="w-full bg-white border-slate-300 text-slate-900 print:bg-white border border-white/10 print:border-slate-300 rounded-xl p-2.5 text-xs text-slate-900 print:text-black"
              placeholder="Detalle de adecuaciones curriculares a los objetivos..."
            />
          </div>
        </div>

        {/* Sección 3: Planificación por Asignatura */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-900 font-bold print:text-indigo-900">
              III. Planificación y Adecuación por Asignatura (DUA)
            </h3>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setModalCurricularOpen(true)}
                className="no-print px-3 py-1 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow transition"
                title="Cargar Objetivos de Aprendizaje de la Priorización Curricular MINEDUC 2023-2025"
              >
                <BookOpen className="w-3.5 h-3.5 text-amber-300" />
                <span>📚 Priorización Curricular MINEDUC</span>
              </button>
              <button
                onClick={addAsignatura}
                className="no-print px-2.5 py-1 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-lg text-xs font-bold text-indigo-900 flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Agregar Asignatura</span>
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {formData.asignaturas.map((asig, index) => (
              <div
                key={asig.id}
                className="bg-slate-50 border-slate-300 text-slate-900 print:bg-slate-50 border border-white/5 print:border-slate-300 rounded-2xl p-4 relative group"
              >
                <div className="flex items-center justify-between mb-3">
                  <input
                    type="text"
                    value={asig.asignatura}
                    onChange={e => {
                      const updated = [...formData.asignaturas];
                      updated[index].asignatura = e.target.value;
                      setFormData({ ...formData, asignaturas: updated });
                    }}
                    className="font-bold text-xs bg-transparent border-b border-indigo-500/30 text-slate-900 print:text-black px-1 py-0.5 focus:outline-none"
                  />
                  {formData.asignaturas.length > 1 && (
                    <button
                      onClick={() => removeAsignatura(asig.id)}
                      className="no-print text-slate-500 hover:text-red-400 p-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">OA Priorizado / Adaptado:</label>
                    <textarea
                      rows={2}
                      value={asig.oaPriorizado}
                      onChange={e => {
                        const updated = [...formData.asignaturas];
                        updated[index].oaPriorizado = e.target.value;
                        setFormData({ ...formData, asignaturas: updated });
                      }}
                      className="w-full bg-white border-slate-300 text-slate-900 print:bg-white border border-white/10 print:border-slate-300 rounded-xl p-2 text-xs text-slate-900 print:text-black"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Adecuación Propuesta (Metodología):</label>
                    <textarea
                      rows={2}
                      value={asig.adecuacionPropuesta}
                      onChange={e => {
                        const updated = [...formData.asignaturas];
                        updated[index].adecuacionPropuesta = e.target.value;
                        setFormData({ ...formData, asignaturas: updated });
                      }}
                      className="w-full bg-white border-slate-300 text-slate-900 print:bg-white border border-white/10 print:border-slate-300 rounded-xl p-2 text-xs text-slate-900 print:text-black"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Estrategia DUA Aplicada:</label>
                    <textarea
                      rows={2}
                      value={asig.estrategiaDUA}
                      onChange={e => {
                        const updated = [...formData.asignaturas];
                        updated[index].estrategiaDUA = e.target.value;
                        setFormData({ ...formData, asignaturas: updated });
                      }}
                      className="w-full bg-white border-slate-300 text-slate-900 print:bg-white border border-white/10 print:border-slate-300 rounded-xl p-2 text-xs text-slate-900 print:text-black"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Procedimiento de Evaluación:</label>
                    <textarea
                      rows={2}
                      value={asig.evaluacion}
                      onChange={e => {
                        const updated = [...formData.asignaturas];
                        updated[index].evaluacion = e.target.value;
                        setFormData({ ...formData, asignaturas: updated });
                      }}
                      className="w-full bg-white border-slate-300 text-slate-900 print:bg-white border border-white/10 print:border-slate-300 rounded-xl p-2 text-xs text-slate-900 print:text-black"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sección 4: Criterios y Compromisos */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="bg-slate-50 border-slate-300 text-slate-900 print:bg-slate-50 border border-white/5 print:border-slate-300 rounded-2xl p-4">
            <span className="text-xs font-bold text-indigo-900 font-bold print:text-indigo-900 uppercase block mb-1">
              IV. Criterios de Evaluación y Promoción (Decreto 67)
            </span>
            <textarea
              rows={3}
              value={formData.criteriosPromocion}
              onChange={e => setFormData({ ...formData, criteriosPromocion: e.target.value })}
              className="w-full bg-white border-slate-300 text-slate-900 print:bg-white border border-white/10 print:border-slate-300 rounded-xl p-2 text-xs text-slate-900 print:text-black"
            />
          </div>
          <div className="bg-slate-50 border-slate-300 text-slate-900 print:bg-slate-50 border border-white/5 print:border-slate-300 rounded-2xl p-4">
            <span className="text-xs font-bold text-indigo-900 font-bold print:text-indigo-900 uppercase block mb-1">
              V. Colaboración y Compromisos de la Familia
            </span>
            <textarea
              rows={3}
              value={formData.compromisosFamilia}
              onChange={e => setFormData({ ...formData, compromisosFamilia: e.target.value })}
              className="w-full bg-white border-slate-300 text-slate-900 print:bg-white border border-white/10 print:border-slate-300 rounded-xl p-2 text-xs text-slate-900 print:text-black"
            />
          </div>
        </div>

        {/* Sección 5: Firmas y Validación Institucional */}
        <div className="pt-6 border-t border-white/10 print:border-slate-300 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center text-xs">
          <div className="flex flex-col items-center">
            <div className="w-full border-b border-white/20 print:border-black h-12 mb-2"></div>
            <span className="font-bold text-slate-300 print:text-black">Profesor/a de Asignatura</span>
            <span className="text-[10px] text-slate-500">Aula Común</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-full border-b border-white/20 print:border-black h-12 mb-2"></div>
            <span className="font-bold text-slate-300 print:text-black">Profesor/a Especialista</span>
            <span className="text-[10px] text-slate-500">Educación Diferencial</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-full border-b border-white/20 print:border-black h-12 mb-2"></div>
            <span className="font-bold text-slate-300 print:text-black">Coordinación PIE</span>
            <span className="text-[10px] text-slate-500">Firma y Timbre</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-full border-b border-white/20 print:border-black h-12 mb-2"></div>
            <span className="font-bold text-slate-300 print:text-black">Toma Conocimiento Apoderado</span>
            <span className="text-[10px] text-slate-500">Firma Apoderado Titular</span>
          </div>
        </div>

      </div>

      <SelectorCurricularModal
        isOpen={modalCurricularOpen}
        onClose={() => setModalCurricularOpen(false)}
        onSelectOA={handleSelectOA}
      />
    </div>
  );
}

