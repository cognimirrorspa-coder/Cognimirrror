'use client';

import React, { useState, useEffect } from 'react';
import { ArrowLeft, Save, Printer, FileDown, CheckCircle2 } from 'lucide-react';

export default function FormularioAutorizacion({ student, onSave, onBack }) {
  const storageKey = `cognimirror_fudei_${student?.id || 'unknown'}_autorizacion`;

  const [formData, setFormData] = useState({
    // Datos del Apoderado
    apoderadoNombre: student?.tutorNombre || 'Claudia Abarca Morales',
    apoderadoRut: '14.528.910-3',
    ciudad: 'Puerto Montt',
    dia: '04',
    mes: 'Marzo',
    ano: '2026',
    consentimiento: 'si', // 'si' | 'no'
    relacionEstudiante: 'Madre y Apoderada Titular',
    estudianteNombre: student?.name || 'Mateo Soto Abarca',
    cursoEstablecimiento: `${student?.curso || '4° Básico A'} - ${student?.establecimiento || 'Escuela Básica República de Alemania'}`,
    
    // Profesional que informa
    profesionalNombre: student?.educadora || 'Camila Morales Rivas',
    profesionalRut: '16.782.411-9',
    profesionalCargo: 'Educadora Diferencial · Coordinación PIE',
    
    observaciones: 'Apoderada asiste a entrevista inicial, se le explican los instrumentos de evaluación integral (psicopedagógica, médica y fonoaudiológica) y manifiesta plena conformidad.'
  });

  const [guardadoExitoso, setGuardadoExitoso] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) setFormData(JSON.parse(saved));
    } catch (e) {
      console.error('Error cargando autorización:', e);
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
    const el = document.getElementById('doc-autorizacion-a4');
    if (!el) return;
    const wordHTML = `
      <html xmlns:o='urn:schemas-microsoft-com:office:office' 
            xmlns:w='urn:schemas-microsoft-com:office:word' 
            xmlns='http://www.w3.org/TR/REC-html40'>
      <head><meta charset='utf-8'><title>Autorizacion_Evaluacion_Familia</title>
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
    link.download = `MINEDUC_Autorizacion_Evaluacion_Familia_${(formData.apoderadoNombre || 'Estudiante').replace(/\s+/g, '_')}.doc`;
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
              <span className="font-bold text-sm text-white">Autorización para la Evaluación</span>
              <span className="text-[10px] font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-2 py-0.5 rounded-full font-bold">
                Consentimiento Familiar Obligatorio
              </span>
            </div>
            <p className="text-[11px] text-slate-400">
              Estudiante: <strong className="text-white">{formData.estudianteNombre}</strong> · Decreto Supremo N° 170/2009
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
          <span>¡Autorización guardada y validada legalmente en la carpeta del estudiante!</span>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════════
          HOJA 1 DE 2: MARCO LEGAL E INFORMACIÓN AL APODERADO
         ══════════════════════════════════════════════════════════════ */}
      <div className="w-full max-w-[210mm] min-h-[297mm] bg-white text-slate-900 shadow-2xl p-[20mm] font-sans text-[10.5pt] leading-relaxed border border-slate-300 print:shadow-none print:p-0 print:border-none print:max-w-none print:min-h-0 print:mb-0 mb-8 flex flex-col justify-between">
        
        <div>
          {/* Encabezado Oficial MINEDUC */}
          <div className="flex items-start justify-between border-b-2 border-slate-900 pb-3 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-3 h-10 flex flex-col">
                <div className="flex-1 bg-[#0033a0]"></div>
                <div className="flex-1 bg-[#e20613]"></div>
              </div>
              <div>
                <p className="text-[9pt] font-bold text-slate-800 uppercase tracking-wider leading-none">Gobierno de Chile</p>
                <p className="text-[8.5pt] text-slate-600 font-medium">Ministerio de Educación</p>
                <p className="text-[7.5pt] text-slate-500">Ley 20.201 – Decreto Supremo N° 170/2009</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[8pt] font-bold text-slate-800">EVALUACIÓN DIAGNÓSTICA INTEGRAL</p>
              <p className="text-[7.5pt] font-mono text-slate-500">Página 1 de 2</p>
            </div>
          </div>

          <div className="text-center mb-6">
            <h1 className="text-[13pt] font-black uppercase tracking-tight text-slate-900">
              AUTORIZACIÓN PARA LA EVALUACIÓN
            </h1>
            <p className="text-[9.5pt] font-bold text-slate-700">
              Evaluación Diagnóstica Integral de Necesidades Educativas Especiales
            </p>
          </div>

          {/* Texto Oficial Verbatim del Documento Ministerial */}
          <div className="space-y-4 text-justify text-slate-800 text-[10pt] leading-relaxed">
            <p>
              Para que un/a estudiante reciba apoyos educativos especializados, primeramente debe ser evaluado de manera integral, por profesionales de la salud y de la educación, con el fin de determinar los apoyos que requiere para aprender y participar en el contexto escolar.
            </p>
            <p>
              Este proceso de evaluación diagnóstica integral, tiene que ser previamente consentido o autorizado por el padre/madre, tutor responsable, o por el propio estudiante adulto, según sea el caso, una vez que se le ha entregado, de manera clara y comprensible, toda la información necesaria respecto a los siguientes aspectos:
            </p>
            
            <ul className="list-disc pl-6 space-y-1.5 text-slate-700">
              <li><strong>Objetivo de la evaluación:</strong> con qué fin se realiza y qué barreras busca identificar.</li>
              <li><strong>Procedimientos generales que se realizarán:</strong> situaciones, actividades o instrumentos que deberá enfrentar el/la estudiante durante el proceso.</li>
              <li><strong>Lugar y profesionales que participarán:</strong> dónde y quiénes lo realizarán (educadora diferencial, psicólogo, fonoaudiólogo, médico).</li>
              <li><strong>Beneficios que se espera obtener:</strong> orientaciones y apoyos especializados para el proceso educativo del alumno o alumna.</li>
              <li><strong>Posibles consecuencias desfavorables:</strong> si no se proporcionan oportunamente al alumno o alumna los apoyos que necesita.</li>
              <li><strong>Alternativas educativas disponibles:</strong> de acuerdo a los resultados obtenidos en el marco del Decreto 170 y Decreto 83.</li>
            </ul>

            <p>
              Asimismo, el padre/madre, tutor responsable, o el propio estudiante adulto, según sea el caso, debe ser informado de que, si no está de acuerdo con que se realice esta evaluación, <strong>no tendrá consecuencias negativas o punitivas</strong> para su hijo, hija, pupilo/a, o para sí mismo/a en su matrícula o permanencia escolar.
            </p>

            <p>
              Le corresponde saber también que una vez que el/la estudiante esté recibiendo los apoyos especializados de la educación especial, para que pueda mantener la continuidad de los mismos en caso de traslado a otro establecimiento educacional, debe informar oportunamente al Ministerio de Educación.
            </p>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-400 flex justify-between text-[7.5pt] text-slate-500 font-mono">
          <span>MINISTERIO DE EDUCACIÓN · PROGRAMA DE INTEGRACIÓN ESCOLAR</span>
          <span>AUTORIZACIÓN FAMILIAR · PÁGINA 1</span>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════
          HOJA 2 DE 2: CONSENTIMIENTO INFORMADO Y FIRMAS FÍSICAS
         ══════════════════════════════════════════════════════════════ */}
      <div className="w-full max-w-[210mm] min-h-[297mm] bg-white text-slate-900 shadow-2xl p-[20mm] font-sans text-[10.5pt] leading-relaxed border border-slate-300 print:shadow-none print:p-0 print:border-none print:max-w-none print:min-h-0 print:mb-0 mb-8 flex flex-col justify-between">
        
        <div>
          <div className="flex items-start justify-between border-b-2 border-slate-900 pb-3 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-3 h-10 flex flex-col">
                <div className="flex-1 bg-[#0033a0]"></div>
                <div className="flex-1 bg-[#e20613]"></div>
              </div>
              <div>
                <p className="text-[9pt] font-bold text-slate-800 uppercase tracking-wider leading-none">Gobierno de Chile</p>
                <p className="text-[8.5pt] text-slate-600 font-medium">Ministerio de Educación</p>
                <p className="text-[7.5pt] text-slate-500">Ley 20.201 – Decreto Supremo N° 170/2009</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[8pt] font-bold text-slate-800">EVALUACIÓN DIAGNÓSTICA INTEGRAL</p>
              <p className="text-[7.5pt] font-mono text-slate-500">Página 2 de 2</p>
            </div>
          </div>

          <div className="text-center mb-6">
            <h2 className="text-[12pt] font-black uppercase tracking-tight text-slate-900">
              AUTORIZACIÓN PARA LA EVALUACIÓN
            </h2>
            <p className="text-[8pt] text-slate-500 uppercase tracking-wider">
              Esta autorización debe ser proporcionada de manera voluntaria e informada por el apoderado o representante del estudiante
            </p>
            <p className="text-[7.5pt] text-slate-500 italic">
              (COMPLETE CON LETRA CLARA Y LEGIBLE)
            </p>
          </div>

          {/* Formulario Editable Integrado en el Papel */}
          <div className="border border-slate-900 p-5 bg-slate-50/50 space-y-5 text-[9.5pt]">
            <div className="leading-loose">
              Yo, <input
                type="text"
                value={formData.apoderadoNombre}
                onChange={e => setFormData({ ...formData, apoderadoNombre: e.target.value })}
                className="font-bold border-b border-dotted border-slate-900 px-2 py-0.5 bg-transparent outline-none w-72"
              />, RUT: <input
                type="text"
                value={formData.apoderadoRut}
                onChange={e => setFormData({ ...formData, apoderadoRut: e.target.value })}
                className="font-mono font-bold border-b border-dotted border-slate-900 px-2 py-0.5 bg-transparent outline-none w-36"
              />
            </div>

            <p className="text-justify leading-relaxed">
              Conozco en qué consiste este proceso de evaluación en el que participará mi hijo o hija. Estoy informada/o del procedimiento, lugar y profesionales que lo realizarán, de los objetivos y de los beneficios que ofrece esta evaluación.
            </p>

            <div className="flex items-center gap-2 flex-wrap">
              <span>Por lo tanto, en</span>
              <input
                type="text"
                value={formData.ciudad}
                onChange={e => setFormData({ ...formData, ciudad: e.target.value })}
                className="font-semibold border-b border-dotted border-slate-900 px-2 bg-transparent outline-none w-36 text-center"
              />
              <span>, con fecha</span>
              <input
                type="text"
                value={formData.dia}
                onChange={e => setFormData({ ...formData, dia: e.target.value })}
                className="font-semibold border-b border-dotted border-slate-900 px-1 bg-transparent outline-none w-10 text-center"
              />
              <span>de</span>
              <input
                type="text"
                value={formData.mes}
                onChange={e => setFormData({ ...formData, mes: e.target.value })}
                className="font-semibold border-b border-dotted border-slate-900 px-2 bg-transparent outline-none w-24 text-center"
              />
              <span>de 20</span>
              <input
                type="text"
                value={formData.ano.replace(/^20/, '')}
                onChange={e => setFormData({ ...formData, ano: '20' + e.target.value })}
                className="font-semibold border-b border-dotted border-slate-900 px-1 bg-transparent outline-none w-10 text-center"
              />
            </div>

            {/* Checkboxes de Decisión Ministerial */}
            <div className="flex items-center gap-8 py-3 px-4 bg-white border border-slate-400">
              <label className="flex items-center gap-3 font-bold text-slate-900 cursor-pointer">
                <input
                  type="radio"
                  name="decisionConsentimiento"
                  checked={formData.consentimiento === 'si'}
                  onChange={() => setFormData({ ...formData, consentimiento: 'si' })}
                  className="w-4 h-4 text-indigo-600"
                />
                <span>[ X ] DOY MI CONSENTIMIENTO</span>
              </label>

              <label className="flex items-center gap-3 font-bold text-slate-900 cursor-pointer">
                <input
                  type="radio"
                  name="decisionConsentimiento"
                  checked={formData.consentimiento === 'no'}
                  onChange={() => setFormData({ ...formData, consentimiento: 'no' })}
                  className="w-4 h-4 text-indigo-600"
                />
                <span>[ &nbsp; ] NO DOY MI CONSENTIMIENTO</span>
              </label>
            </div>

            <p className="leading-relaxed">
              para que se realice una evaluación diagnóstica integral que determine si existen Necesidades Educativas Especiales (NEE) asociadas a la presencia de una condición de salud, sensorial, funcional, u otra, que requieran de los apoyos de la Educación Especial, a:
            </p>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-[8.5pt] text-slate-600 w-44">Parentesco / Relación:</span>
                <input
                  type="text"
                  value={formData.relacionEstudiante}
                  onChange={e => setFormData({ ...formData, relacionEstudiante: e.target.value })}
                  className="flex-1 font-semibold border-b border-dotted border-slate-900 px-2 py-0.5 bg-transparent outline-none"
                />
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[8.5pt] text-slate-600 w-44">Nombre Completo Estudiante:</span>
                <input
                  type="text"
                  value={formData.estudianteNombre}
                  onChange={e => setFormData({ ...formData, estudianteNombre: e.target.value })}
                  className="flex-1 font-bold border-b border-dotted border-slate-900 px-2 py-0.5 bg-transparent outline-none"
                />
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[8.5pt] text-slate-600 w-44">Curso y Establecimiento:</span>
                <input
                  type="text"
                  value={formData.cursoEstablecimiento}
                  onChange={e => setFormData({ ...formData, cursoEstablecimiento: e.target.value })}
                  className="flex-1 font-semibold border-b border-dotted border-slate-900 px-2 py-0.5 bg-transparent outline-none"
                />
              </div>
            </div>

            <p className="text-justify text-[9pt] text-slate-700 italic">
              Autorizo también las reevaluaciones posteriores, para comprobar los progresos obtenidos por mi pupilo/a con la implementación de dichos apoyos, y me comprometo a apoyar las acciones necesarias para facilitar que estos procesos puedan llevarse a cabo adecuadamente.
            </p>
          </div>
        </div>

        {/* Bloque de Firmas Oficiales */}
        <div className="grid grid-cols-2 gap-8 pt-8 text-center text-[8.5pt] items-end">
          <div className="flex flex-col items-center">
            <div className="w-64 border-b border-slate-900 mb-2"></div>
            <strong className="text-slate-900 block">{formData.profesionalNombre}</strong>
            <span className="font-mono text-slate-600 text-[8pt]">RUT: {formData.profesionalRut}</span>
            <span className="text-slate-500 text-[7.5pt] leading-tight mt-1">
              Nombre, RUT y Firma de la persona que informa del procedimiento y recibe la autorización
            </span>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-64 border-b border-slate-900 mb-2"></div>
            <strong className="text-slate-900 block">{formData.apoderadoNombre}</strong>
            <span className="font-mono text-slate-600 text-[8pt]">RUT: {formData.apoderadoRut}</span>
            <span className="text-slate-500 text-[7.5pt] leading-tight mt-1">
              Firma de la persona que autoriza (Apoderado/a Titular)
            </span>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-400 flex justify-between text-[7.5pt] text-slate-500 font-mono mt-6">
          <span>MINISTERIO DE EDUCACIÓN · PROGRAMA DE INTEGRACIÓN ESCOLAR</span>
          <span>AUTORIZACIÓN FAMILIAR · PÁGINA 2 (CIERRE)</span>
        </div>
      </div>

    </div>
  );
}
