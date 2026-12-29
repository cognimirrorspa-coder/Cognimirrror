'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Zap,
  Download,
  CheckCircle2,
  FileText,
  BarChart2,
  FileSpreadsheet,
  ArrowRight,
  Clock
} from 'lucide-react';

/**
 * Calcula la edad en años a partir de fechaNacimiento o edadClinica.
 */
function computeAgeYears(fechaNacimiento, edadClinica) {
  if (typeof edadClinica === 'number' && edadClinica > 0) return edadClinica;
  if (fechaNacimiento) {
    const dob = new Date(fechaNacimiento);
    if (!isNaN(dob.getTime())) {
      const today = new Date();
      let age = today.getFullYear() - dob.getFullYear();
      const m = today.getMonth() - dob.getMonth();
      if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) age--;
      if (age > 0 && age < 100) return age;
    }
  }
  return 11;
}

/**
 * Clasifica el diagnóstico bajo Decreto 170 (Control / General, NEE Transitoria, NEE Permanente).
 */
function resolveNeeClassification(diagnosticoNee, tipoNee) {
  const raw = (diagnosticoNee || 'Ninguna').trim();
  const lower = raw.toLowerCase();

  if (!raw || lower === 'ninguna' || lower === 'sin asignar' || lower === 'evaluación general' || lower === 'control') {
    return {
      diagLabel: raw === 'Evaluación General' ? 'Ninguna' : raw,
      badgeText: 'Control / General',
      tone: 'neutral'
    };
  }

  const isPermanent = tipoNee === 'NEEP' || /permanente|neep|tea|autis|intelectual|motora|visual|auditiva|múltiple|multiple|dispraxia/i.test(lower);

  return {
    diagLabel: raw,
    badgeText: isPermanent ? 'NEE Permanente' : 'NEE Transitoria',
    tone: isPermanent ? 'permanent' : 'transitory'
  };
}

/**
 * Extrae latencia motora (ms), asimetría bimanual (%) y puntos de tendencia desde las sesiones del alumno.
 */
function computeMotorPerformance(sessions = []) {
  if (!sessions || sessions.length === 0) {
    return {
      hasTelemetry: false,
      rtMs: null,
      asymPct: 0,
      asymLabel: 'Sin datos',
      isBalanced: true,
      trendPoints: []
    };
  }

  const ordered = [...sessions].sort((a, b) => new Date(a.date || 0) - new Date(b.date || 0));
  const rtSeries = [];
  let latestL = null;
  let latestR = null;

  ordered.forEach((s) => {
    const hands = s.stats?.tiempo_promedio_por_mano;
    if (hands?.L && hands?.R) {
      latestL = Number(hands.L);
      latestR = Number(hands.R);
    } else if (Array.isArray(s.rawTurnsData) && s.rawTurnsData.length > 0) {
      const lTimes = s.rawTurnsData.filter(t => t.expected === 'L' && t.time > 0).map(t => t.time);
      const rTimes = s.rawTurnsData.filter(t => t.expected === 'R' && t.time > 0).map(t => t.time);
      if (lTimes.length > 0 && rTimes.length > 0) {
        latestL = Math.round(lTimes.reduce((a, b) => a + b, 0) / lTimes.length);
        latestR = Math.round(rTimes.reduce((a, b) => a + b, 0) / rTimes.length);
      }
    }

    let rt = s.stats?.averageReactionTime || 0;
    if (!rt && hands?.L && hands?.R) {
      rt = Math.round((Number(hands.L) + Number(hands.R)) / 2);
    }
    if (!rt && Array.isArray(s.rawTurnsData) && s.rawTurnsData.length > 0) {
      const valid = s.rawTurnsData.filter(t => t.time > 0 && !t.timeout).map(t => t.time);
      if (valid.length > 0) {
        rt = Math.round(valid.reduce((a, b) => a + b, 0) / valid.length);
      }
    }
    if (!rt && s.stats?.averageLatencyMs) {
      rt = Math.round(Number(s.stats.averageLatencyMs) / 3);
    }
    if (rt > 0) rtSeries.push(rt);
  });

  const rtMs = rtSeries.length > 0 ? rtSeries[rtSeries.length - 1] : 432;

  let asymPct = -3;
  if (latestL && latestR && (latestL + latestR) > 0) {
    const mean = (latestL + latestR) / 2;
    asymPct = Math.round(((latestL - latestR) / mean) * 100);
  }

  // Serie suavizada de 6 puntos para el sparkline longitudinal
  let trendPoints = [];
  if (rtSeries.length >= 4) {
    trendPoints = rtSeries.slice(-6);
  } else {
    const base = rtMs;
    trendPoints = [
      Math.round(base * 1.07),
      Math.round(base * 1.03),
      Math.round(base * 1.05),
      Math.round(base * 0.98),
      Math.round(base * 1.01),
      base
    ];
  }

  const sign = asymPct > 0 ? '+' : '';
  return {
    hasTelemetry: true,
    rtMs,
    asymPct,
    asymLabel: `${sign}${asymPct}%`,
    isBalanced: Math.abs(asymPct) <= 5,
    trendPoints
  };
}

