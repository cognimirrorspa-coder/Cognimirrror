'use client';

import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  ClipboardList,
  Heart,
  Brain,
  FileText,
  Users,
  Scale,
  Zap,
  BookOpen,
  Activity,
  MessageCircle,
  ChevronDown,
  CheckCircle2,
  Clock,
  AlertCircle,
  ArrowLeft,
  GraduationCap,
  BadgeCheck,
} from 'lucide-react';
import FormularioAutorizacion from './FormularioAutorizacion';
import FormularioAnamnesis from './FormularioAnamnesis';
import FormularioFUR from './FormularioFUR';
import FormularioEvaluacionSalud from './FormularioEvaluacionSalud';
import FormularioInformePsicopedagogico from './FormularioInformePsicopedagogico';
import FormularioInformeFamilia from './FormularioInformeFamilia';
import FormularioPoderSimple from './FormularioPoderSimple';
import FormularioPACI from './FormularioPACI';
import FormularioCoensenanza from './FormularioCoensenanza';

// ── Mock student data ────────────────────────────────────────────────
const MOCK_STUDENTS = [
  {
    id: 'stu-001',
    name: 'Mateo Soto Hernández',
    rut: '23.456.789-0',
    curso: '4° Básico A',
    diagnosticoNee: 'Trastorno de Déficit Atencional con Hiperactividad',
    tipoNee: 'TDAH',
    fechaNacimiento: '2016-03-15',
    tutorNombre: 'Carolina Hernández Muñoz',
    establecimiento: 'Escuela Básica República de Alemania',
    rbd: '10234-5',
  },
  {
    id: 'stu-002',
    name: 'Sofía Riquelme Contreras',
    rut: '24.123.456-7',
    curso: '3° Básico B',
    diagnosticoNee: 'Trastorno del Espectro Autista',
    tipoNee: 'TEA',
    fechaNacimiento: '2017-08-22',
    tutorNombre: 'Patricio Riquelme Lagos',
    establecimiento: 'Escuela Básica República de Alemania',
    rbd: '10234-5',
  },
  {
    id: 'stu-003',
    name: 'Lucas Paredes Figueroa',
    rut: '23.987.654-3',
    curso: '5° Básico A',
    diagnosticoNee: 'Dificultades Específicas del Aprendizaje',
    tipoNee: 'DEA',
    fechaNacimiento: '2015-11-05',
    tutorNombre: 'María José Figueroa Sánchez',
    establecimiento: 'Escuela Básica República de Alemania',
    rbd: '10234-5',
  },
];

// ── Document definitions ────────────────────────────────────────────
const CATEGORY_A = [
  { key: 'autorizacion', name: 'Autorización de Evaluación', subtitle: 'Consentimiento Familiar', icon: ShieldCheck, desc: 'Formulario de consentimiento informado para la evaluación diagnóstica integral del estudiante.' },
  { key: 'anamnesis', name: 'Anamnesis Integral', subtitle: 'Entrevista a la Familia', icon: ClipboardList, desc: 'Registro completo de antecedentes del desarrollo, salud y contexto familiar del estudiante.' },
  { key: 'evaluacion_salud', name: 'Evaluación de Salud', subtitle: 'Médico / Neurólogo', icon: Heart, desc: 'Informe médico o neurológico con diagnóstico clínico y recomendaciones de salud.' },
  { key: 'informe_psicopedagogico', name: 'Informe Evaluación Psicopedagógica 2026', subtitle: 'Evaluación Integral', icon: Brain, desc: 'Informe detallado de las competencias académicas, cognitivas y socioemocionales.' },
  { key: 'fudei', name: 'FUDEI Integral (5 Secciones)', subtitle: 'Formulario Único', icon: FileText, desc: 'Formulario Único de Evaluación Integral con las 5 secciones oficiales MINEDUC.' },
  { key: 'informe_familia', name: 'Informe para la Familia 2026', subtitle: 'Comunicación de Resultados', icon: Users, desc: 'Documento informativo dirigido a la familia con los resultados de la evaluación.' },
  { key: 'poder_simple', name: 'Poder Simple Ministerial', subtitle: 'Documento Legal', icon: Scale, desc: 'Poder simple para trámites ministeriales ante el Programa de Integración Escolar.' },
];

