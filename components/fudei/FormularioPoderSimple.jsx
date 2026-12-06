'use client';

import React, { useState, useEffect } from 'react';
import { ArrowLeft, Save, Printer, CheckCircle2 } from 'lucide-react';

export default function FormularioPoderSimple({ student, onSave, onBack }) {
  const storageKey = `cognimirror_fudei_${student?.id || 'unknown'}_poder_simple_2025`;

  const [formData, setFormData] = useState({
    // PODERDANTE (TITULAR)
    titularNombre: student?.tutorNombre || 'Claudia Abarca Morales',
    titularRut: '14.528.910-3',
    titularDomicilio: 'Calle Los Notros 452, Puerto Montt',
    titularTelefono: '+56 9 8451 2290',

    // ESTUDIANTE
    estudianteNombre: student?.name || 'Mateo Soto Abarca',
    estudianteRut: student?.rut || '22.451.890-K',
    curso: student?.curso || '4° Básico A',
    establecimiento: student?.establecimiento || 'Escuela Básica República de Alemania',

    // APODERADO SUPLENTE (REPRESENTANTE)
    suplenteNombre: 'Héctor Soto Alvarado',
    suplenteRut: '13.910.420-5',
    suplenteParentesco: 'Abuelo Materno',
    suplenteDomicilio: 'Calle Los Notros 452, Puerto Montt',
    suplenteTelefono: '+56 9 7712 3490',

    // FACULTADES OTORGADAS
    facultadEvaluaciones: true,
    facultadFirmasPIE: true,
    facultadReuniones: true,
    facultadRetiro: true,
    facultadInformes: true,
    facultadTratamientos: true,

    // LUGAR Y FECHA
    ciudad: 'Puerto Montt',
    fecha: new Date().toISOString().split('T')[0]
  });

  const [guardadoExitoso, setGuardadoExitoso] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) setFormData(JSON.parse(saved));
    } catch (e) {
      console.error('Error cargando poder simple:', e);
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
              <span className="font-bold text-sm text-white">Poder Simple para Apoderado/a Suplente</span>
              <span className="text-[10px] font-mono bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 px-2 py-0.5 rounded-full font-bold">
                Formato Ministerial 2025
              </span>
            </div>
            <p className="text-[11px] text-slate-400">
              Estudiante: <strong className="text-white">{formData.estudianteNombre}</strong> · Representación Legal PIE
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
          <span>¡Poder Simple guardado en la carpeta del estudiante!</span>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════════
          HOJA OFICIAL A4: PODER SIMPLE MINISTERIAL
         ══════════════════════════════════════════════════════════════ */}
      <div className="w-full max-w-[210mm] min-h-[297mm] bg-white text-slate-900 shadow-2xl p-[20mm] font-sans text-[10.5pt] leading-relaxed border border-slate-300 print:shadow-none print:p-0 print:border-none print:max-w-none print:min-h-0 print:mb-0 mb-8 flex flex-col justify-between">

        <div>
          {/* Encabezado Oficial */}
          <div className="flex items-start justify-between border-b-2 border-slate-900 pb-3 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-3 h-10 flex flex-col">
                <div className="flex-1 bg-[#0033a0]"></div>
                <div className="flex-1 bg-[#e20613]"></div>
              </div>
              <div>
                <p className="text-[9pt] font-bold text-slate-800 uppercase tracking-wider leading-none">Gobierno de Chile</p>
                <p className="text-[8.5pt] text-slate-600 font-medium">Ministerio de Educación</p>
                <p className="text-[7.5pt] text-slate-500">Ley 20.201 – Decreto 170/2010 · Representación en Procesos Educativos</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[8.5pt] font-mono font-bold text-slate-800">PODER SIMPLE</p>
              <p className="text-[7pt] text-slate-500">Vigencia 2025 - 2026</p>
            </div>
          </div>

          <div className="text-center mb-6">
            <h1 className="text-[13pt] font-black uppercase tracking-tight text-slate-900">
              PODER SIMPLE PARA APODERADO/A SUPLENTE
            </h1>
            <p className="text-[8pt] text-slate-600 italic mt-0.5">
              Este poder simple debe ser informado y suscrito por el apoderado titular del estudiante ante el establecimiento.
            </p>
          </div>

          {/* Cuerpo Legal del Poder Simple */}
          <div className="border border-slate-900 p-6 bg-slate-50/50 space-y-4 text-justify text-[9.5pt]">
            <p className="leading-loose">
              Yo, <input
                type="text"
                value={formData.titularNombre}
                onChange={e => setFormData({ ...formData, titularNombre: e.target.value })}
                className="font-bold border-b border-dotted border-slate-900 px-2 py-0.5 bg-transparent outline-none w-72"
              />, RUT: <input
                type="text"
                value={formData.titularRut}
                onChange={e => setFormData({ ...formData, titularRut: e.target.value })}
                className="font-mono font-bold border-b border-dotted border-slate-900 px-2 py-0.5 bg-transparent outline-none w-36"
              />, domiciliado/a en <input
                type="text"
                value={formData.titularDomicilio}
                onChange={e => setFormData({ ...formData, titularDomicilio: e.target.value })}
                className="border-b border-dotted border-slate-900 px-2 py-0.5 bg-transparent outline-none w-80"
              />, en mi calidad de apoderado/a titular del/la estudiante <input
                type="text"
                value={formData.estudianteNombre}
                onChange={e => setFormData({ ...formData, estudianteNombre: e.target.value })}
                className="font-bold border-b border-dotted border-slate-900 px-2 py-0.5 bg-transparent outline-none w-64"
              />, RUT: <input
                type="text"
                value={formData.estudianteRut}
                onChange={e => setFormData({ ...formData, estudianteRut: e.target.value })}
                className="font-mono font-bold border-b border-dotted border-slate-900 px-2 py-0.5 bg-transparent outline-none w-36"
              />, alumno/a del curso <input
                type="text"
                value={formData.curso}
                onChange={e => setFormData({ ...formData, curso: e.target.value })}
                className="font-semibold border-b border-dotted border-slate-900 px-2 py-0.5 bg-transparent outline-none w-28 text-center"
              /> del establecimiento <input
                type="text"
                value={formData.establecimiento}
                onChange={e => setFormData({ ...formData, establecimiento: e.target.value })}
                className="font-semibold border-b border-dotted border-slate-900 px-2 py-0.5 bg-transparent outline-none w-72"
              />:
            </p>

            <p className="font-bold">
              Por el presente instrumento, otorgo poder simple y suficiente a:
            </p>

            <div className="bg-white p-3 border border-slate-400 space-y-2 text-[9pt]">
              <div className="flex gap-4">
                <span className="w-36 font-bold text-slate-700">Nombre Suplente:</span>
                <input
                  type="text"
                  value={formData.suplenteNombre}
                  onChange={e => setFormData({ ...formData, suplenteNombre: e.target.value })}
                  className="flex-1 font-bold border-b border-slate-400 bg-transparent outline-none"
                />
              </div>
              <div className="flex gap-4">
                <span className="w-36 font-bold text-slate-700">RUT Suplente:</span>
                <input
                  type="text"
                  value={formData.suplenteRut}
                  onChange={e => setFormData({ ...formData, suplenteRut: e.target.value })}
                  className="font-mono font-bold border-b border-slate-400 bg-transparent outline-none w-48"
                />
                <span className="font-bold text-slate-700">Parentesco:</span>
                <input
                  type="text"
                  value={formData.suplenteParentesco}
                  onChange={e => setFormData({ ...formData, suplenteParentesco: e.target.value })}
                  className="flex-1 border-b border-slate-400 bg-transparent outline-none"
                />
              </div>
              <div className="flex gap-4">
                <span className="w-36 font-bold text-slate-700">Teléfono Contacto:</span>
                <input
                  type="text"
                  value={formData.suplenteTelefono}
                  onChange={e => setFormData({ ...formData, suplenteTelefono: e.target.value })}
                  className="flex-1 border-b border-slate-400 bg-transparent outline-none"
                />
              </div>
            </div>

            <p>
              Para que en mi representación actúe ante el establecimiento educacional y el Programa de Integración Escolar (PIE), estando facultado/a expresamente para los siguientes actos:
            </p>

            <div className="grid grid-cols-2 gap-2 text-[8.5pt] bg-white p-3 border border-slate-300">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.facultadEvaluaciones}
                  onChange={e => setFormData({ ...formData, facultadEvaluaciones: e.target.checked })}
                  className="rounded text-indigo-600"
                />
                <span>Autorizar evaluaciones diagnósticas</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.facultadFirmasPIE}
                  onChange={e => setFormData({ ...formData, facultadFirmasPIE: e.target.checked })}
                  className="rounded text-indigo-600"
                />
                <span>Firmar documentos relativos al PIE y FUDEI</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.facultadReuniones}
                  onChange={e => setFormData({ ...formData, facultadReuniones: e.target.checked })}
                  className="rounded text-indigo-600"
                />
                <span>Asistir a reuniones de apoderados y entrevistas</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.facultadRetiro}
                  onChange={e => setFormData({ ...formData, facultadRetiro: e.target.checked })}
                  className="rounded text-indigo-600"
                />
                <span>Retirar al estudiante del establecimiento</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.facultadInformes}
                  onChange={e => setFormData({ ...formData, facultadInformes: e.target.checked })}
                  className="rounded text-indigo-600"
                />
                <span>Recibir y firmar informes de avance familiar</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.facultadTratamientos}
                  onChange={e => setFormData({ ...formData, facultadTratamientos: e.target.checked })}
                  className="rounded text-indigo-600"
                />
                <span>Tomar conocimiento de derivaciones médicas</span>
              </label>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <span>Se extiende el presente poder en</span>
              <input
                type="text"
                value={formData.ciudad}
                onChange={e => setFormData({ ...formData, ciudad: e.target.value })}
                className="font-semibold border-b border-dotted border-slate-900 px-2 bg-transparent outline-none w-36 text-center"
              />
              <span>, a fecha</span>
              <input
                type="date"
                value={formData.fecha}
                onChange={e => setFormData({ ...formData, fecha: e.target.value })}
                className="font-semibold border-b border-dotted border-slate-900 px-2 bg-transparent outline-none"
              />
            </div>
          </div>
        </div>

        {/* Firmas Oficiales */}
        <div className="grid grid-cols-2 gap-8 pt-8 text-center text-[8.5pt] items-end">
          <div className="flex flex-col items-center">
            <div className="w-64 border-b border-slate-900 mb-2"></div>
            <strong className="text-slate-900 block">{formData.titularNombre}</strong>
            <span className="font-mono text-slate-600 text-[8pt]">RUT: {formData.titularRut}</span>
            <span className="text-slate-500 text-[7.5pt] uppercase font-bold mt-1">
              FIRMA APODERADO/A TITULAR (PODERDANTE)
            </span>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-64 border-b border-slate-900 mb-2"></div>
            <strong className="text-slate-900 block">{formData.suplenteNombre}</strong>
            <span className="font-mono text-slate-600 text-[8pt]">RUT: {formData.suplenteRut}</span>
            <span className="text-slate-500 text-[7.5pt] uppercase font-bold mt-1">
              FIRMA APODERADO/A SUPLENTE (REPRESENTANTE)
            </span>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-400 flex justify-between text-[7.5pt] text-slate-500 font-mono mt-6">
          <span>MINISTERIO DE EDUCACIÓN · PROGRAMA DE INTEGRACIÓN ESCOLAR</span>
          <span>PODER SIMPLE MINISTERIAL · DECRETO 170</span>
        </div>
      </div>

    </div>
  );
}
