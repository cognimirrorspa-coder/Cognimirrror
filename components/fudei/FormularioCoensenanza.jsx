'use client';

import React, { useState, useEffect } from 'react';
import { ArrowLeft, Save, Printer, Plus, Trash2, CheckCircle2, Users, Calendar, Clock } from 'lucide-react';

export default function FormularioCoensenanza({ student, onSave, onBack }) {
  const storageKey = `cognimirror_fudei_${student?.id || 'unknown'}_coensenanza`;

  const [formData, setFormData] = useState({
    periodo: '2° Semestre 2026',
    curso: student?.curso || '4° Básico A',
    docenteAulaRegular: '',
    educadoraDiferencial: student?.educadora || 'Camila Morales',
    profesionalAsistente: 'Fonoaudióloga / Psicóloga',
    horasSemanales: '3 horas cronológicas (Art. 86 Dto. 170)',
    
    // Registro de Sesiones Semanales
    sesiones: [
      {
        id: 1,
        fecha: '2026-10-21',
        tipoAccion: 'Planificación de la Enseñanza',
        contenidoOA: 'Lenguaje: Comprensión de textos informativos y extracción de ideas centrales.',
        estrategiaCoensenanza: 'Enseñanza Paralela: División del curso en 2 grupos heterogéneos con apoyo de organizadores gráficos.',
        acuerdosCompromisos: 'La educadora diferencial elabora la guía diversificada con apoyos DUA. El docente regular prepara la rúbrica.',
        firmas: 'Firmado Digitalmente'
      },
      {
        id: 2,
        fecha: '2026-10-28',
        tipoAccion: 'Evaluación y Seguimiento',
        contenidoOA: 'Matemáticas: Cálculo y resolución de problemas con adición y sustracción.',
        estrategiaCoensenanza: 'Enseñanza de Apoyo: Docente regular lidera la cátedra; educadora diferencial modela con material concreto y Smart Cube.',
        acuerdosCompromisos: 'Se registra menor fatiga motriz en Mateo en bloques de 15 minutos. Se mantiene tiempo extra para evaluaciones.',
        firmas: 'Firmado Digitalmente'
      }
    ]
  });

  const [guardadoExitoso, setGuardadoExitoso] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) setFormData(JSON.parse(saved));
    } catch (e) {
      console.error('Error al cargar Co-Enseñanza:', e);
    }
  }, [storageKey]);

  const handleSave = () => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(formData));
      setGuardadoExitoso(true);
      if (onSave) onSave(formData);
      setTimeout(() => setGuardadoExitoso(false), 3000);
    } catch (e) {
      console.error('Error al guardar Co-Enseñanza:', e);
    }
  };

  const addSesion = () => {
    setFormData(prev => ({
      ...prev,
      sesiones: [
        ...prev.sesiones,
        {
          id: Date.now(),
          fecha: new Date().toISOString().split('T')[0],
          tipoAccion: 'Planificación de la Enseñanza',
          contenidoOA: '',
          estrategiaCoensenanza: 'Enseñanza en Equipo / Enseñanza Alternativa',
          acuerdosCompromisos: '',
          firmas: 'Pendiente'
        }
      ]
    }));
  };

  const removeSesion = (id) => {
    setFormData(prev => ({
      ...prev,
      sesiones: prev.sesiones.filter(s => s.id !== id)
    }));
  };

  
  const exportarAWord = () => {
    const el = document.getElementById('doc-coensenanza-a4');
    if (!el) return;
    const wordHTML = `
      <html xmlns:o='urn:schemas-microsoft-com:office:office' 
            xmlns:w='urn:schemas-microsoft-com:office:word' 
            xmlns='http://www.w3.org/TR/REC-html40'>
      <head><meta charset='utf-8'><title>Registro_Coensenanza_3Horas</title>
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
    link.download = `MINEDUC_Registro_Coensenanza_3Horas_${(formData.docenteDiferencial || 'Estudiante').replace(/\s+/g, '_')}.doc`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-900 p-4 sm:p-6 lg:p-8 flex flex-col gap-6">
      
      {/* Barra de Acciones */}
      <div className="bg-[#0f121d] border border-white/10 rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 no-print">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-slate-900 transition cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-slate-900">
                Registro de Co-Enseñanza y Trabajo Colaborativo
              </h2>
              <span className="text-[10px] font-mono font-bold bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 px-2 py-0.5 rounded-full">
                Art. 86 Decreto 170 · 3 Horas Semanales
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Curso: <strong className="text-slate-900">{formData.curso}</strong> · Bitácora fiscalizable por la Superintendencia de Educación
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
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
            className="px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 font-bold text-xs flex items-center gap-1.5 transition cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Imprimir Bitácora</span>
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-slate-900 font-bold text-xs flex items-center gap-1.5 transition cursor-pointer shadow-lg shadow-emerald-600/30"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Guardar Registro</span>
          </button>
        </div>
      </div>

      {guardadoExitoso && (
        <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl text-emerald-300 text-xs font-bold flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>¡Registro de Trabajo Colaborativo guardado exitosamente!</span>
        </div>
      )}

      {/* Formulario Principal */}
      <div className="bg-[#0f121d] border border-white/10 rounded-3xl p-6 sm:p-8 flex flex-col gap-6 shadow-2xl print:bg-white print:text-black print:border-none print:p-0">
        
        {/* Encabezado */}
        <div className="border-b-2 border-emerald-500 pb-4 flex flex-col sm:flex-row justify-between items-start gap-4">
          <div>
            <h1 className="text-lg font-black tracking-tight text-slate-900 uppercase print:text-black">
              BITÁCORA OFICIAL DE TRABAJO COLABORATIVO Y CO-ENSEÑANZA
            </h1>
            <p className="text-xs text-emerald-400 font-bold print:text-emerald-800">
              Cumplimiento Normativo Decreto Supremo N° 170/2009 (Artículo 86)
            </p>
            <p className="text-[11px] text-slate-400 print:text-slate-600">
              {student?.establecimiento || 'Colegio DaVinci School'} · Período: {formData.periodo}
            </p>
          </div>
          <div className="text-right text-xs text-slate-400 print:text-slate-700">
            <span>Carga Horaria: <strong>{formData.horasSemanales}</strong></span>
          </div>
        </div>

        {/* Datos del Equipo de Aula */}
        <div className="bg-slate-50 border-slate-300 text-slate-900 print:bg-slate-50 border border-white/5 print:border-slate-300 rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div>
            <span className="text-slate-500 text-[10px] font-bold uppercase block">Docente Aula Común:</span>
            <input
              type="text"
              value={formData.docenteAulaRegular}
              onChange={e => setFormData({ ...formData, docenteAulaRegular: e.target.value })}
              placeholder="Nombre del docente..."
              className="w-full bg-white border-slate-300 text-slate-900 print:bg-white border border-white/10 print:border-slate-300 rounded-lg px-2 py-1 text-xs text-slate-900 print:text-black mt-1"
            />
          </div>
          <div>
            <span className="text-slate-500 text-[10px] font-bold uppercase block">Educadora Diferencial:</span>
            <input
              type="text"
              value={formData.educadoraDiferencial}
              onChange={e => setFormData({ ...formData, educadoraDiferencial: e.target.value })}
              className="w-full bg-white border-slate-300 text-slate-900 print:bg-white border border-white/10 print:border-slate-300 rounded-lg px-2 py-1 text-xs text-slate-900 print:text-black mt-1"
            />
          </div>
          <div>
            <span className="text-slate-500 text-[10px] font-bold uppercase block">Profesionales Asistentes:</span>
            <input
              type="text"
              value={formData.profesionalAsistente}
              onChange={e => setFormData({ ...formData, profesionalAsistente: e.target.value })}
              className="w-full bg-white border-slate-300 text-slate-900 print:bg-white border border-white/10 print:border-slate-300 rounded-lg px-2 py-1 text-xs text-slate-900 print:text-black mt-1"
            />
          </div>
        </div>

        {/* Registro de Sesiones */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400 print:text-emerald-900">
              Registro Semanal de Sesiones de Co-Enseñanza
            </h3>
            <button
              onClick={addSesion}
              className="no-print px-3 py-1.5 bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/30 rounded-xl text-xs font-bold text-emerald-300 flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Registrar Nueva Sesión</span>
            </button>
          </div>

          <div className="space-y-3">
            {formData.sesiones.map((s, idx) => (
              <div
                key={s.id}
                className="bg-slate-50 border-slate-300 text-slate-900 print:bg-slate-50 border border-white/5 print:border-slate-300 rounded-2xl p-4 relative group"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold text-xs">
                      {idx + 1}
                    </span>
                    <span className="text-xs font-bold text-slate-900 print:text-black">
                      Fecha: {s.fecha} · Modalidad: {s.tipoAccion}
                    </span>
                  </div>
                  {formData.sesiones.length > 1 && (
                    <button
                      onClick={() => removeSesion(s.id)}
                      className="no-print text-slate-500 hover:text-red-400 p-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">OA y Contenidos:</label>
                    <textarea
                      rows={2}
                      value={s.contenidoOA}
                      onChange={e => {
                        const updated = [...formData.sesiones];
                        updated[idx].contenidoOA = e.target.value;
                        setFormData({ ...formData, sesiones: updated });
                      }}
                      className="w-full bg-white border-slate-300 text-slate-900 print:bg-white border border-white/10 print:border-slate-300 rounded-xl p-2 text-xs text-slate-900 print:text-black"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Estrategia de Co-Enseñanza:</label>
                    <textarea
                      rows={2}
                      value={s.estrategiaCoensenanza}
                      onChange={e => {
                        const updated = [...formData.sesiones];
                        updated[idx].estrategiaCoensenanza = e.target.value;
                        setFormData({ ...formData, sesiones: updated });
                      }}
                      className="w-full bg-white border-slate-300 text-slate-900 print:bg-white border border-white/10 print:border-slate-300 rounded-xl p-2 text-xs text-slate-900 print:text-black"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Acuerdos y Compromisos:</label>
                    <textarea
                      rows={2}
                      value={s.acuerdosCompromisos}
                      onChange={e => {
                        const updated = [...formData.sesiones];
                        updated[idx].acuerdosCompromisos = e.target.value;
                        setFormData({ ...formData, sesiones: updated });
                      }}
                      className="w-full bg-white border-slate-300 text-slate-900 print:bg-white border border-white/10 print:border-slate-300 rounded-xl p-2 text-xs text-slate-900 print:text-black"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Firmas de Auditoría */}
        <div className="pt-6 border-t border-white/10 print:border-slate-300 grid grid-cols-3 gap-4 text-center text-xs">
          <div className="flex flex-col items-center">
            <div className="w-full border-b border-white/20 print:border-black h-12 mb-2"></div>
            <span className="font-bold text-slate-300 print:text-black">Docente Aula Regular</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-full border-b border-white/20 print:border-black h-12 mb-2"></div>
            <span className="font-bold text-slate-300 print:text-black">Educadora Diferencial</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-full border-b border-white/20 print:border-black h-12 mb-2"></div>
            <span className="font-bold text-slate-300 print:text-black">Coordinación PIE</span>
          </div>
        </div>

      </div>

    </div>
  );
}

