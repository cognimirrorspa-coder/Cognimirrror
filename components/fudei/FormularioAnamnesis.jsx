'use client';

import React, { useState, useEffect } from 'react';
import { ArrowLeft, Save, Printer, CheckCircle2 } from 'lucide-react';

export default function FormularioAnamnesis({ student, onSave, onBack }) {
  const storageKey = `cognimirror_fudei_${student?.id || 'unknown'}_anamnesis_2010`;

  const [formData, setFormData] = useState({
    // I. IDENTIFICACIÓN
    estudianteNombre: student?.name || 'Mateo Soto Abarca',
    run: student?.rut || '22.451.890-K',
    fechaNacimiento: student?.fechaNacimiento || '2016-03-15',
    edad: '9 años 7 meses',
    curso: student?.curso || '4° Básico A',
    establecimiento: student?.establecimiento || 'Escuela Básica República de Alemania',
    fechaEntrevista: '2026-03-12',
    
    informanteNombre: student?.tutorNombre || 'Claudia Abarca Morales',
    informanteRut: '14.528.910-3',
    informanteParentesco: 'Madre',
    informanteTelefono: '+56 9 8451 2290',
    entrevistadorNombre: student?.educadora || 'Camila Morales Rivas',
    entrevistadorCargo: 'Educadora Diferencial · PIE',

    // II. ANTECEDENTES DEL EMBARAZO Y PARTO
    tipoEmbarazo: 'normal',
    semanasGestacion: '39 semanas',
    tipoParto: 'Parto normal, sin fórceps',
    pesoNacer: '3.350 gramos',
    tallaNacer: '50 cm',
    complicacionesPerinatales: 'Sin asfixia neonatal ni complicaciones inmediatas. Apgar 9/10.',

    // III. DESARROLLO PSICOMOTOR
    controlCefalico: '3 meses',
    sedestacion: '6 meses',
    gateo: '8 meses',
    marchaIndependiente: '12 meses',
    primerasPalabras: '11 meses',
    frasesDosPalabras: '20 meses',
    controlEsfinteres: 'Diurno a los 2 años 4 meses; nocturno a los 3 años.',
    observacionesPsicomotricidad: 'Desarrollo motriz global armónico. Alta energía motriz desde la primera infancia (inquietud constante).',

    // IV. ANTECEDENTES DE SALUD
    enfermedadesRelevantes: 'Sin patologías crónicas respiratorias ni cardiovasculares. Otitis media recurrente a los 3 años, tratada y resuelta sin secuelas auditivas.',
    medicacionActual: 'Metilfenidato 10 mg matutino recetado por Neurólogo Infantil (Dr. Roberto Valdés).',
    visionAudicion: 'Agudeza visual y auditiva normales según tamizaje de salud escolar.',

    // V. ANTECEDENTES FAMILIARES
    composicionHogar: 'Vive con la madre (Claudia), abuelo materno (Héctor) y un hermano menor de 5 años. Ambiente familiar protector y continente.',
    antecedentesNEE: 'Tío materno con diagnóstico de Déficit Atencional en época escolar.',

    // VI. HISTORIA ESCOLAR Y SOCIAL
    ingresoEscolar: 'Ingresó a Educación Parvularia (Kínder) a los 5 años. Buena adaptación social inicial.',
    dificultadesObservadas: 'Dificultad para permanecer sentado durante actividades de mesa prolongadas; tendencia a perder útiles y olvidar cuadernos si no media supervisión directa.',
    fortalezasHogar: 'Gran destreza para construir con legos, rompecabezas y juegos manipulativos. Curiosidad por temas de naturaleza y animales.'
  });

  const [guardadoExitoso, setGuardadoExitoso] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) setFormData(JSON.parse(saved));
    } catch (e) {
      console.error('Error cargando anamnesis:', e);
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

  return (
    <div className="min-h-screen bg-slate-300 py-6 px-2 sm:px-6 flex flex-col items-center gap-6">
      
      {/* ── BARRA FLOTANTE ────────────────── */}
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
              <span className="font-bold text-sm text-white">Anamnesis Integral · Entrevista a la Familia</span>
              <span className="text-[10px] font-mono bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 px-2 py-0.5 rounded-full font-bold">
                Pauta Oficial Decreto 170
              </span>
            </div>
            <p className="text-[11px] text-slate-400">
              Estudiante: <strong className="text-white">{formData.estudianteNombre}</strong> · Síntesis Biopsicosocial
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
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
          <span>¡Anamnesis guardada exitosamente en la carpeta del estudiante!</span>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════════
          HOJA OFICIAL A4: ENTREVISTA A LA FAMILIA / ANAMNESIS
         ══════════════════════════════════════════════════════════════ */}
      <div className="w-full max-w-[210mm] min-h-[297mm] bg-white text-slate-900 shadow-2xl p-[18mm] font-sans text-[9.5pt] leading-tight border border-slate-300 print:shadow-none print:p-0 print:border-none print:max-w-none print:min-h-0 print:mb-0 mb-8 flex flex-col justify-between">
        
        <div>
          {/* Confidencialidad */}
          <div className="border border-slate-900 bg-slate-100 p-1 text-center text-[7.5pt] font-black uppercase tracking-wider text-slate-900 mb-2">
            LOS DATOS CONTENIDOS EN ESTE DOCUMENTO SON CONFIDENCIALES, SU DIVULGACIÓN O USO INDEBIDO ES PENADA POR LA LEY
          </div>

          {/* Encabezado Oficial */}
          <div className="flex items-start justify-between border-b-2 border-slate-900 pb-2 mb-3">
            <div className="flex items-center gap-3">
              <div className="w-3 h-10 flex flex-col">
                <div className="flex-1 bg-[#0033a0]"></div>
                <div className="flex-1 bg-[#e20613]"></div>
              </div>
              <div>
                <p className="text-[9pt] font-bold text-slate-800 uppercase tracking-wider leading-none">Gobierno de Chile</p>
                <p className="text-[8pt] text-slate-600 font-medium">Ministerio de Educación</p>
                <p className="text-[7.5pt] text-slate-500">Ley 20.201 – Decreto 170/2009 · Evaluación Diagnóstica Integral de NEE</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[8.5pt] font-mono font-bold text-slate-800">ANAMNESIS 2010</p>
              <p className="text-[7pt] text-slate-500">Pauta Ministerial Oficial</p>
            </div>
          </div>

          <div className="text-center mb-3">
            <h1 className="text-[12.5pt] font-black uppercase tracking-tight text-slate-900">
              ENTREVISTA A LA FAMILIA / ANAMNESIS
            </h1>
            <p className="text-[8.5pt] font-bold text-slate-700 italic">
              Síntesis de los antecedentes de salud, escolares y sociales del estudiante
            </p>
          </div>

          {/* I. TABLA IDENTIFICACIÓN */}
          <div className="mb-3">
            <div className="bg-slate-800 text-white font-bold text-[8pt] px-2 py-0.5 tracking-wider uppercase border border-slate-900">
              I. IDENTIFICACIÓN DEL ESTUDIANTE Y DEL INFORMANTE
            </div>
            <table className="w-full border-collapse border border-slate-900 text-[7.5pt]">
              <tbody>
                <tr>
                  <td className="border border-slate-900 bg-slate-100 p-1 font-bold w-[25%]">Nombre Estudiante:</td>
                  <td className="border border-slate-900 p-1 font-bold" colSpan={2}>
                    <input
                      type="text"
                      value={formData.estudianteNombre}
                      onChange={e => setFormData({ ...formData, estudianteNombre: e.target.value })}
                      className="w-full bg-transparent font-bold outline-none"
                    />
                  </td>
                  <td className="border border-slate-900 bg-slate-100 p-1 font-bold w-[12%]">RUN:</td>
                  <td className="border border-slate-900 p-1 font-mono">
                    <input
                      type="text"
                      value={formData.run}
                      onChange={e => setFormData({ ...formData, run: e.target.value })}
                      className="w-full bg-transparent font-mono outline-none"
                    />
                  </td>
                </tr>
                <tr>
                  <td className="border border-slate-900 bg-slate-100 p-1 font-bold">Fecha Nac. / Edad:</td>
                  <td className="border border-slate-900 p-1">
                    {formData.fechaNacimiento} ({formData.edad})
                  </td>
                  <td className="border border-slate-900 bg-slate-100 p-1 font-bold">Curso:</td>
                  <td className="border border-slate-900 p-1 font-semibold" colSpan={2}>
                    {formData.curso} · {formData.establecimiento}
                  </td>
                </tr>
                <tr>
                  <td className="border border-slate-900 bg-slate-100 p-1 font-bold">Persona que Informa:</td>
                  <td className="border border-slate-900 p-1">
                    <input
                      type="text"
                      value={formData.informanteNombre}
                      onChange={e => setFormData({ ...formData, informanteNombre: e.target.value })}
                      className="w-full bg-transparent outline-none font-semibold"
                    />
                  </td>
                  <td className="border border-slate-900 bg-slate-100 p-1 font-bold">Parentesco:</td>
                  <td className="border border-slate-900 p-1" colSpan={2}>
                    <input
                      type="text"
                      value={formData.informanteParentesco}
                      onChange={e => setFormData({ ...formData, informanteParentesco: e.target.value })}
                      className="w-full bg-transparent outline-none"
                    />
                  </td>
                </tr>
                <tr>
                  <td className="border border-slate-900 bg-slate-100 p-1 font-bold">Entrevistador/a PIE:</td>
                  <td className="border border-slate-900 p-1" colSpan={2}>
                    {formData.entrevistadorNombre} ({formData.entrevistadorCargo})
                  </td>
                  <td className="border border-slate-900 bg-slate-100 p-1 font-bold">Fecha Entrevista:</td>
                  <td className="border border-slate-900 p-1 font-mono">
                    <input
                      type="date"
                      value={formData.fechaEntrevista}
                      onChange={e => setFormData({ ...formData, fechaEntrevista: e.target.value })}
                      className="w-full bg-transparent outline-none"
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* II. ANTECEDENTES EMBARAZO Y PARTO */}
          <div className="mb-3">
            <div className="bg-slate-800 text-white font-bold text-[8pt] px-2 py-0.5 tracking-wider uppercase border border-slate-900">
              II. ANTECEDENTES DEL EMBARAZO Y PARTO
            </div>
            <div className="border border-slate-900 p-2 text-[7.5pt] space-y-1.5">
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <span className="font-bold text-slate-700 block">Gestación:</span>
                  <input
                    type="text"
                    value={formData.semanasGestacion}
                    onChange={e => setFormData({ ...formData, semanasGestacion: e.target.value })}
                    className="w-full border-b border-dotted border-slate-900 bg-transparent outline-none"
                  />
                </div>
                <div>
                  <span className="font-bold text-slate-700 block">Tipo de Parto:</span>
                  <input
                    type="text"
                    value={formData.tipoParto}
                    onChange={e => setFormData({ ...formData, tipoParto: e.target.value })}
                    className="w-full border-b border-dotted border-slate-900 bg-transparent outline-none"
                  />
                </div>
                <div>
                  <span className="font-bold text-slate-700 block">Peso / Talla al Nacer:</span>
                  <input
                    type="text"
                    value={`${formData.pesoNacer} / ${formData.tallaNacer}`}
                    onChange={e => setFormData({ ...formData, pesoNacer: e.target.value })}
                    className="w-full border-b border-dotted border-slate-900 bg-transparent outline-none"
                  />
                </div>
              </div>
              <div>
                <span className="font-bold text-slate-700 block">Complicaciones Perinatales:</span>
                <input
                  type="text"
                  value={formData.complicacionesPerinatales}
                  onChange={e => setFormData({ ...formData, complicacionesPerinatales: e.target.value })}
                  className="w-full border-b border-dotted border-slate-900 bg-transparent outline-none"
                />
              </div>
            </div>
          </div>

          {/* III. DESARROLLO PSICOMOTOR */}
          <div className="mb-3">
            <div className="bg-slate-800 text-white font-bold text-[8pt] px-2 py-0.5 tracking-wider uppercase border border-slate-900">
              III. HITOS DEL DESARROLLO PSICOMOTOR Y LENGUAJE
            </div>
            <div className="border border-slate-900 p-2 text-[7.5pt] grid grid-cols-4 gap-2">
              <div>
                <span className="text-slate-500 font-bold block">Control Cefálico:</span>
                <input
                  type="text"
                  value={formData.controlCefalico}
                  onChange={e => setFormData({ ...formData, controlCefalico: e.target.value })}
                  className="w-full border-b border-dotted border-slate-900 bg-transparent outline-none font-semibold"
                />
              </div>
              <div>
                <span className="text-slate-500 font-bold block">Sedestación:</span>
                <input
                  type="text"
                  value={formData.sedestacion}
                  onChange={e => setFormData({ ...formData, sedestacion: e.target.value })}
                  className="w-full border-b border-dotted border-slate-900 bg-transparent outline-none font-semibold"
                />
              </div>
              <div>
                <span className="text-slate-500 font-bold block">Marcha Independiente:</span>
                <input
                  type="text"
                  value={formData.marchaIndependiente}
                  onChange={e => setFormData({ ...formData, marchaIndependiente: e.target.value })}
                  className="w-full border-b border-dotted border-slate-900 bg-transparent outline-none font-semibold"
                />
              </div>
              <div>
                <span className="text-slate-500 font-bold block">Primeras Palabras:</span>
                <input
                  type="text"
                  value={formData.primerasPalabras}
                  onChange={e => setFormData({ ...formData, primerasPalabras: e.target.value })}
                  className="w-full border-b border-dotted border-slate-900 bg-transparent outline-none font-semibold"
                />
              </div>
            </div>
          </div>

          {/* IV. ANTECEDENTES DE SALUD Y FAMILIARES */}
          <div className="mb-3">
            <div className="bg-slate-800 text-white font-bold text-[8pt] px-2 py-0.5 tracking-wider uppercase border border-slate-900">
              IV. ANTECEDENTES DE SALUD Y TRATAMIENTOS ACTUALES
            </div>
            <div className="border border-slate-900 p-2 text-[7.5pt] space-y-1.5">
              <div className="flex gap-4">
                <span className="w-36 font-bold text-slate-700">Enfermedades Relevantes:</span>
                <input
                  type="text"
                  value={formData.enfermedadesRelevantes}
                  onChange={e => setFormData({ ...formData, enfermedadesRelevantes: e.target.value })}
                  className="flex-1 border-b border-dotted border-slate-900 bg-transparent outline-none"
                />
              </div>
              <div className="flex gap-4">
                <span className="w-36 font-bold text-slate-700">Tratamiento Farmacológico:</span>
                <input
                  type="text"
                  value={formData.medicacionActual}
                  onChange={e => setFormData({ ...formData, medicacionActual: e.target.value })}
                  className="flex-1 border-b border-dotted border-slate-900 bg-transparent outline-none font-semibold text-slate-900"
                />
              </div>
              <div className="flex gap-4">
                <span className="w-36 font-bold text-slate-700">Dinámica Familiar:</span>
                <input
                  type="text"
                  value={formData.composicionHogar}
                  onChange={e => setFormData({ ...formData, composicionHogar: e.target.value })}
                  className="flex-1 border-b border-dotted border-slate-900 bg-transparent outline-none"
                />
              </div>
            </div>
          </div>

          {/* V. HISTORIA ESCOLAR */}
          <div className="mb-3">
            <div className="bg-slate-800 text-white font-bold text-[8pt] px-2 py-0.5 tracking-wider uppercase border border-slate-900">
              V. HISTORIA ESCOLAR Y FORTALEZAS OBSERVADAS EN EL HOGAR
            </div>
            <div className="border border-slate-900 p-2 text-[7.5pt] space-y-1.5">
              <div>
                <span className="font-bold text-slate-700 block">Dificultades Atencionales / Conductuales en el Hogar:</span>
                <textarea
                  rows={2}
                  value={formData.dificultadesObservadas}
                  onChange={e => setFormData({ ...formData, dificultadesObservadas: e.target.value })}
                  className="w-full p-1 border border-slate-300 outline-none bg-slate-50 focus:bg-white"
                />
              </div>
              <div>
                <span className="font-bold text-slate-700 block">Fortalezas y Talentos del Estudiante (Intereses Personales):</span>
                <textarea
                  rows={2}
                  value={formData.fortalezasHogar}
                  onChange={e => setFormData({ ...formData, fortalezasHogar: e.target.value })}
                  className="w-full p-1 border border-slate-300 outline-none bg-slate-50 focus:bg-white"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Firmas */}
        <div className="border-t-2 border-slate-900 pt-3">
          <div className="grid grid-cols-2 gap-8 text-center text-[7.5pt] items-end">
            <div className="flex flex-col items-center">
              <div className="w-56 border-b border-slate-900 mb-1"></div>
              <strong className="text-slate-900 block">{formData.entrevistadorNombre}</strong>
              <span className="text-[7pt] text-slate-500">FIRMA PROFESIONAL ENTREVISTADOR/A PIE</span>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-56 border-b border-slate-900 mb-1"></div>
              <strong className="text-slate-900 block">{formData.informanteNombre}</strong>
              <span className="text-[7pt] text-slate-500">FIRMA DE LA PERSONA QUE ENTREGA LA INFORMACIÓN</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