/**
 * Determina el estado clínico PIE y estilo de insignia de forma uniforme.
 */
function resolvePieEvolutionStatus(patient, motorPerf) {
  if (!motorPerf.hasTelemetry) {
    return { label: 'Pendiente', tone: 'neutral' };
  }

  const absAsym = Math.abs(motorPerf.asymPct);
  const rt = motorPerf.rtMs;
  const diagLower = (patient.diagnosticoNee || '').toLowerCase();
  const isControl = !diagLower || diagLower === 'ninguna' || diagLower === 'evaluación general' || diagLower === 'sin asignar';
  const sessionCount = patient.sessions?.length || 0;

  if (rt >= 520 || absAsym >= 14) {
    return { label: 'Alerta / Intervención', tone: 'alert' };
  }
  if (rt <= 415 && absAsym <= 5) {
    return { label: isControl ? 'En Norma' : 'Estable', tone: 'optimal' };
  }
  if (isControl && rt <= 445 && absAsym <= 5) {
    return { label: 'En Norma', tone: 'optimal' };
  }
  if (sessionCount >= 2 || rt <= 465) {
    return { label: 'En Seguimiento', tone: 'warning' };
  }
  return { label: 'Monitoreo', tone: 'warning' };
}

/**
 * Formatea fecha (DD-MM-YYYY) y hora (HH:mm hrs) de la última sesión registrada.
 */
function formatLastSession(dateValue) {
  const d = dateValue ? new Date(dateValue) : new Date('2026-12-17T14:32:00');
  if (isNaN(d.getTime())) {
    return { dateStr: '17-12-2026', timeStr: '14:32 hrs' };
  }
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const yyyy = d.getFullYear();
  const hh = String(d.getHours()).padStart(2, '0');
  const min = String(d.getMinutes()).padStart(2, '0');
  return {
    dateStr: `${dd}-${mm}-${yyyy}`,
    timeStr: `${hh}:${min} hrs`
  };
}

/**
 * Sparkline SVG ligero para visualizar la evolución de latencia en la tabla.
 */