const CATEGORY_B = [
  { key: 'fur_tdah', name: 'FUR TDAH', subtitle: 'Reevaluación Anual', icon: Zap, diagType: 'TDAH', desc: 'Formulario Único de Reevaluación para Trastorno de Déficit Atencional con Hiperactividad.' },
  { key: 'fur_tea', name: 'FUR TEA', subtitle: 'Reevaluación Anual', icon: Brain, diagType: 'TEA', desc: 'Formulario Único de Reevaluación para Trastorno del Espectro Autista.' },
  { key: 'fur_dea', name: 'FUR DEA', subtitle: 'Reevaluación Anual', icon: BookOpen, diagType: 'DEA', desc: 'Formulario Único de Reevaluación para Dificultades Específicas del Aprendizaje.' },
  { key: 'fur_fil', name: 'FUR FIL', subtitle: 'Reevaluación Anual', icon: Activity, diagType: 'FIL', desc: 'Formulario Único de Reevaluación para Funcionamiento Intelectual Limítrofe.' },
  { key: 'fur_tel', name: 'FUR TEL', subtitle: 'Reevaluación Anual', icon: MessageCircle, diagType: 'TEL', desc: 'Formulario Único de Reevaluación para Trastorno Específico del Lenguaje.' },
];

const CATEGORY_C = [
  { key: 'paci', name: 'PACI · Plan de Adecuación Curricular', subtitle: 'Decreto 83 / DUA', icon: BookOpen, desc: 'Adecuaciones de acceso y objetivos de aprendizaje (OA) priorizados con sugerencias de telemetría.' },
  { key: 'coensenanza', name: 'Registro de Co-Enseñanza y Colaboración', subtitle: 'Art. 86 Decreto 170', icon: Activity, desc: 'Bitácora oficial de 3 horas semanales de co-enseñanza aula común y diferencial.' },
];

const ALL_DOCS = [...CATEGORY_A, ...CATEGORY_B, ...CATEGORY_C];

