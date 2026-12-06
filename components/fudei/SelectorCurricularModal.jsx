'use client';

import React, { useState } from 'react';
import { X, BookOpen, Check, Sparkles, GraduationCap, ArrowRight, Layers } from 'lucide-react';
import { CURRICULUM_PRIORIZADO_MINEDUC, obtenerOAPriorizados } from './curriculumNacionalMINEDUC';

export default function SelectorCurricularModal({
  isOpen,
  onClose,
  onSelectOA
}) {
  const [nivelKey, setNivelKey] = useState('4_basico');
  const [asignaturaKey, setAsignaturaKey] = useState('lenguaje');

  if (!isOpen) return null;

  const oasDisponibles = obtenerOAPriorizados(nivelKey, asignaturaKey);

  const handleSelect = (item) => {
    onSelectOA({
      asignatura: asignaturaKey === 'lenguaje' ? 'Lenguaje y Comunicación' : 'Matemáticas',
      oaPriorizado: `${item.oa}: ${item.nombre} - ${item.descripcion}`,
      adecuacionPropuesta: item.adecuacionDUA,
      estrategiaDUA: item.estrategiaDUA,
      evaluacion: item.evaluacion
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="bg-slate-900 border border-slate-700 text-white w-full max-w-3xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* ENCABEZADO */}
        <div className="px-6 py-4 bg-gradient-to-r from-blue-900/60 via-slate-900 to-slate-900 border-b border-slate-700 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center shadow-md">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-base text-white">Priorización Curricular MINEDUC 2023-2025</h3>
                <span className="text-[10px] bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 px-2 py-0.5 rounded-full font-bold">
                  Decreto 83 / DUA
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Selecciona un Objetivo de Aprendizaje basal para insertarlo automáticamente en el PACI
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* SELECTORES DE FILTRO */}
        <div className="p-4 bg-slate-950/60 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
          
          {/* Nivel */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-[11px] font-bold text-slate-400 uppercase mr-1">Nivel:</span>
            {[
              { id: '1_basico', label: '1° Básico' },
              { id: '2_basico', label: '2° Básico' },
              { id: '3_basico', label: '3° Básico' },
              { id: '4_basico', label: '4° Básico' },
              { id: '5_a_8_basico', label: '5° a 8°' },
            ].map((n) => (
              <button
                key={n.id}
                onClick={() => setNivelKey(n.id)}
                className={`px-3 py-1.5 rounded-lg font-bold transition cursor-pointer ${
                  nivelKey === n.id
                    ? 'bg-blue-600 text-white shadow'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {n.label}
              </button>
            ))}
          </div>

          {/* Asignatura */}
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] font-bold text-slate-400 uppercase mr-1">Asignatura:</span>
            <button
              onClick={() => setAsignaturaKey('lenguaje')}
              className={`px-3 py-1.5 rounded-lg font-bold transition cursor-pointer ${
                asignaturaKey === 'lenguaje'
                  ? 'bg-indigo-600 text-white shadow'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              📖 Lenguaje
            </button>
            <button
              onClick={() => setAsignaturaKey('matematicas')}
              className={`px-3 py-1.5 rounded-lg font-bold transition cursor-pointer ${
                asignaturaKey === 'matematicas'
                  ? 'bg-emerald-600 text-white shadow'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              🔢 Matemáticas
            </button>
          </div>

        </div>

        {/* LISTADO DE OBJETIVOS DE APRENDIZAJE */}
        <div className="p-6 overflow-y-auto space-y-3.5 flex-1 text-xs">
          {oasDisponibles.map((item, idx) => (
            <div
              key={idx}
              className="group bg-slate-800/80 hover:bg-slate-800 border border-slate-700 hover:border-blue-500 rounded-xl p-4 transition-all flex flex-col gap-2.5 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-md bg-blue-500/20 text-blue-300 font-bold font-mono text-[11px] border border-blue-500/40">
                    {item.oa}
                  </span>
                  <h4 className="font-bold text-white text-sm">{item.nombre}</h4>
                </div>
                <button
                  onClick={() => handleSelect(item)}
                  className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg text-xs flex items-center gap-1.5 transition shadow cursor-pointer whitespace-nowrap"
                >
                  <span>Cargar en PACI</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <p className="text-slate-300 text-[11px] leading-relaxed">
                {item.descripcion}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pt-2 border-t border-slate-700/80 text-[10.5px]">
                <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800">
                  <span className="font-bold text-cyan-300 block mb-0.5">Adaptación de Acceso Sugerida (DUA):</span>
                  <span className="text-slate-300">{item.adecuacionDUA}</span>
                </div>
                <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800">
                  <span className="font-bold text-amber-300 block mb-0.5">Estrategia de Evaluación Decreto 67:</span>
                  <span className="text-slate-300">{item.evaluacion}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* PIE */}
        <div className="px-6 py-3.5 bg-slate-950 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <span>Fuente Oficial: Unidad de Currículum y Evaluación (UCE - MINEDUC).</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl text-slate-300 hover:bg-slate-800 transition cursor-pointer"
          >
            Cerrar
          </button>
        </div>

      </div>
    </div>
  );
}

