'use client';

import React, { useState } from 'react';
import { X, Sparkles, Zap, Check, ArrowRight, ShieldCheck, Cpu } from 'lucide-react';
import { BANCO_PLANTILLAS_PIE, generarRedaccionOficial } from './motorPlantillasPIE';

export default function GeneradorRedaccionModal({
  isOpen,
  onClose,
  onApply,
  defaultDiag = 'TDAH',
  studentName = 'Mateo Soto Abarca',
  curso = '4° Básico A'
}) {
  const [diagnostico, setDiagnostico] = useState(defaultDiag);
  const [nivelAvance, setNivelAvance] = useState('medio');
  const [decision, setDecision] = useState('continua');
  const [incluirCubo, setIncluirCubo] = useState(true);

  if (!isOpen) return null;

  const resultado = generarRedaccionOficial({
    diagnostico,
    nivelAvance,
    decision,
    nombreEstudiante: studentName,
    curso,
    incluirCubo
  });

  const handleApply = () => {
    onApply(resultado);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="bg-slate-900 border border-slate-700 text-white w-full max-w-3xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* ENCABEZADO */}
        <div className="px-6 py-4 bg-gradient-to-r from-indigo-900/60 via-slate-900 to-slate-900 border-b border-slate-700 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-violet-600 flex items-center justify-center shadow-md">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-base text-white">Asistente de Redacción Rápida PIE</h3>
                <span className="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-2 py-0.5 rounded-full font-bold">
                  100% Gratis · Sin APIs
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Genera al instante la redacción ministerial para <strong className="text-white">{studentName}</strong> ({curso})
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

        {/* CUERPO CON CONTROLES */}
        <div className="p-6 overflow-y-auto space-y-5 flex-1 text-xs">
          
          {/* SELECTOR 1: DIAGNÓSTICO */}
          <div>
            <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-2">
              1. Diagnóstico del Estudiante (Decreto 170)
            </label>
            <div className="grid grid-cols-5 gap-2">
              {[
                { id: 'TDAH', label: 'TDAH', desc: 'Déficit Atencional' },
                { id: 'TEA', label: 'TEA', desc: 'Espectro Autista' },
                { id: 'DEA', label: 'DEA', desc: 'Dificultad Aprendizaje' },
                { id: 'TEL', label: 'TEL', desc: 'Trastorno Lenguaje' },
                { id: 'FIL', label: 'FIL', desc: 'Rango Limítrofe' },
              ].map((d) => (
                <button
                  key={d.id}
                  onClick={() => setDiagnostico(d.id)}
                  className={`p-2.5 rounded-xl border text-center transition cursor-pointer flex flex-col items-center justify-center ${
                    diagnostico === d.id
                      ? 'bg-indigo-600 border-indigo-400 text-white shadow-md'
                      : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <span className="font-black text-sm">{d.label}</span>
                  <span className="text-[9px] opacity-80 mt-0.5 line-clamp-1">{d.desc}</span>
                </button>
              ))}
            </div>
          </div>

          {/* SELECTOR 2: NIVEL DE AVANCE */}
          <div>
            <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-2">
              2. Nivel de Avance en el Período Escolar
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'alto', label: '🌟 Alto (Superó metas)', desc: 'Consolidó autorregulación y logros' },
                { id: 'medio', label: '🎯 Esperado (Avance regular)', desc: 'Responde favorablemente con apoyo' },
                { id: 'bajo', label: '⚠️ Con Desafíos (Requiere refuerzo)', desc: 'Persiste fatiga y alta demanda' },
              ].map((a) => (
                <button
                  key={a.id}
                  onClick={() => setNivelAvance(a.id)}
                  className={`p-2.5 rounded-xl border text-left transition cursor-pointer ${
                    nivelAvance === a.id
                      ? 'bg-cyan-600/30 border-cyan-400 text-cyan-200 shadow-md'
                      : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <div className="font-bold text-xs">{a.label}</div>
                  <div className="text-[10px] opacity-75 mt-0.5">{a.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* SELECTOR 3: DETERMINACIÓN DE CONTINUIDAD */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-2">
                3. Determinación 2027
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setDecision('continua')}
                  className={`p-2.5 rounded-xl border text-center font-bold transition cursor-pointer ${
                    decision === 'continua'
                      ? 'bg-emerald-600/30 border-emerald-400 text-emerald-200'
                      : 'bg-slate-800/80 border-slate-700 text-slate-400 hover:bg-slate-800'
                  }`}
                >
                  🔄 Continúa en PIE
                </button>
                <button
                  onClick={() => setDecision('egreso')}
                  className={`p-2.5 rounded-xl border text-center font-bold transition cursor-pointer ${
                    decision === 'egreso'
                      ? 'bg-purple-600/30 border-purple-400 text-purple-200'
                      : 'bg-slate-800/80 border-slate-700 text-slate-400 hover:bg-slate-800'
                  }`}
                >
                  🎓 Egresa con Alta
                </button>
              </div>
            </div>

            {/* SWITCH TELEMETRÍA CUBO INTELIGENTE */}
            <div>
              <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-2">
                4. Telemetría Cuantitativa
              </label>
              <label className="flex items-center gap-3 p-2.5 bg-slate-800/80 border border-slate-700 rounded-xl cursor-pointer hover:bg-slate-800 transition">
                <input
                  type="checkbox"
                  checked={incluirCubo}
                  onChange={(e) => setIncluirCubo(e.target.checked)}
                  className="w-4 h-4 text-indigo-600 rounded"
                />
                <div className="flex-1">
                  <div className="font-bold text-xs flex items-center gap-1.5 text-white">
                    <Cpu className="w-3.5 h-3.5 text-amber-400" />
                    <span>Vincular datos del Cubo CogniMirror IoT</span>
                  </div>
                  <span className="text-[10px] text-slate-400">Latencias (ms), Go/No-Go y Corsi 3D</span>
                </div>
              </label>
            </div>
          </div>

          {/* VISTA PREVIA EN VIVO */}
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" />
                <span>Vista Previa de la Redacción Generada</span>
              </span>
              <span className="text-[9px] text-emerald-400 font-mono">
                ⚡ Generado en 0.001s (Sin IA / Gratis)
              </span>
            </div>
            <p className="text-slate-300 text-[11px] leading-relaxed italic bg-slate-900/60 p-2.5 rounded-lg border border-slate-800/80">
              "{resultado.sintesisEvaluacion}"
            </p>
            {incluirCubo && (
              <p className="text-amber-200/90 text-[10px] font-mono leading-relaxed bg-amber-950/20 p-2 rounded border border-amber-900/40 whitespace-pre-line">
                {resultado.telemetriaCogniMirror}
              </p>
            )}
          </div>

        </div>

        {/* PIE DEL MODAL CON BOTÓN DE ACCIÓN */}
        <div className="px-6 py-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between">
          <span className="text-xs text-slate-400">
            Formato oficial estandarizado según Decreto 170.
          </span>
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-slate-300 hover:bg-slate-800 text-xs font-semibold transition cursor-pointer"
            >
              Cancelar
            </button>
            <button
              onClick={handleApply}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-600 hover:from-indigo-500 hover:to-violet-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/30 flex items-center gap-2 transition cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Inyectar en el Documento A4 (Instantáneo)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