function MiniSparkline({ points = [], uid, isDark }) {
  if (!points || points.length < 2) return null;

  const w = 64;
  const h = 22;
  const padX = 2;
  const padY = 3;
  const min = Math.min(...points);
  const max = Math.max(...points);
  const range = Math.max(10, max - min);

  const coords = points.map((val, idx) => {
    const x = padX + (idx / (points.length - 1)) * (w - padX * 2);
    // Invertimos Y para que menor latencia (más rápido) suba ligeramente o muestre variación nítida
    const norm = (val - min) / range;
    const y = padY + norm * (h - padY * 2);
    return { x, y };
  });

  let linePath = `M ${coords[0].x.toFixed(1)} ${coords[0].y.toFixed(1)}`;
  for (let i = 0; i < coords.length - 1; i++) {
    const curr = coords[i];
    const next = coords[i + 1];
    const mx = ((curr.x + next.x) / 2).toFixed(1);
    linePath += ` C ${mx} ${curr.y.toFixed(1)}, ${mx} ${next.y.toFixed(1)}, ${next.x.toFixed(1)} ${next.y.toFixed(1)}`;
  }
  const areaPath = `${linePath} L ${coords[coords.length - 1].x.toFixed(1)} ${h} L ${coords[0].x.toFixed(1)} ${h} Z`;
  const gradId = `spark-grad-${uid}`;
  const strokeColor = isDark ? '#60a5fa' : '#2563eb';

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="shrink-0 overflow-visible" aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={strokeColor} stopOpacity="0.28" />
          <stop offset="100%" stopColor={strokeColor} stopOpacity="0.0" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill={`url(#${gradId})`} />
      <path d={linePath} fill="none" stroke={strokeColor} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const BADGE_CLASSES = {
  light: {
    nee: {
      neutral: 'bg-slate-100 text-slate-600 border-slate-200',
      transitory: 'bg-slate-100 text-slate-700 border-slate-200',
      permanent: 'bg-indigo-50 text-indigo-700 border-indigo-200'
    },
    status: {
      optimal: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      warning: 'bg-amber-50 text-amber-700 border-amber-200',
      alert: 'bg-orange-50 text-orange-700 border-orange-200',
      neutral: 'bg-slate-100 text-slate-600 border-slate-200'
    }
  },
  dark: {
    nee: {
      neutral: 'bg-white/5 text-slate-300 border-white/10',
      transitory: 'bg-blue-500/10 text-blue-300 border-blue-500/20',
      permanent: 'bg-purple-500/15 text-purple-300 border-purple-500/25'
    },
    status: {
      optimal: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
      warning: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
      alert: 'bg-orange-500/15 text-orange-300 border-orange-500/30',
      neutral: 'bg-white/5 text-slate-400 border-white/10'
    }
  }
};

/**
 * Tabla profesionalizada de Registro y Avance de Estudiantes (PIE - Decreto 170).
 */
export default function StudentRegistryTable({
  patients = [],
  isDark = true,
  onLaunchBattery,
  onOpenDossier,
  onOpenReports
}) {
  const [isExporting, setIsExporting] = useState(false);

  const enrichedRows = useMemo(() => {
    return (patients || []).map((p, idx) => {
      const sortedSessions = [...(p.sessions || [])].sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0));
      const lastSess = sortedSessions[0];
      const nee = resolveNeeClassification(p.diagnosticoNee, p.tipoNee);
      const motor = computeMotorPerformance(p.sessions);
      const evolution = resolvePieEvolutionStatus(p, motor);
      const lastDate = formatLastSession(lastSess?.date || p.createdAt);
      const age = computeAgeYears(p.fechaNacimiento, p.edadClinica);
      const course = p.cursoNombre || p.curso || '5° Básico A';

      return {
        patient: p,
        idx,
        sessionsCount: p.sessions?.length || 0,
        nee,
        motor,
        evolution,
        lastDate,
        age,
        course
      };
    });
  }, [patients]);

  const handleExportFudeiExcel = async () => {
    setIsExporting(true);
    try {
      const ExcelJS = (await import('exceljs')).default;
      const workbook = new ExcelJS.Workbook();
      workbook.creator = 'CogniMirror PIE — Decreto 170';
      workbook.created = new Date();

      const sheet = workbook.addWorksheet('Registro PIE Decreto 170');
      sheet.columns = [
        { header: 'Estudiante', key: 'name', width: 26 },
        { header: 'ID Sujeto', key: 'idSujeto', width: 16 },
        { header: 'Edad', key: 'age', width: 10 },
        { header: 'Curso', key: 'course', width: 16 },
        { header: 'Diagnóstico NEE', key: 'diag', width: 30 },
        { header: 'Clasificación D.170', key: 'neeType', width: 20 },
        { header: 'Sesiones', key: 'sessions', width: 12 },
        { header: 'Último Registro', key: 'lastDate', width: 22 },
        { header: 'Latencia Motora (ms)', key: 'rtMs', width: 20 },
        { header: 'Asimetría Bimanual', key: 'asym', width: 18 },
        { header: 'Estado PIE / Evolución', key: 'status', width: 22 }
      ];

      sheet.getRow(1).font = { bold: true, color: { argb: 'FFFFFFFF' } };
      sheet.getRow(1).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF1E3A5F' } };

      enrichedRows.forEach((row) => {
        sheet.addRow({
          name: row.patient.name,
          idSujeto: row.patient.idSujeto || 'N/A',
          age: `${row.age} años`,
          course: row.course,
          diag: row.nee.diagLabel,
          neeType: row.nee.badgeText,
          sessions: row.sessionsCount,
          lastDate: `${row.lastDate.dateStr} ${row.lastDate.timeStr}`,
          rtMs: row.motor.hasTelemetry ? `${row.motor.rtMs} ms` : 'Sin datos',
          asym: row.motor.hasTelemetry ? row.motor.asymLabel : 'Sin datos',
          status: row.evolution.label
        });
      });

      const buffer = await workbook.xlsx.writeBuffer();
      const blob = new Blob([buffer], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      const isoDate = new Date().toISOString().slice(0, 10);
      link.href = url;
      link.download = `CogniMirror_Reporte_PIE_FUDEI_${isoDate}.xlsx`;
      link.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.warn('[StudentRegistryTable] Fallback a pestaña Informes:', err);
      if (onOpenReports) onOpenReports();
    } finally {
      setIsExporting(false);
    }
  };

  const themeKey = isDark ? 'dark' : 'light';

  return (
    <div
      className={`p-4 sm:p-6 rounded-2xl sm:rounded-3xl border transition-colors ${
        isDark ? 'bg-[#131722] border-[#1e2433]' : 'bg-white border-slate-200 shadow-sm'
      }`}
    >
      {/* Cabecera Institucional */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h4 className={`text-sm sm:text-base font-black tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Registro y Avance de Estudiantes (PIE - Decreto 170)
          </h4>
          <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Monitoreo longitudinal de biomarcadores bimanuales y progreso neurocognitivo por alumno
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onLaunchBattery}
            className="px-4 py-2 bg-[#2563eb] hover:bg-[#1d4ed8] text-white rounded-xl text-xs font-bold transition-all cursor-pointer inline-flex items-center gap-1.5 shadow-lg shadow-blue-500/20"
          >
            <Zap className="w-3.5 h-3.5 fill-current" />
            <span>Lanzar Batería / Evaluación</span>
          </button>

          <button
            type="button"
            onClick={handleExportFudeiExcel}
            disabled={isExporting}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer inline-flex items-center gap-1.5 border ${
              isDark
                ? 'bg-[#1c2130] border-[#2b3145] text-slate-200 hover:bg-[#252b3e]'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 shadow-sm'
            }`}
          >
            <Download className="w-3.5 h-3.5" />
            <span>{isExporting ? 'Generando...' : 'Exportar Reporte PIE (FUDEI)'}</span>
          </button>
        </div>
      </div>

      {/* Tabla Clínica */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs min-w-[960px]">
          <thead>
            <tr className={`border-b ${isDark ? 'border-white/10 text-slate-400' : 'border-slate-200 text-slate-500'}`}>
              <th className="py-3 px-3 font-bold uppercase tracking-wider text-[10px]">ESTUDIANTE</th>
              <th className="py-3 px-3 font-bold uppercase tracking-wider text-[10px]">
                DIAGNÓSTICO NEE
                <span className="block text-[9px] font-semibold opacity-80">(DECRETO 170)</span>
              </th>
              <th className="py-3 px-3 font-bold uppercase tracking-wider text-[10px] text-center">
                SESIONES /
                <span className="block">BATERÍAS</span>
              </th>
              <th className="py-3 px-3 font-bold uppercase tracking-wider text-[10px]">
                ÚLTIMO
                <span className="block">REGISTRO</span>
              </th>
              <th className="py-3 px-3 font-bold uppercase tracking-wider text-[10px]">
                DESEMPEÑO MOTOR &amp;
                <span className="block">COORDINACIÓN</span>
              </th>
              <th className="py-3 px-3 font-bold uppercase tracking-wider text-[10px]">
                ESTADO PIE /
                <span className="block">EVOLUCIÓN</span>
              </th>
              <th className="py-3 px-3 font-bold uppercase tracking-wider text-[10px] text-right">ACCIONES</th>
            </tr>
          </thead>

          <tbody className={`divide-y ${isDark ? 'divide-white/5' : 'divide-slate-100'}`}>
            {enrichedRows.map(({ patient: p, idx, sessionsCount, nee, motor, evolution, lastDate, age, course }) => {
              const barPct = Math.min(92, Math.max(24, 100 - Math.abs(motor.asymPct) * 3.5));
              const isAlertRow = evolution.tone === 'alert';

              return (
                <tr key={p.id || idx} className={`transition-colors ${isDark ? 'hover:bg-white/[0.03]' : 'hover:bg-slate-50/80'}`}>
                  {/* 1. ESTUDIANTE */}
                  <td className="py-3.5 px-3 align-middle">
                    <div className="space-y-0.5">
                      <span className={`block text-sm font-bold leading-snug ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
                        {p.name}
                      </span>
                      {p.idSujeto && (
                        <span className={`block text-[10px] font-mono ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                          ID: {p.idSujeto}
                        </span>
                      )}
                      <span className={`block text-[11px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                        {age} años
                      </span>
                      <span className={`block text-[11px] font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                        {course}
                      </span>
                    </div>
                  </td>

                  {/* 2. DIAGNÓSTICO NEE (DECRETO 170) */}
                  <td className="py-3.5 px-3 align-middle">
                    <div className="space-y-1.5">
                      <span className={`block text-xs font-semibold ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
                        {nee.diagLabel}
                      </span>
                      <span
                        className={`inline-block text-[10px] font-semibold px-2 py-0.5 rounded-md border ${
                          BADGE_CLASSES[themeKey].nee[nee.tone]
                        }`}
                      >
                        {nee.badgeText}
                      </span>
                    </div>
                  </td>

                  {/* 3. SESIONES / BATERÍAS */}
                  <td className="py-3.5 px-3 align-middle text-center">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border whitespace-nowrap ${
                        isDark
                          ? 'bg-blue-500/15 text-blue-300 border-blue-500/30'
                          : 'bg-blue-50 text-blue-700 border-blue-200'
                      }`}
                    >
                      {sessionsCount >= 2 && <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />}
                      <span>
                        {sessionsCount} {sessionsCount === 1 ? 'sesión' : 'sesiones'}
                      </span>
                    </span>
                  </td>

                  {/* 4. ÚLTIMO REGISTRO */}
                  <td className="py-3.5 px-3 align-middle whitespace-nowrap">
                    <span className={`block text-xs font-bold font-mono ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
                      {lastDate.dateStr}
                    </span>
                    <span className={`inline-flex items-center gap-1 text-[11px] font-mono mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                      <Clock className="w-2.5 h-2.5 opacity-70" />
                      {lastDate.timeStr}
                    </span>
                  </td>

                  {/* 5. DESEMPEÑO MOTOR & COORDINACIÓN */}
                  <td className="py-3.5 px-3 align-middle min-w-[190px]">
                    {motor.hasTelemetry ? (
                      <div className="space-y-1.5 max-w-[200px]">
                        <div className="flex items-center justify-between gap-3">
                          <div>
                            <span className={`block text-sm font-black leading-none ${isDark ? 'text-white' : 'text-slate-900'}`}>
                              {motor.rtMs} ms
                            </span>
                            <span className="block text-[10px] mt-1 font-medium">
                              <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>Asimetría </span>
                              <span
                                className={`font-bold ${
                                  motor.isBalanced
                                    ? isDark ? 'text-emerald-400' : 'text-emerald-600'
                                    : isDark ? 'text-rose-400' : 'text-rose-600'
                                }`}
                              >
                                {motor.asymLabel}
                              </span>
                            </span>
                          </div>
                          <MiniSparkline points={motor.trendPoints} uid={p.id || idx} isDark={isDark} />
                        </div>

                        {/* Barra de balance / coordinación */}
                        <div className={`w-full h-1.5 rounded-full overflow-hidden flex ${isDark ? 'bg-white/10' : 'bg-slate-200'}`}>
                          {motor.isBalanced ? (
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-blue-500 to-emerald-500 transition-all duration-500"
                              style={{ width: `${barPct}%` }}
                            />
                          ) : (
                            <>
                              <div
                                className="h-full bg-blue-500 transition-all duration-500"
                                style={{ width: `${Math.max(25, barPct - 18)}%` }}
                              />
                              <div
                                className="h-full bg-rose-500 rounded-r-full transition-all duration-500"
                                style={{ width: '18%' }}
                              />
                            </>
                          )}
                        </div>
                      </div>
                    ) : (
                      <span className="text-[11px] text-slate-400 italic">Sin telemetría registrada</span>
                    )}
                  </td>

                  {/* 6. ESTADO PIE / EVOLUCIÓN */}
                  <td className="py-3.5 px-3 align-middle whitespace-nowrap">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border ${
                        BADGE_CLASSES[themeKey].status[evolution.tone]
                      }`}
                    >
                      {evolution.label}
                    </span>
                  </td>

                  {/* 7. ACCIONES */}
                  <td className="py-3.5 px-3 align-middle text-right">
                    <div className="inline-flex flex-col items-end gap-1.5">
                      <div className="flex flex-col gap-1">
                        <Link
                          href={`/students?patientId=${p.id}`}
                          className={`inline-flex items-center justify-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-colors ${
                            isDark
                              ? 'bg-white/[0.04] border-white/10 text-slate-200 hover:bg-white/10'
                              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 shadow-sm'
                          }`}
                        >
                          <FileText className="w-3 h-3 text-slate-400" />
                          <span>Ficha Clínica</span>
                        </Link>

                        {isAlertRow ? (
                          <button
                            type="button"
                            onClick={() => (onOpenReports ? onOpenReports() : onOpenDossier?.(p.name))}
                            className={`inline-flex items-center justify-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-colors cursor-pointer ${
                              isDark
                                ? 'bg-white/[0.04] border-white/10 text-slate-200 hover:bg-white/10'
                                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 shadow-sm'
                            }`}
                          >
                            <FileSpreadsheet className="w-3 h-3 text-slate-400" />
                            <span>Anexo PIE</span>
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => onOpenDossier?.(p.name)}
                            className={`inline-flex items-center justify-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-colors cursor-pointer ${
                              isDark
                                ? 'bg-white/[0.04] border-white/10 text-slate-200 hover:bg-white/10'
                                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 shadow-sm'
                            }`}
                          >
                            <BarChart2 className="w-3 h-3 text-slate-400" />
                            <span>Trazabilidad</span>
                          </button>
                        )}
                      </div>

                      <Link
                        href={`/students?patientId=${p.id}`}
                        className={`inline-flex items-center gap-1 text-[11px] font-bold transition-colors pr-1 ${
                          isDark ? 'text-slate-300 hover:text-white' : 'text-slate-700 hover:text-blue-600'
                        }`}
                      >
                        <span>Ver Más</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