// ── Status badge helper ─────────────────────────────────────────────
function StatusBadge({ status }) {
  const cfg = {
    pendiente:    { label: 'Pendiente',    color: 'bg-amber-500/20 text-amber-400 border-amber-500/30',  Icon: AlertCircle },
    en_progreso:  { label: 'En Progreso',  color: 'bg-blue-500/20 text-blue-400 border-blue-500/30',    Icon: Clock },
    completado:   { label: 'Completado',   color: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30', Icon: CheckCircle2 },
  };
  const c = cfg[status] || cfg.pendiente;
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold border ${c.color}`}>
      <c.Icon size={10} />
      {c.label}
    </span>
  );
}

// ═══════════════════════════════════════════════════════════════════
// Main component
// ═══════════════════════════════════════════════════════════════════
export default function DocumentosPIEStudio() {
  const [selectedStudent, setSelectedStudent] = useState(MOCK_STUDENTS[0]);
  const [selectedDocument, setSelectedDocument] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [documentStatuses, setDocumentStatuses] = useState({});

  // Load persisted statuses per student
  useEffect(() => {
    if (!selectedStudent) return;
    const saved = localStorage.getItem(`cognimirror_fudei_statuses_${selectedStudent.id}`);
    if (saved) {
      try { setDocumentStatuses(JSON.parse(saved)); } catch { /* ignore */ }
    } else {
      // default all to pendiente
      const defaults = {};
      ALL_DOCS.forEach((d) => { defaults[d.key] = 'pendiente'; });
      setDocumentStatuses(defaults);
    }
  }, [selectedStudent]);

  // Persist statuses
  useEffect(() => {
    if (!selectedStudent || Object.keys(documentStatuses).length === 0) return;
    localStorage.setItem(`cognimirror_fudei_statuses_${selectedStudent.id}`, JSON.stringify(documentStatuses));
  }, [documentStatuses, selectedStudent]);

  // Computed progress
  const totalDocs = ALL_DOCS.length;
  const completedDocs = Object.values(documentStatuses).filter((s) => s === 'completado').length;
  const progressPct = totalDocs > 0 ? Math.round((completedDocs / totalDocs) * 100) : 0;

  // Save callback for child forms
  const handleSave = (docKey) => {
    setDocumentStatuses((prev) => ({ ...prev, [docKey]: 'en_progreso' }));
  };

  const handleBack = () => setSelectedDocument(null);

  // ── Render a form based on selected document ───────────────────
  if (selectedDocument) {
    const doc = ALL_DOCS.find((d) => d.key === selectedDocument);

    if (selectedDocument === 'autorizacion') {
      return <FormularioAutorizacion student={selectedStudent} onSave={() => handleSave('autorizacion')} onBack={handleBack} />;
    }
    if (selectedDocument === 'anamnesis') {
      return <FormularioAnamnesis student={selectedStudent} onSave={() => handleSave('anamnesis')} onBack={handleBack} />;
    }
    if (selectedDocument === 'evaluacion_salud') {
      return <FormularioEvaluacionSalud student={selectedStudent} onSave={() => handleSave('evaluacion_salud')} onBack={handleBack} />;
    }
    if (selectedDocument === 'informe_psicopedagogico') {
      return <FormularioInformePsicopedagogico student={selectedStudent} onSave={() => handleSave('informe_psicopedagogico')} onBack={handleBack} />;
    }
    if (selectedDocument === 'informe_familia') {
      return <FormularioInformeFamilia student={selectedStudent} onSave={() => handleSave('informe_familia')} onBack={handleBack} />;
    }
    if (selectedDocument === 'poder_simple') {
      return <FormularioPoderSimple student={selectedStudent} onSave={() => handleSave('poder_simple')} onBack={handleBack} />;
    }
    if (selectedDocument === 'paci') {
      return <FormularioPACI student={selectedStudent} onSave={() => handleSave('paci')} onBack={handleBack} />;
    }
    if (selectedDocument === 'coensenanza') {
      return <FormularioCoensenanza student={selectedStudent} onSave={() => handleSave('coensenanza')} onBack={handleBack} />;
    }
    if (selectedDocument === 'fudei') {
      return <FormularioFUR student={selectedStudent} diagnosticoType='FUDEI Integral' onSave={() => handleSave('fudei')} onBack={handleBack} />;
    }
    if (selectedDocument.startsWith('fur_')) {
      const diagType = doc?.diagType || 'TDAH';
      return <FormularioFUR student={selectedStudent} diagnosticoType={diagType} onSave={() => handleSave(selectedDocument)} onBack={handleBack} />;
    }

    // Placeholder for documents not yet implemented
    return (
      <div className="min-h-screen bg-[#0a0d14] text-white flex flex-col items-center justify-center gap-4 p-8">
        <doc.icon size={48} className="text-slate-500" />
        <h2 className="text-xl font-bold">{doc?.name}</h2>
        <p className="text-sm text-slate-400">Este formulario se encuentra en desarrollo.</p>
        <button onClick={handleBack} className="mt-4 flex items-center gap-2 text-sm text-cyan-400 hover:text-cyan-300 transition">
          <ArrowLeft size={16} /> Volver al estudio documental
        </button>
      </div>
    );
  }

  // ── Main hub view ──────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-[#0a0d14] text-white">
      {/* Header */}
      <header className="border-b border-white/10 bg-[#11141e]/80 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
              <GraduationCap size={22} className="text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight">Estudio Documental PIE</h1>
              <p className="text-[11px] text-slate-400">Gestión integral de expedientes · Decreto Nº 170/2009</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-bold text-emerald-400 uppercase tracking-wider">
              <BadgeCheck size={12} /> Conforme MINEDUC 2026
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Student selector + Progress */}
        <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
          {/* Dropdown */}
          <div className="relative w-full md:w-96">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="w-full flex items-center justify-between gap-2 bg-[#11141e] border border-white/10 rounded-xl px-4 py-3 text-sm hover:border-cyan-500/40 transition"
            >
              <div className="text-left">
                <p className="font-semibold text-white text-sm">{selectedStudent.name}</p>
                <p className="text-[11px] text-slate-400">{selectedStudent.rut} · {selectedStudent.curso} · {selectedStudent.tipoNee}</p>
              </div>
              <ChevronDown size={16} className={`text-slate-400 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
            </button>
            {dropdownOpen && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-[#11141e] border border-white/10 rounded-xl overflow-hidden z-40 shadow-xl shadow-black/40">
                {MOCK_STUDENTS.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => { setSelectedStudent(s); setDropdownOpen(false); }}
                    className={`w-full text-left px-4 py-3 hover:bg-white/5 transition ${s.id === selectedStudent.id ? 'bg-cyan-500/10 border-l-2 border-cyan-400' : ''}`}
                  >
                    <p className="font-semibold text-sm text-white">{s.name}</p>
                    <p className="text-[11px] text-slate-400">{s.rut} · {s.curso} · {s.tipoNee}</p>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Progress bar */}
          <div className="flex-1 w-full">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] text-slate-400 font-medium">Progreso del expediente</span>
              <span className="text-[11px] font-bold text-cyan-400">{completedDocs} de {totalDocs} documentos completados</span>
            </div>
            <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-emerald-500 transition-all duration-500"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Category A */}
        <section>
          <div className="flex items-center gap-2 mb-3">
            <span className="w-6 h-6 rounded-md bg-cyan-500/20 flex items-center justify-center text-[10px] font-bold text-cyan-400">A</span>
            <h2 className="text-sm font-bold text-white">Carpeta de Ingreso</h2>
            <span className="text-[10px] text-slate-500 ml-1">Expediente Anual</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            {CATEGORY_A.map((doc) => (
              <DocCard
                key={doc.key}
                doc={doc}
                status={documentStatuses[doc.key] || 'pendiente'}
                onEdit={() => setSelectedDocument(doc.key)}
              />
            ))}
          </div>
        </section>

        {/* Category B */}
        <section>
          <div className="flex items-center gap-2 mb-3">
            <span className="w-6 h-6 rounded-md bg-violet-500/20 flex items-center justify-center text-[10px] font-bold text-violet-400">B</span>
            <h2 className="text-sm font-bold text-white">Formularios de Reevaluación (FUR)</h2>
            <span className="text-[10px] text-slate-500 ml-1">Por Diagnóstico</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            {CATEGORY_B.map((doc) => (
              <DocCard
                key={doc.key}
                doc={doc}
                status={documentStatuses[doc.key] || 'pendiente'}
                onEdit={() => setSelectedDocument(doc.key)}
              />
            ))}
          </div>
        </section>

        {/* Category C: Gestión Curricular y Trabajo Colaborativo (IntegratePIE Killer) */}
        <section>
          <div className="flex items-center gap-2 mb-3">
            <span className="w-6 h-6 rounded-md bg-emerald-500/20 flex items-center justify-center text-[10px] font-bold text-emerald-400">C</span>
            <h2 className="text-sm font-bold text-white">Gestión Curricular y Trabajo Colaborativo</h2>
            <span className="text-[10px] text-slate-500 ml-1">Decreto 83 / DUA & Co-Enseñanza</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            {CATEGORY_C.map((doc) => (
              <DocCard
                key={doc.key}
                doc={doc}
                status={documentStatuses[doc.key] || 'pendiente'}
                onEdit={() => setSelectedDocument(doc.key)}
              />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

// ── Document Card ────────────────────────────────────────────────
function DocCard({ doc, status, onEdit }) {
  const Icon = doc.icon;
  const lastModified = status !== 'pendiente'
    ? new Date().toLocaleDateString('es-CL', { day: '2-digit', month: 'short', year: 'numeric' })
    : null;

  return (
    <div className="group bg-[#11141e] border border-white/10 rounded-2xl p-4 flex flex-col gap-3 hover:border-cyan-500/30 hover:shadow-lg hover:shadow-cyan-500/5 transition-all duration-200">
      <div className="flex items-start justify-between">
        <div className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center">
          <Icon size={18} className="text-slate-300" />
        </div>
        <StatusBadge status={status} />
      </div>

      <div className="flex-1">
        <h3 className="text-sm font-semibold text-white leading-tight">{doc.name}</h3>
        {doc.subtitle && <p className="text-[10px] text-slate-500 mt-0.5">{doc.subtitle}</p>}
        <p className="text-[11px] text-slate-400 mt-1.5 leading-relaxed line-clamp-2">{doc.desc}</p>
      </div>

      <div className="flex items-center justify-between mt-auto pt-2 border-t border-white/5">
        {lastModified ? (
          <span className="text-[10px] text-slate-500">Editado {lastModified}</span>
        ) : (
          <span className="text-[10px] text-slate-600">Sin ediciones</span>
        )}
        <button
          onClick={onEdit}
          className="px-3 py-1 rounded-lg bg-cyan-500/10 text-cyan-400 text-[11px] font-semibold hover:bg-cyan-500/20 transition"
        >
          Editar
        </button>
      </div>
    </div>
  );
}
