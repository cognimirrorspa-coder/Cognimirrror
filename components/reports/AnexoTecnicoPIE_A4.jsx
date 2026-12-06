'use client';

import React from 'react';
import { Printer, ArrowLeft } from 'lucide-react';

/**
 * ============================================================================
 * COMPONENTE: ANEXO TÉCNICO DE TELEMETRÍA NEUROCOGNITIVA Y SEGUIMIENTO PIE
 * Formato Estricto: 1 Página A4 (@media print) · Colegio Puerto Montt
 * Conforme a Decreto Supremo N° 170 / DUA Decreto 83 (MINEDUC)
 * ============================================================================
 */
export default function AnexoTecnicoPIE_A4({
  onBack,
  customData = null
}) {
  // Datos oficiales estandarizados para Mateo Silva Gómez (Colegio Puerto Montt)
  const d = {
    establecimiento: 'Colegio Puerto Montt (Calle Egaña, Puerto Montt)',
    coordinacionPie: 'Waleska Ruiz',
    estudiante: 'Mateo Silva Gómez',
    curso: '1° Básico A',
    edad_estudiante: '6 años 8 meses',
    diagnostico: 'Trastorno por Déficit Atencional (TDAH) – Carácter Transitorio',
    fecha_inicio_periodo: '04/08/2026',
    fecha_fin_periodo: '16/10/2026',
    total_sesiones: 6,
    dispositivo: 'Smart Cube IoT (Sincronización BLE Calibrada < 2ms)',
    fecha_actual: '22 de Octubre de 2026',
    id_documento_corto: 'CM-CPM-2026-084',
    codigo_corfo: '26INI-317026',
    latencia_inicial_ms: '482 ms',
    latencia_actual_ms: '378 ms',
    variacion_latencia: '-21.6%',
    sd_ms: '±28 ms',
    errores_iniciales: '5 fallos (68.7% inhibición)',
    errores_actuales: '1 fallo (93.8% inhibición)',
    porcentaje_inhibicion_exitosa: '93.8%',
    falsas_alarmas: '1 de 16 ensayos No-Go',
    delta_inicial_ms: 'Delta: 74 ms (Prevalencia R)',
    delta_actual_ms: 'Delta: 22 ms (Bilateral compensado)',
    ms_izquierda: '389 ms',
    ms_derecha: '367 ms',
    span_inicial: '3',
    span_actual: '5',
    dias_registrados: 24,
    porcentaje_verde: 71,
    porcentaje_amarillo: 21,
    porcentaje_rojo: 8,
    umbral_fatiga_ms: '450',
    hash_registro: '7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069',
    ...customData
  };

  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  // Datos para los gráficos SVG de las 6 sesiones
  const lineSeries = [
    { s: 'S1', ms: 482, x: 35, y: 25 },
    { s: 'S2', ms: 454, x: 90, y: 39 },
    { s: 'S3', ms: 428, x: 145, y: 52 },
    { s: 'S4', ms: 406, x: 200, y: 63 },
    { s: 'S5', ms: 391, x: 255, y: 71 },
    { s: 'S6', ms: 378, x: 310, y: 77 }
  ];

  const barSeries = [
    { s: 'S1', aciertos: 11, fallos: 5 },
    { s: 'S2', aciertos: 12, fallos: 4 },
    { s: 'S3', aciertos: 13, fallos: 3 },
    { s: 'S4', aciertos: 14, fallos: 2 },
    { s: 'S5', aciertos: 15, fallos: 1 },
    { s: 'S6', aciertos: 15, fallos: 1 }
  ];

  return (
    <div className="min-h-screen bg-slate-100 py-0 sm:py-6 text-[#111827] font-sans antialiased flex flex-col items-center">
      
      {/* ── BARRA SUPERIOR DE ACCIONES EN PANTALLA (OCULTA AL IMPRIMIR) ── */}
      <div className="no-print w-full max-w-[210mm] mb-4 px-4 flex items-center justify-between bg-white border border-slate-300 rounded-md p-3 shadow-sm">
        <div className="flex items-center gap-3">
          {onBack && (
            <button
              onClick={onBack}
              className="flex items-center gap-1.5 text-xs font-bold text-slate-700 hover:text-slate-900 border border-slate-300 rounded px-2.5 py-1.5 bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Volver</span>
            </button>
          )}
          <div>
            <span className="text-xs font-bold text-[#1e3a8a] block">
              Vista Previa: Anexo Técnico Decreto 170 (A4)
            </span>
            <span className="text-[11px] text-slate-500 block">
              Muestra ilustrativa: Colegio Puerto Montt · 1 Página A4 Exacta
            </span>
          </div>
        </div>

        <button
          onClick={handlePrint}
          className="flex items-center gap-2 bg-[#1e3a8a] hover:bg-[#172e6f] text-white font-bold text-xs px-4 py-2 rounded shadow transition-colors cursor-pointer"
        >
          <Printer className="w-4 h-4" />
          <span>Imprimir / Guardar PDF (A4)</span>
        </button>
      </div>

      {/* ── HOJA A4 IMPRIMIBLE EXACTA (210mm x 297mm) ── */}
      <div 
        id="anexo-tecnico-a4-page"
        className="a4-sheet bg-white w-full max-w-[210mm] min-h-[297mm] p-[10mm] sm:p-[12mm] border sm:border-slate-300 shadow-sm sm:shadow-md flex flex-col justify-between"
        style={{
          boxSizing: 'border-box',
          backgroundColor: '#ffffff',
          color: '#111827'
        }}
      >
        <div className="flex flex-col gap-[7px]">
          
          {/* ════ A. ENCABEZADO OFICIAL CON LOGO COGNIMIRROR ════ */}
          <header className="border-b-2 border-[#1e3a8a] pb-2 flex items-start justify-between">
            <div className="flex items-center gap-2.5 max-w-[70%]">
              <img 
                src="/logo.png" 
                alt="CogniMirror" 
                className="w-9 h-9 object-contain shrink-0" 
              />
              <div>
                <h1 className="text-[12.5pt] font-black tracking-tight text-[#111827] uppercase leading-tight">
                  Informe de Telemetría Neurocognitiva y Seguimiento PIE
                </h1>
                <p className="text-[8.8pt] font-medium text-[#1e3a8a] leading-snug">
                  Anexo Técnico de Evidencia Cuantitativa – Decreto Supremo N° 170 (MINEDUC)
                </p>
              </div>
            </div>
            <div className="text-right text-[7.8pt] text-[#4b5563] leading-tight flex flex-col items-end">
              <span className="font-semibold text-[#111827]">
                Proyecto I+D CORFO Región de Los Lagos | Código: {d.codigo_corfo}
              </span>
              <span>Fecha de emisión: {d.fecha_actual}</span>
              <span className="font-mono text-[7.5pt] font-bold text-[#1e3a8a]">ID Documento: {d.id_documento_corto}</span>
            </div>
          </header>

          {/* ════ B. TABLA DE IDENTIFICACIÓN ════ */}
          <section>
            <table className="w-full border-collapse border border-[#d1d5db] text-[8pt] leading-tight">
              <tbody>
                <tr className="border-b border-[#d1d5db]">
                  <td className="w-[18%] bg-[#f9fafb] p-1 font-bold text-[#374151] border-r border-[#d1d5db]">Establecimiento:</td>
                  <td className="w-[42%] p-1 font-semibold border-r border-[#d1d5db]">{d.establecimiento}</td>
                  <td className="w-[18%] bg-[#f9fafb] p-1 font-bold text-[#374151] border-r border-[#d1d5db]">Coordinación PIE:</td>
                  <td className="w-[22%] p-1">{d.coordinacionPie}</td>
                </tr>
                <tr className="border-b border-[#d1d5db]">
                  <td className="bg-[#f9fafb] p-1 font-bold text-[#374151] border-r border-[#d1d5db]">Estudiante:</td>
                  <td className="p-1 font-bold text-[#111827] border-r border-[#d1d5db]">
                    {d.estudiante} <span className="font-normal text-[#4b5563]">| Curso: {d.curso} | Edad: {d.edad_estudiante}</span>
                  </td>
                  <td className="bg-[#f9fafb] p-1 font-bold text-[#374151] border-r border-[#d1d5db]">Período Registrado:</td>
                  <td className="p-1">{d.fecha_inicio_periodo} al {d.fecha_fin_periodo} ({d.total_sesiones} sesiones)</td>
                </tr>
                <tr>
                  <td className="bg-[#f9fafb] p-1 font-bold text-[#374151] border-r border-[#d1d5db]">Diagnóstico NEE:</td>
                  <td className="p-1 font-semibold border-r border-[#d1d5db]">{d.diagnostico}</td>
                  <td className="bg-[#f9fafb] p-1 font-bold text-[#374151] border-r border-[#d1d5db]">Dispositivo:</td>
                  <td className="p-1 text-[7.5pt]">{d.dispositivo}</td>
                </tr>
              </tbody>
            </table>
          </section>

          {/* ════ C. SECCIÓN 1: RESULTADOS PSICOMÉTRICOS Y VISOMOTORES ════ */}
          <section className="flex flex-col gap-1">
            <div className="flex items-baseline justify-between border-b border-[#e5e7eb] pb-0.5">
              <h2 className="text-[9.5pt] font-black uppercase text-[#1e3a8a] tracking-wide">
                1. Resultados Psicométricos y Visomotores (Telemetría IoT)
              </h2>
              <span className="text-[7pt] uppercase font-bold text-[#6b7280]">
                Métricas Cuantitativas de Precisión Sub-Milimétrica
              </span>
            </div>
            
            <p className="text-[8pt] text-[#374151] italic leading-tight">
              &ldquo;Evaluación ejecutada bajo modalidad de Evaluación Sigilosa (Stealth Assessment) mediante manipulación física tridimensional, registrando tiempos de respuesta motora y control ejecutivo en milisegundos sin inducir ansiedad de prueba.&rdquo;
            </p>

            {/* TABLA DE 5 COLUMNAS */}
            <table className="w-full border-collapse border border-[#d1d5db] text-[7.5pt] leading-snug">
              <thead>
                <tr className="bg-[#f3f4f6] text-[#111827] border-b border-[#d1d5db]">
                  <th className="p-1 text-left font-bold border-r border-[#d1d5db] w-[26%]">Dimensión Evaluada</th>
                  <th className="p-1 text-left font-bold border-r border-[#d1d5db] w-[22%]">Paradigma Base</th>
                  <th className="p-1 text-center font-bold border-r border-[#d1d5db] w-[15%]">Línea Base (Sesión 1)</th>
                  <th className="p-1 text-center font-bold border-r border-[#d1d5db] w-[14%]">Estado Actual</th>
                  <th className="p-1 text-left font-bold w-[23%]">Variación / Interpretación</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[#e5e7eb]">
                  <td className="p-1 font-bold text-[#111827] border-r border-[#d1d5db]">Velocidad de Procesamiento y Reacción</td>
                  <td className="p-1 italic text-[#4b5563] border-r border-[#d1d5db]">Simple Reaction Time (SRT)</td>
                  <td className="p-1 text-center font-mono text-[#374151] border-r border-[#d1d5db]">{d.latencia_inicial_ms}</td>
                  <td className="p-1 text-center font-mono font-bold text-[#1e3a8a] border-r border-[#d1d5db]">{d.latencia_actual_ms}</td>
                  <td className="p-1">
                    <span className="font-bold text-[#111827]">{d.variacion_latencia}</span> (Latencia media; SD: {d.sd_ms}).
                  </td>
                </tr>
                <tr className="border-b border-[#e5e7eb] bg-[#fdfdfd]">
                  <td className="p-1 font-bold text-[#111827] border-r border-[#d1d5db]">Control Inhibitorio (Freno Motor)</td>
                  <td className="p-1 italic text-[#4b5563] border-r border-[#d1d5db]">Paradigma Go / No-Go</td>
                  <td className="p-1 text-center font-mono text-[#374151] border-r border-[#d1d5db]">{d.errores_iniciales}</td>
                  <td className="p-1 text-center font-mono font-bold text-[#1e3a8a] border-r border-[#d1d5db]">{d.errores_actuales}</td>
                  <td className="p-1">
                    <span className="font-bold text-[#111827]">{d.porcentaje_inhibicion_exitosa}</span> inhibición (Falsas alarmas: {d.falsas_alarmas}).
                  </td>
                </tr>
                <tr className="border-b border-[#e5e7eb]">
                  <td className="p-1 font-bold text-[#111827] border-r border-[#d1d5db]">Coordinación Bimanual y Lateralidad</td>
                  <td className="p-1 italic text-[#4b5563] border-r border-[#d1d5db]">Alternancia Interhemisférica</td>
                  <td className="p-1 text-center font-mono text-[#374151] border-r border-[#d1d5db]">{d.delta_inicial_ms}</td>
                  <td className="p-1 text-center font-mono font-bold text-[#1e3a8a] border-r border-[#d1d5db]">{d.delta_actual_ms}</td>
                  <td className="p-1">
                    M. Izq: {d.ms_izquierda} / M. Der: {d.ms_derecha} (Equilibrio bilateral).
                  </td>
                </tr>
                <tr>
                  <td className="p-1 font-bold text-[#111827] border-r border-[#d1d5db]">Amplitud de Memoria de Trabajo 3D</td>
                  <td className="p-1 italic text-[#4b5563] border-r border-[#d1d5db]">Corsi Block-Tapping Test</td>
                  <td className="p-1 text-center font-mono text-[#374151] border-r border-[#d1d5db]">{d.span_inicial} bloques</td>
                  <td className="p-1 text-center font-mono font-bold text-[#1e3a8a] border-r border-[#d1d5db]">{d.span_actual} bloques</td>
                  <td className="p-1">
                    Retención secuencial visoespacial tridimensional (+66.7%).
                  </td>
                </tr>
              </tbody>
            </table>

            {/* GRÁFICOS VECTORIALES LIMPIOS (2 COLUMNAS, HEIGHT EXACTO 120px) */}
            <div className="grid grid-cols-2 gap-3 mt-0.5" style={{ height: '125px' }}>
              
              {/* GRÁFICO 1: EVOLUCIÓN DE LATENCIA MOTRIZ */}
              <div className="border border-[#d1d5db] rounded-[2px] p-1 flex flex-col justify-between bg-white">
                <div className="flex items-center justify-between border-b border-[#f3f4f6] pb-0.5">
                  <span className="text-[7pt] font-bold text-[#111827] uppercase">
                    Curva de Evolución de Latencia Motriz (ms)
                  </span>
                  <span className="text-[6.5pt] text-[#4b5563]">Descenso Progresivo (-104 ms)</span>
                </div>
                
                <div className="w-full h-[95px] flex items-center justify-center">
                  <svg viewBox="0 0 340 100" className="w-full h-full" preserveAspectRatio="none">
                    {/* Guías y Eje Y */}
                    <line x1="30" y1="20" x2="330" y2="20" stroke="#f3f4f6" strokeWidth="1" />
                    <line x1="30" y1="50" x2="330" y2="50" stroke="#f3f4f6" strokeWidth="1" />
                    <line x1="30" y1="80" x2="330" y2="80" stroke="#f3f4f6" strokeWidth="1" />
                    
                    <text x="25" y="23" textAnchor="end" fontSize="7" fill="#6b7280" fontFamily="sans-serif">500 ms</text>
                    <text x="25" y="53" textAnchor="end" fontSize="7" fill="#6b7280" fontFamily="sans-serif">420 ms</text>
                    <text x="25" y="83" textAnchor="end" fontSize="7" fill="#6b7280" fontFamily="sans-serif">350 ms</text>

                    {/* Ejes principales */}
                    <line x1="30" y1="10" x2="30" y2="85" stroke="#9ca3af" strokeWidth="1" />
                    <line x1="30" y1="85" x2="335" y2="85" stroke="#9ca3af" strokeWidth="1" />

                    {/* Línea de tendencia */}
                    <polyline
                      fill="none"
                      stroke="#1e3a8a"
                      strokeWidth="2"
                      points={lineSeries.map(p => `${p.x},${p.y}`).join(' ')}
                    />

                    {/* Puntos y valores */}
                    {lineSeries.map((p, idx) => (
                      <g key={idx}>
                        <circle cx={p.x} cy={p.y} r="3" fill="#1e3a8a" />
                        <text x={p.x} y={p.y - 4} textAnchor="middle" fontSize="6.8" fontWeight="bold" fill="#1e3a8a">
                          {p.ms}
                        </text>
                        <text x={p.x} y="94" textAnchor="middle" fontSize="7" fill="#374151">
                          {p.s}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>
              </div>

              {/* GRÁFICO 2: CONTROL INHIBITORIO GO / NO-GO */}
              <div className="border border-[#d1d5db] rounded-[2px] p-1 flex flex-col justify-between bg-white">
                <div className="flex items-center justify-between border-b border-[#f3f4f6] pb-0.5">
                  <span className="text-[7pt] font-bold text-[#111827] uppercase">
                    Control Inhibitorio: Aciertos vs. Impulsividad
                  </span>
                  <div className="flex items-center gap-2 text-[6.5pt]">
                    <span className="flex items-center gap-1">
                      <span className="inline-block w-2 h-2 bg-[#1e3a8a]"></span> Acierto
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="inline-block w-2 h-2 bg-[#4b5563]"></span> Fallo No-Go
                    </span>
                  </div>
                </div>

                <div className="w-full h-[95px] flex items-center justify-center">
                  <svg viewBox="0 0 340 100" className="w-full h-full" preserveAspectRatio="none">
                    {/* Guías y Eje Y (Enteros) */}
                    <line x1="25" y1="15" x2="330" y2="15" stroke="#f3f4f6" strokeWidth="1" />
                    <line x1="25" y1="38" x2="330" y2="38" stroke="#f3f4f6" strokeWidth="1" />
                    <line x1="25" y1="61" x2="330" y2="61" stroke="#f3f4f6" strokeWidth="1" />
                    <line x1="25" y1="84" x2="330" y2="84" stroke="#9ca3af" strokeWidth="1" />

                    <text x="20" y="18" textAnchor="end" fontSize="7" fill="#6b7280" fontFamily="sans-serif">16</text>
                    <text x="20" y="41" textAnchor="end" fontSize="7" fill="#6b7280" fontFamily="sans-serif">12</text>
                    <text x="20" y="64" textAnchor="end" fontSize="7" fill="#6b7280" fontFamily="sans-serif">8</text>
                    <text x="20" y="87" textAnchor="end" fontSize="7" fill="#6b7280" fontFamily="sans-serif">0</text>

                    {/* Eje Y línea */}
                    <line x1="25" y1="10" x2="25" y2="84" stroke="#9ca3af" strokeWidth="1" />

                    {/* Barras por sesión */}
                    {barSeries.map((b, idx) => {
                      const groupX = 40 + idx * 48;
                      const aciertoH = (b.aciertos / 16) * 69;
                      const falloH = (b.fallos / 16) * 69;
                      return (
                        <g key={idx}>
                          {/* Barra Acierto */}
                          <rect
                            x={groupX}
                            y={84 - aciertoH}
                            width="14"
                            height={aciertoH}
                            fill="#1e3a8a"
                          />
                          <text x={groupX + 7} y={80 - aciertoH} textAnchor="middle" fontSize="6.5" fill="#1e3a8a" fontWeight="bold">
                            {b.aciertos}
                          </text>

                          {/* Barra Fallo */}
                          <rect
                            x={groupX + 16}
                            y={84 - falloH}
                            width="14"
                            height={falloH}
                            fill="#4b5563"
                          />
                          <text x={groupX + 23} y={80 - falloH} textAnchor="middle" fontSize="6.5" fill="#4b5563" fontWeight="bold">
                            {b.fallos}
                          </text>

                          {/* Etiqueta Sesión */}
                          <text x={groupX + 15} y="94" textAnchor="middle" fontSize="7" fill="#374151">
                            {b.s}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>

            </div>
          </section>

          {/* ════ D. SECCIÓN 2: REGISTRO CONTEXTUAL DE AULA ════ */}
          <section className="flex flex-col gap-0.5">
            <h2 className="text-[9pt] font-black uppercase text-[#1e3a8a] tracking-wide border-b border-[#e5e7eb] pb-0.5">
              2. Registro Contextual de Aula (Check-in Diario PIE)
            </h2>

            <div className="border border-[#d1d5db] bg-[#fafafa] p-1.5 text-[7.5pt] leading-tight flex flex-col gap-1">
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-bold text-[#111827]">Cobertura de registro: </span>
                  <span>{d.dias_registrados} jornadas evaluadas en aula de recursos.</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-[#111827]">Semáforo de Regulación:</span>
                  <span>Verde (Óptimo): <strong>{d.porcentaje_verde}%</strong></span>
                  <span className="text-[#9ca3af]">|</span>
                  <span>Amarillo (Alerta): <strong>{d.porcentaje_amarillo}%</strong></span>
                  <span className="text-[#9ca3af]">|</span>
                  <span>Rojo (Desreg.): <strong>{d.porcentaje_rojo}%</strong></span>
                </div>
              </div>

              {/* BARRA HORIZONTAL COMPACTA DEL SEMÁFORO */}
              <div className="w-full h-2 rounded-[1px] overflow-hidden flex border border-[#d1d5db]">
                <div style={{ width: `${d.porcentaje_verde}%` }} className="bg-[#1e3a8a] h-full" title={`Verde: ${d.porcentaje_verde}%`}></div>
                <div style={{ width: `${d.porcentaje_amarillo}%` }} className="bg-[#6b7280] h-full" title={`Amarillo: ${d.porcentaje_amarillo}%`}></div>
                <div style={{ width: `${d.porcentaje_rojo}%` }} className="bg-[#111827] h-full" title={`Rojo: ${d.porcentaje_rojo}%`}></div>
              </div>

              <p className="text-[7.2pt] text-[#374151] mt-0.5">
                <strong>Observación de cruce basal: </strong>
                Los registros de mayor latencia motora (&gt;{d.umbral_fatiga_ms} ms) y errores por anticipación coinciden con las jornadas reportadas con sueño irregular o ausencia de ingesta matutina en el check-in de ingreso.
              </p>
            </div>
          </section>

          {/* ════ E. SECCIÓN 3: SÍNTESIS TÉCNICA FUDEI Y DUA ════ */}
          <section className="border-l-4 border-[#1e3a8a] bg-[#f9fafb] border-t border-r border-b border-[#e5e7eb] p-2 text-[7.8pt] leading-snug flex flex-col gap-1.5">
            <div>
              <h3 className="font-bold text-[#1e3a8a] uppercase text-[8pt] tracking-wide">
                3. Síntesis Técnica para Formulario FUDEI y Adecuaciones (DUA)
              </h3>
            </div>

            <div>
              <h4 className="font-bold text-[#111827] text-[7.8pt]">
                1. Síntesis Evolutiva (Estado de Avance Decreto 170):
              </h4>
              <p className="text-[#374151] text-justify mt-0.5">
                &ldquo;Durante el período monitoreado, el estudiante presenta una evolución cuantitativa favorable en el funcionamiento ejecutivo. Se registra una estabilización en su velocidad de respuesta visomotora ({d.latencia_actual_ms}) y una reducción de respuestas impulsivas en pruebas de inhibición motora Go/No-Go ({d.porcentaje_inhibicion_exitosa} de logro). En tareas de memoria de trabajo visoespacial (Corsi 3D), alcanza una retención secuencial de {d.span_actual} elementos, evidenciando que su canal de procesamiento visual-manipulativo constituye su principal fortaleza cognitiva frente a estímulos puramente verbales.&rdquo;
              </p>
            </div>

            <div>
              <h4 className="font-bold text-[#111827] text-[7.8pt]">
                2. Orientaciones para el Plan de Apoyo Individual (PAI) y Aula Regular (Decreto 83 / DUA):
              </h4>
              <ul className="list-disc pl-4 text-[#374151] space-y-0.5 mt-0.5">
                <li>
                  <strong>Múltiples formas de representación:</strong> Priorizar el uso de material concreto, organizadores gráficos y secuencias visuales paso a paso por sobre instrucciones orales extensas, apalancando su amplitud de memoria visoespacial.
                </li>
                <li>
                  <strong>Múltiples formas de acción y expresión:</strong> Fraccionar las actividades académicas extensas en bloques breves (10 a 15 minutos) con retroalimentación inmediata para sostener la consistencia atencional observada en la primera mitad de su curva de rendimiento.
                </li>
              </ul>
            </div>
          </section>

        </div>

        {/* ════ F. PIE DE PÁGINA: REFERENCIAS, SELLO CORFO Y FIRMA ════ */}
        <footer className="border-t border-[#d1d5db] pt-1 mt-1 flex flex-col gap-1.5">
          
          <div className="grid grid-cols-12 gap-3 text-[#4b5563] text-[6.8pt] leading-tight items-end">
            {/* Bloque Izquierdo: Sustento metodológico, legal y Hash SHA-256 */}
            <div className="col-span-7 flex flex-col gap-0.5">
              <p>
                <strong>Sustento Metodológico:</strong> Métricas basadas en paradigmas estandarizados de neuropsicología y psicometría: <em>Corsi Block-Tapping Test</em> (Kessels et al., 2000), <em>Executive Inhibitory Control Go/No-Go</em> (Friedman &amp; Robbins, 2022; Lin &amp; Chang, 2025), <em>Stealth Assessment</em> (Shute, 2011) e <em>Intervención Neuropsicopedagógica con Cubo de Rubik</em> (Cardoso et al., 2025).
              </p>
              <p>
                <strong>Cumplimiento Normativo y Legal:</strong> Datos procesados bajo consentimiento informado y estándares de anonimización conforme a la Ley N° 19.628 y Ley N° 21.719 sobre Protección de Datos Personales. Instrumento de apoyo complementario sujeto a interpretación del profesional competente (Art. 86 y 90, Decreto Supremo N° 170).
              </p>
              <p className="font-mono text-[6.2pt] text-[#111827]">
                <strong>Trazabilidad Criptográfica del Registro:</strong> Hash SHA-256: {d.hash_registro}
              </p>
            </div>

            {/* Bloque Derecho: Cuadro de Firma Física */}
            <div className="col-span-5 border border-[#d1d5db] rounded-[2px] p-2 bg-white text-center flex flex-col justify-end h-[74px]">
              <div className="border-b border-[#9ca3af] mb-1 pb-0.5">
                <span className="text-[6.2pt] uppercase tracking-wider text-[#6b7280] block">
                  Espacio Reservado para Timbre Institucional
                </span>
              </div>
              <span className="font-bold text-[#111827] text-[7.5pt] uppercase block leading-tight">
                Firma y Timbre Profesional Evaluador PIE
              </span>
              <span className="text-[6.8pt] text-[#4b5563] block mt-0.5">
                Nombre: __________________________________________
              </span>
              <span className="text-[6.8pt] text-[#4b5563] block mt-0.5">
                N° Registro Nacional MINEDUC: ____________________
              </span>
            </div>
          </div>

          {/* ── SELLO INSTITUCIONAL DE CALIDAD: COGNIMIRROR + CORFO ── */}
          <div className="border-t border-[#e5e7eb] pt-1 flex items-center justify-between text-[#374151]">
            <div className="flex items-center gap-2">
              <img src="/logo.png" alt="CogniMirror" className="h-5 w-5 object-contain" />
              <span className="font-black text-[7.5pt] text-[#111827] tracking-tight">
                CogniMirror<span className="text-[#1e3a8a] text-[6.5pt] font-mono ml-1 font-bold">PIE 3D</span>
              </span>
              <span className="text-[#9ca3af] text-[8pt]">•</span>
              <span className="text-[6.5pt] text-[#4b5563]">
                Plataforma Phygital de Telemetría Neuromotriz Escolar
              </span>
            </div>

            <div className="flex items-center gap-2 bg-[#f9fafb] border border-[#e5e7eb] px-2 py-0.5 rounded-[2px]">
              <img src="/logo-corfo.png" alt="CORFO Gobierno de Chile" className="h-4 object-contain" />
              <span className="text-[6.5pt] font-bold text-[#1e3a8a] leading-tight">
                Proyecto I+D Apoyado por CORFO · Gobierno de Chile | Código 26INI-317026
              </span>
            </div>
          </div>

        </footer>

      </div>

      {/* ── ESTILOS CSS ESTRICTOS PARA IMPRESIÓN A4 EN 1 SOLA PÁGINA ── */}
      <style jsx global>{`
        @media print {
          @page {
            size: A4 portrait;
            margin: 12mm;
          }
          
          /* Ocultar elementos de UI y navegación */
          .no-print,
          nav,
          header.app-header,
          footer.app-footer,
          aside,
          button,
          .bottom-nav {
            display: none !important;
          }

          html, body {
            background-color: #ffffff !important;
            background: #ffffff !important;
            color: #111827 !important;
            width: 210mm !important;
            height: 297mm !important;
            margin: 0 !important;
            padding: 0 !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }

          .a4-sheet {
            width: 100% !important;
            max-width: 186mm !important;
            min-height: 273mm !important;
            height: 273mm !important;
            margin: 0 auto !important;
            padding: 0 !important;
            border: none !important;
            box-shadow: none !important;
            page-break-inside: avoid !important;
            page-break-after: avoid !important;
            overflow: hidden !important;
          }

          /* Garantizar que no se generen páginas en blanco accidentales */
          * {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
        }
      `}</style>

    </div>
  );
}
