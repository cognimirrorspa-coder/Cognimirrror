'use client';

import React, { useState, useEffect } from 'react';
import { ArrowLeft, Save, Printer, FileDown, CheckCircle2 } from 'lucide-react';

export default function FormularioEvaluacionSalud({ student, onSave, onBack }) {
  const storageKey = `cognimirror_fudei_${student?.id || 'unknown'}_salud_2024`;

  const [formData, setFormData] = useState({
    // IDENTIFICACIÓN DEL ESTUDIANTE
    estudianteNombre: student?.name || 'Mateo Soto Abarca',
    genero: 'M',
    run: student?.rut || '22.451.890-K',
    fechaNacimiento: student?.fechaNacimiento || '2016-03-15',
    edad: '9 años 7 meses',
    nacionalidad: 'Chilena',
    lenguaOrigen: 'Español',
    lenguaHabitual: 'Español',

    // MOTIVO DE CONSULTA
    motivoConsulta: 'deficit', // 'general' | 'deficit'
    especificarDeficit: 'Sospecha y seguimiento de Trastorno por Déficit Atencional con Hiperactividad (TDAH).',

    // IDENTIFICACIÓN DEL PROFESIONAL - MÉDICO
    medicoNombre: 'Dr. Roberto Valdés Carvajal',
    medicoRut: '11.892.401-K',
    registroProfesional: 'Reg. SIS N° 45910',
    procedencia: 'Particular', // 'Salud pública' | 'Particular' | 'Escuela' | 'Otro'
    especialidad: 'Neurología Infantil',
    contacto: '+56 9 6120 8841 · rvaldes@neuropediatria.cl',
    fechaEvaluacion: '2026-03-20',
    fechaReevaluacion: '2027-03-20',

    // EXAMEN DE SALUD GENERAL
    examenSaludGeneral: 'Paciente eutrófico, normolíneo. Examen neurológico formal sin focalidad motora ni sensitiva. Agudeza visual y auditiva conservadas bilateralmente. Sueño con despertares ocasionales, apetito conservado. Tono muscular y reflejos osteotendinosos normales.',

    // DIAGNÓSTICO
    diagnostico: 'Trastorno Hipercinético / Déficit Atencional con predominio de hiperactividad e impulsividad (CIE-10: F90.0). Pronóstico favorable con manejo interdisciplinario (farmacológico y psicoeducativo DUA).',

    // INDICACIONES
    indicaciones: '1. Tratamiento farmacológico: Metilfenidato 10 mg (1 comprimido matutino en días escolares a las 07:45 hrs).\n2. Mantener adecuaciones curriculares de acceso en aula regular (tiempo extra en evaluaciones y pausas activas breves).\n3. Control neurológico de seguimiento en 12 meses con informe escolar de avance PIE.\n4. Mantener apoyo fonoaudiológico/psicológico según requerimientos del establecimiento.'
  });

  const [guardadoExitoso, setGuardadoExitoso] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) setFormData(JSON.parse(saved));
    } catch (e) {
      console.error('Error cargando salud:', e);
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
    const el = document.getElementById('doc-salud-a4');
    if (!el) return;
    const wordHTML = `
      <html xmlns:o='urn:schemas-microsoft-com:office:office' 
            xmlns:w='urn:schemas-microsoft-com:office:word' 
            xmlns='http://www.w3.org/TR/REC-html40'>
      <head><meta charset='utf-8'><title>Evaluacion_Salud_Integral</title>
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
    link.download = `MINEDUC_Evaluacion_Salud_Integral_${(formData.estudianteNombre || 'Estudiante').replace(/\s+/g, '_')}.doc`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-slate-300 py-6 px-2 sm:px-6 flex flex-col items-center gap-6">
      
      {/* ── BARRA DE HERRAMIENTAS FLOTANTE ────────────────── */}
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
              <span className="font-bold text-sm text-white">Evaluación de Salud Médica</span>
              <span className="text-[10px] font-mono bg-blue-500/20 text-blue-300 border border-blue-500/40 px-2 py-0.5 rounded-full font-bold">
                Formulario Único Mineduc / Minsal 2024
              </span>
            </div>
            <p className="text-[11px] text-slate-400">
              Estudiante: <strong className="text-white">{formData.estudianteNombre}</strong> · Acreditación Médica Oficial
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
                    <button
            onClick={exportarAWord}
            className="px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center gap-1.5 transition cursor-pointer shadow-md"
            title="Descargar exactamente como archivo de Word (.doc) oficial"
          >
            <FileDown className="w-3.5 h-3.5" />
            <span>Descargar Word (.doc)</span>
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
          <span>¡Formulario de Salud guardado exitosamente en el expediente!</span>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════════
          HOJA OFICIAL 1: FORMULARIO ÚNICO DE EVALUACIÓN DE SALUD
         ══════════════════════════════════════════════════════════════ */}
      <div id="doc-salud-a4" className="w-full max-w-[210mm] min-h-[297mm] bg-white text-slate-900 shadow-2xl p-[18mm] font-sans text-[10pt] leading-tight border border-slate-300 print:shadow-none print:p-0 print:border-none print:max-w-none print:min-h-0 print:mb-0 mb-8 flex flex-col justify-between">
        
        <div>
          {/* Cuadro de Confidencialidad Obligatorio */}
          <div className="border border-slate-900 bg-slate-100 p-1.5 text-center text-[7.5pt] font-black uppercase tracking-wider text-slate-900 mb-3">
            LOS DATOS DE ESTE DOCUMENTO SON CONFIDENCIALES, SU DIVULGACIÓN O USO INDEBIDO ES PENADA POR LEY
          </div>

          {/* Encabezado Oficial */}
          <div className="flex items-start justify-between border-b-2 border-slate-900 pb-2 mb-4">
            <div className="flex items-center gap-3">
              <div className="w-3 h-10 flex flex-col">
                <div className="flex-1 bg-[#0033a0]"></div>
                <div className="flex-1 bg-[#e20613]"></div>
              </div>
              <div>
                <p className="text-[9pt] font-bold text-slate-800 uppercase tracking-wider leading-none">Gobierno de Chile</p>
                <p className="text-[8pt] text-slate-600 font-medium">Ministerio de Educación · Ministerio de Salud</p>
                <p className="text-[7.5pt] text-slate-500">Evaluación Diagnóstica Integral Necesidades Educativas Especiales · Decreto 170/2010</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[8.5pt] font-mono font-bold text-slate-800">FU-SALUD-2024</p>
              <p className="text-[7pt] text-slate-500">Uso Opcional Profesional de Salud</p>
            </div>
          </div>

          <div className="text-center mb-4">
            <h1 className="text-[13pt] font-black uppercase tracking-tight text-slate-900">
              FORMULARIO ÚNICO DE EVALUACIÓN DE SALUD
            </h1>
            <p className="text-[7.5pt] text-slate-500 italic">
              (Complete los antecedentes requeridos con letra clara y legible)
            </p>
          </div>

          {/* I. TABLA IDENTIFICACIÓN DEL ESTUDIANTE */}
          <div className="mb-4">
            <div className="bg-slate-800 text-white font-bold text-[8.5pt] px-2.5 py-0.5 tracking-wider uppercase border border-slate-900">
              IDENTIFICACIÓN DEL ESTUDIANTE
            </div>
            <table className="w-full border-collapse border border-slate-900 text-[8pt]">
              <tbody>
                <tr>
                  <td className="border border-slate-900 bg-slate-100 p-1.5 font-bold w-[25%]">Nombres y Apellidos:</td>
                  <td className="border border-slate-900 p-1.5 font-bold" colSpan={3}>
                    <input
                      type="text"
                      value={formData.estudianteNombre}
                      onChange={e => setFormData({ ...formData, estudianteNombre: e.target.value })}
                      className="w-full bg-transparent font-bold outline-none"
                    />
                  </td>
                  <td className="border border-slate-900 bg-slate-100 p-1.5 font-bold w-[12%] text-center">GÉNERO:</td>
                  <td className="border border-slate-900 p-1.5 w-[15%] text-center">
                    <label className="mr-3 font-bold cursor-pointer">
                      <input
                        type="radio"
                        name="gen"
                        checked={formData.genero === 'F'}
                        onChange={() => setFormData({ ...formData, genero: 'F' })}
                      /> F
                    </label>
                    <label className="font-bold cursor-pointer">
                      <input
                        type="radio"
                        name="gen"
                        checked={formData.genero === 'M'}
                        onChange={() => setFormData({ ...formData, genero: 'M' })}
                      /> M
                    </label>
                  </td>
                </tr>
                <tr>
                  <td className="border border-slate-900 bg-slate-100 p-1.5 font-bold">RUN:</td>
                  <td className="border border-slate-900 p-1.5 font-mono">
                    <input
                      type="text"
                      value={formData.run}
                      onChange={e => setFormData({ ...formData, run: e.target.value })}
                      className="w-full bg-transparent font-mono outline-none"
                    />
                  </td>
                  <td className="border border-slate-900 bg-slate-100 p-1.5 font-bold">Fecha Nacimiento:</td>
                  <td className="border border-slate-900 p-1.5">
                    <input
                      type="date"
                      value={formData.fechaNacimiento}
                      onChange={e => setFormData({ ...formData, fechaNacimiento: e.target.value })}
                      className="w-full bg-transparent outline-none"
                    />
                  </td>
                  <td className="border border-slate-900 bg-slate-100 p-1.5 font-bold text-center">Edad:</td>
                  <td className="border border-slate-900 p-1.5 text-center font-semibold">
                    <input
                      type="text"
                      value={formData.edad}
                      onChange={e => setFormData({ ...formData, edad: e.target.value })}
                      className="w-full bg-transparent text-center outline-none"
                    />
                  </td>
                </tr>
                <tr>
                  <td className="border border-slate-900 bg-slate-100 p-1.5 font-bold">Nacionalidad:</td>
                  <td className="border border-slate-900 p-1.5">
                    <input
                      type="text"
                      value={formData.nacionalidad}
                      onChange={e => setFormData({ ...formData, nacionalidad: e.target.value })}
                      className="w-full bg-transparent outline-none"
                    />
                  </td>
                  <td className="border border-slate-900 bg-slate-100 p-1.5 font-bold">Lengua Origen:</td>
                  <td className="border border-slate-900 p-1.5">
                    <input
                      type="text"
                      value={formData.lenguaOrigen}
                      onChange={e => setFormData({ ...formData, lenguaOrigen: e.target.value })}
                      className="w-full bg-transparent outline-none"
                    />
                  </td>
                  <td className="border border-slate-900 bg-slate-100 p-1.5 font-bold text-center">Lengua Habitual:</td>
                  <td className="border border-slate-900 p-1.5 text-center">
                    <input
                      type="text"
                      value={formData.lenguaHabitual}
                      onChange={e => setFormData({ ...formData, lenguaHabitual: e.target.value })}
                      className="w-full bg-transparent text-center outline-none"
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* II. MOTIVO DE CONSULTA */}
          <div className="mb-4">
            <div className="bg-slate-800 text-white font-bold text-[8.5pt] px-2.5 py-0.5 tracking-wider uppercase border border-slate-900">
              MOTIVO DE CONSULTA
            </div>
            <div className="border border-slate-900 p-2.5 text-[8pt] space-y-2">
              <div className="flex items-center gap-6 font-bold">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="motivoSalud"
                    checked={formData.motivoConsulta === 'general'}
                    onChange={() => setFormData({ ...formData, motivoConsulta: 'general' })}
                  />
                  <span>EXAMEN GENERAL DE SALUD</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="motivoSalud"
                    checked={formData.motivoConsulta === 'deficit'}
                    onChange={() => setFormData({ ...formData, motivoConsulta: 'deficit' })}
                  />
                  <span>DIAGNÓSTICO DE DISCAPACIDAD O DÉFICIT, señale cuál:</span>
                </label>
              </div>
              <input
                type="text"
                value={formData.especificarDeficit}
                onChange={e => setFormData({ ...formData, especificarDeficit: e.target.value })}
                className="w-full border-b border-dotted border-slate-900 px-2 py-0.5 bg-transparent outline-none italic"
              />
            </div>
          </div>

          {/* III. IDENTIFICACIÓN DEL PROFESIONAL - MÉDICO */}
          <div className="mb-4">
            <div className="bg-slate-800 text-white font-bold text-[8.5pt] px-2.5 py-0.5 tracking-wider uppercase border border-slate-900">
              IDENTIFICACIÓN DEL PROFESIONAL - MÉDICO
            </div>
            <table className="w-full border-collapse border border-slate-900 text-[8pt]">
              <tbody>
                <tr>
                  <td className="border border-slate-900 bg-slate-100 p-1.5 font-bold w-[25%]">Nombres y Apellidos:</td>
                  <td className="border border-slate-900 p-1.5" colSpan={2}>
                    <input
                      type="text"
                      value={formData.medicoNombre}
                      onChange={e => setFormData({ ...formData, medicoNombre: e.target.value })}
                      className="w-full font-bold bg-transparent outline-none"
                    />
                  </td>
                  <td className="border border-slate-900 bg-slate-100 p-1.5 font-bold w-[12%]">RUT:</td>
                  <td className="border border-slate-900 p-1.5 font-mono">
                    <input
                      type="text"
                      value={formData.medicoRut}
                      onChange={e => setFormData({ ...formData, medicoRut: e.target.value })}
                      className="w-full bg-transparent outline-none"
                    />
                  </td>
                  <td className="border border-slate-900 bg-slate-100 p-1.5 font-bold w-[15%]">N° Reg. Profesional:</td>
                  <td className="border border-slate-900 p-1.5 font-mono">
                    <input
                      type="text"
                      value={formData.registroProfesional}
                      onChange={e => setFormData({ ...formData, registroProfesional: e.target.value })}
                      className="w-full bg-transparent outline-none"
                    />
                  </td>
                </tr>
                <tr>
                  <td className="border border-slate-900 bg-slate-100 p-1.5 font-bold">Procedencia:</td>
                  <td className="border border-slate-900 p-1.5" colSpan={4}>
                    <div className="flex gap-4">
                      {['Salud pública', 'Particular', 'Escuela', 'Otro'].map(p => (
                        <label key={p} className="flex items-center gap-1.5 cursor-pointer">
                          <input
                            type="radio"
                            name="proc"
                            checked={formData.procedencia === p}
                            onChange={() => setFormData({ ...formData, procedencia: p })}
                          />
                          <span>{p}</span>
                        </label>
                      ))}
                    </div>
                  </td>
                  <td className="border border-slate-900 bg-slate-100 p-1.5 font-bold">Especialidad:</td>
                  <td className="border border-slate-900 p-1.5">
                    <input
                      type="text"
                      value={formData.especialidad}
                      onChange={e => setFormData({ ...formData, especialidad: e.target.value })}
                      className="w-full font-semibold bg-transparent outline-none"
                    />
                  </td>
                </tr>
                <tr>
                  <td className="border border-slate-900 bg-slate-100 p-1.5 font-bold">Fono / E-mail:</td>
                  <td className="border border-slate-900 p-1.5" colSpan={2}>
                    <input
                      type="text"
                      value={formData.contacto}
                      onChange={e => setFormData({ ...formData, contacto: e.target.value })}
                      className="w-full bg-transparent outline-none text-[7.5pt]"
                    />
                  </td>
                  <td className="border border-slate-900 bg-slate-100 p-1.5 font-bold">Fecha Evaluación:</td>
                  <td className="border border-slate-900 p-1.5">
                    <input
                      type="date"
                      value={formData.fechaEvaluacion}
                      onChange={e => setFormData({ ...formData, fechaEvaluacion: e.target.value })}
                      className="w-full bg-transparent outline-none"
                    />
                  </td>
                  <td className="border border-slate-900 bg-slate-100 p-1.5 font-bold">Fecha Reevaluación:</td>
                  <td className="border border-slate-900 p-1.5">
                    <input
                      type="date"
                      value={formData.fechaReevaluacion}
                      onChange={e => setFormData({ ...formData, fechaReevaluacion: e.target.value })}
                      className="w-full bg-transparent outline-none"
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* IV. EXÁMEN DEL ESTADO DE SALUD GENERAL */}
          <div className="mb-4">
            <div className="bg-slate-800 text-white font-bold text-[8.5pt] px-2.5 py-0.5 tracking-wider uppercase border border-slate-900">
              EXAMEN DEL ESTADO DE SALUD GENERAL DEL ESTUDIANTE
            </div>
            <p className="text-[7pt] text-slate-500 italic px-2 py-0.5 bg-slate-100 border-x border-b border-slate-900">
              Presencia/ausencia de patologías o dificultades de salud que incidan en o expliquen sus necesidades educativas especiales (ej: bronquitis crónica, problemas sensoriales, etc.)
            </p>
            <div className="border-x border-b border-slate-900 p-2">
              <textarea
                rows={3}
                value={formData.examenSaludGeneral}
                onChange={e => setFormData({ ...formData, examenSaludGeneral: e.target.value })}
                className="w-full p-1.5 border border-slate-300 text-[8pt] outline-none bg-slate-50 focus:bg-white leading-relaxed"
              />
            </div>
          </div>

          {/* V. DIAGNÓSTICO */}
          <div className="mb-4">
            <div className="bg-slate-800 text-white font-bold text-[8.5pt] px-2.5 py-0.5 tracking-wider uppercase border border-slate-900">
              DIAGNÓSTICO
            </div>
            <p className="text-[7pt] text-slate-500 italic px-2 py-0.5 bg-slate-100 border-x border-b border-slate-900">
              (Presencia de un trastorno, déficit o discapacidad). Considere especificaciones del grado y etiología del déficit y pronóstico.
            </p>
            <div className="border-x border-b border-slate-900 p-2">
              <textarea
                rows={3}
                value={formData.diagnostico}
                onChange={e => setFormData({ ...formData, diagnostico: e.target.value })}
                className="w-full p-1.5 border border-slate-300 text-[8pt] outline-none bg-slate-50 focus:bg-white leading-relaxed font-semibold text-slate-900"
              />
            </div>
          </div>

          {/* VI. INDICACIONES */}
          <div className="mb-4">
            <div className="bg-slate-800 text-white font-bold text-[8.5pt] px-2.5 py-0.5 tracking-wider uppercase border border-slate-900">
              INDICACIONES
            </div>
            <p className="text-[7pt] text-slate-500 italic px-2 py-0.5 bg-slate-100 border-x border-b border-slate-900">
              Señale tratamiento médico, necesidades de interconsulta, exámenes o ayudas técnicas, u otras recomendaciones relevantes.
            </p>
            <div className="border-x border-b border-slate-900 p-2">
              <textarea
                rows={4}
                value={formData.indicaciones}
                onChange={e => setFormData({ ...formData, indicaciones: e.target.value })}
                className="w-full p-1.5 border border-slate-300 text-[8pt] outline-none bg-slate-50 focus:bg-white leading-relaxed"
              />
            </div>
          </div>
        </div>

        {/* FIRMA Y TIMBRE DEL PROFESIONAL */}
        <div className="border-t-2 border-slate-900 pt-4 flex justify-between items-end text-[8pt]">
          <div>
            <p className="text-[7pt] text-slate-500 font-mono">
              FORMULARIO OFICIAL MINEDUC / MINSAL · DECRETO 170
            </p>
            <p className="text-[7pt] text-slate-400">
              Documento inmutable para expediente clínico y fiscalización de Superintendencia
            </p>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-56 h-16 border-2 border-dashed border-slate-400 mb-1 flex items-center justify-center text-[7pt] text-slate-400">
              ESPACIO TIMBRE PROFESIONAL
            </div>
            <div className="w-64 border-b border-slate-900 mb-1"></div>
            <span className="font-bold text-slate-800 uppercase text-[7.5pt]">
              FIRMA Y TIMBRE DEL PROFESIONAL
            </span>
            <span className="text-[7pt] text-slate-500">{formData.medicoNombre} · {formData.especialidad}</span>
          </div>
        </div>

      </div>

    </div>
  );
}
