'use client';

import React, { useState, useEffect } from 'react';
import { ArrowLeft, Save, Printer, FileDown, CheckCircle2 } from 'lucide-react';

export default function FormularioInformeFamilia({ student, onSave, onBack }) {
  const storageKey = `cognimirror_fudei_${student?.id || 'unknown'}_informe_familia_2026`;

  const [formData, setFormData] = useState({
    // IDENTIFICACIÓN DEL ESTUDIANTE
    estudianteNombre: student?.name || 'Mateo Soto Abarca',
    rut: student?.rut || '22.451.890-K',
    nombreSocial: '',
    fechaNacimiento: student?.fechaNacimiento || '2016-03-15',
    edad: '9 años',
    cursoNivel: student?.curso || '4° Básico A',
    establecimiento: student?.establecimiento || 'Escuela Básica República de Alemania',

    // PROFESIONAL QUE ENTREGA LA INFORMACIÓN
    profesionalNombre: student?.educadora || 'Camila Morales Rivas',
    profesionalRut: '16.782.411-9',
    profesionalSocial: '',
    rolCargo: 'Profesora de Educación Diferencial · Coordinadora PIE',
    telefono: '+56 9 8451 2290',
    correo: 'cmorales@alemaniapmontt.cl',
    fechaEntrega: new Date().toISOString().split('T')[0],

    // 1. RESULTADOS DE LA EVALUACIÓN
    resultadosEvaluacion: 'Durante este período escolar, Mateo ha demostrado una evolución favorable en su adaptación al aula y en el cumplimiento de tareas. En las evaluaciones realizadas, se identifican importantes fortalezas en su capacidad de aprendizaje a través de actividades prácticas, visuales y manipulativas (como el trabajo con el Cubo Inteligente CogniMirror, donde retiene secuencias de 5 bloques y ha mejorado su tiempo de reacción en un 21%). En lectura y cálculo avanza adecuadamente cuando las actividades se dividen en metas breves. Sus principales desafíos siguen vinculados a mantener la concentración en tareas prolongadas o que demanden estar quieto por mucho tiempo.',

    // 2. APOYOS EDUCATIVOS QUE SE ENTREGARÁN EN EL ESTABLECIMIENTO
    apoyosEducativos: '1. Acompañamiento especializado en el Aula de Recursos con la Educadora Diferencial (8 horas pedagógicas semanales).\n2. Adecuaciones curriculares de acceso bajo el marco DUA (tiempo adicional en pruebas escritas, instrucciones parceladas y uso de material concreto).\n3. Pausas activas programadas de 2 minutos durante la jornada escolar para prevenir la fatiga atencional.\n4. Apoyo colaborativo entre el profesor de aula común y la educadora diferencial en Lenguaje y Matemáticas.',

    // 3. RECOMENDACIONES PARA EL HOGAR
    recomendacionesHogar: '1. Rutina de estudio amigable: Establecer un horario fijo para tareas de máximo 20 minutos seguidos, con un descanso breve antes de continuar.\n2. Lugar despejado: Procurar que su espacio de estudio esté libre de pantallas encendidas, ruidos fuertes o juguetes que puedan distraer su atención.\n3. Reconocimiento positivo: Destacar y felicitar sus esfuerzos diarios, más allá de la nota final, reforzando su seguridad y motivación.\n4. Hábitos de sueño: Asegurar entre 8 y 9 horas de descanso nocturno continuo, evitando pantallas al menos una hora antes de dormir.',

    // TOMA DE CONOCIMIENTO
    apoderadoNombre: student?.tutorNombre || 'Claudia Abarca Morales',
    apoderadoRut: '14.528.910-3',
    apoderadoObservaciones: 'Estoy conforme con la información entregada y los apoyos que recibirá mi hijo.'
  });

  const [guardadoExitoso, setGuardadoExitoso] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) setFormData(JSON.parse(saved));
    } catch (e) {
      console.error('Error cargando informe familia:', e);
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
    const el = document.getElementById('doc-familia-a4');
    if (!el) return;
    const wordHTML = `
      <html xmlns:o='urn:schemas-microsoft-com:office:office' 
            xmlns:w='urn:schemas-microsoft-com:office:word' 
            xmlns='http://www.w3.org/TR/REC-html40'>
      <head><meta charset='utf-8'><title>Informe_Para_La_Familia</title>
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
    link.download = `MINEDUC_Informe_Para_La_Familia_${(formData.estudianteNombre || 'Estudiante').replace(/\s+/g, '_')}.doc`;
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
              <span className="font-bold text-sm text-white">Informe para la Familia 2026</span>
              <span className="text-[10px] font-mono bg-amber-500/20 text-amber-300 border border-amber-500/40 px-2 py-0.5 rounded-full font-bold">
                Formato Oficial Obligatorio MINEDUC
              </span>
            </div>
            <p className="text-[11px] text-slate-400">
              Estudiante: <strong className="text-white">{formData.estudianteNombre}</strong> · Entrega a Apoderado/a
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
          <span>¡Informe para la Familia guardado exitosamente en el expediente!</span>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════════
          HOJA OFICIAL: INFORME PARA LA FAMILIA (FORMATO EXACTO A4)
         ══════════════════════════════════════════════════════════════ */}
      <div id="doc-familia-a4" className="w-full max-w-[210mm] min-h-[297mm] bg-white text-slate-900 shadow-2xl p-[18mm] font-sans text-[10pt] leading-tight border border-slate-300 print:shadow-none print:p-0 print:border-none print:max-w-none print:min-h-0 print:mb-0 mb-8 flex flex-col justify-between">
        
        <div>
          {/* Encabezado Oficial */}
          <div className="flex items-start justify-between border-b-2 border-slate-900 pb-2 mb-3">
            <div className="flex items-center gap-3">
              <div className="w-3 h-10 flex flex-col">
                <div className="flex-1 bg-[#0033a0]"></div>
                <div className="flex-1 bg-[#e20613]"></div>
              </div>
              <div>
                <p className="text-[9pt] font-bold text-slate-800 uppercase tracking-wider leading-none">Gobierno de Chile</p>
                <p className="text-[8pt] text-slate-600 font-medium">Ministerio de Educación · Modalidad de Educación Especial</p>
                <p className="text-[7.5pt] text-slate-500">Decreto Supremo N° 170 / 2010</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[8.5pt] font-mono font-bold text-slate-800">INF-FAM-2026</p>
              <p className="text-[7pt] text-slate-500">Formato Ministerial Obligatorio</p>
            </div>
          </div>

          <div className="text-center mb-4">
            <h1 className="text-[13pt] font-black uppercase tracking-tight text-slate-900">
              INFORME PARA LA FAMILIA
            </h1>
            <p className="text-[8pt] text-slate-600 font-semibold uppercase tracking-wider mt-0.5">
              FORMATOS MINISTERIALES OBLIGATORIOS PARA LOS PROCESOS DE EVALUACIÓN Y REEVALUACIÓN DE INGRESO Y EGRESO
            </p>
            <p className="text-[7.5pt] text-slate-500 italic mt-1">
              Según el Decreto Nº 170/2010, y reconociendo el rol fundamental de la familia en el proceso educativo, se entregan los resultados de la evaluación de su pupilo/a.
            </p>
          </div>

          {/* I. TABLA IDENTIFICACIÓN DEL ESTUDIANTE */}
          <div className="mb-3.5">
            <div className="bg-slate-800 text-white font-bold text-[8.5pt] px-2.5 py-0.5 tracking-wider uppercase border border-slate-900">
              IDENTIFICACIÓN DEL ESTUDIANTE
            </div>
            <table className="w-full border-collapse border border-slate-900 text-[8pt]">
              <tbody>
                <tr>
                  <td className="border border-slate-900 bg-slate-100 p-1.5 font-bold w-[25%]">Nombre de Identidad:</td>
                  <td className="border border-slate-900 p-1.5 font-bold" colSpan={2}>
                    <input
                      type="text"
                      value={formData.estudianteNombre}
                      onChange={e => setFormData({ ...formData, estudianteNombre: e.target.value })}
                      className="w-full bg-transparent font-bold outline-none"
                    />
                  </td>
                  <td className="border border-slate-900 bg-slate-100 p-1.5 font-bold w-[15%]">RUT / IPE:</td>
                  <td className="border border-slate-900 p-1.5 font-mono">
                    <input
                      type="text"
                      value={formData.rut}
                      onChange={e => setFormData({ ...formData, rut: e.target.value })}
                      className="w-full bg-transparent outline-none font-mono"
                    />
                  </td>
                </tr>
                <tr>
                  <td className="border border-slate-900 bg-slate-100 p-1.5 font-bold">Nombre Social:</td>
                  <td className="border border-slate-900 p-1.5" colSpan={4}>
                    <input
                      type="text"
                      value={formData.nombreSocial}
                      onChange={e => setFormData({ ...formData, nombreSocial: e.target.value })}
                      placeholder="(Si corresponde)"
                      className="w-full bg-transparent italic outline-none"
                    />
                  </td>
                </tr>
                <tr>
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
                  <td className="border border-slate-900 p-1.5 font-semibold text-center">
                    <input
                      type="text"
                      value={formData.edad}
                      onChange={e => setFormData({ ...formData, edad: e.target.value })}
                      className="w-full bg-transparent text-center outline-none"
                    />
                  </td>
                  <td className="border border-slate-900 p-1.5 font-semibold">
                    Curso: {formData.cursoNivel}
                  </td>
                </tr>
                <tr>
                  <td className="border border-slate-900 bg-slate-100 p-1.5 font-bold">Establecimiento:</td>
                  <td className="border border-slate-900 p-1.5" colSpan={4}>
                    <input
                      type="text"
                      value={formData.establecimiento}
                      onChange={e => setFormData({ ...formData, establecimiento: e.target.value })}
                      className="w-full bg-transparent outline-none"
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* II. PROFESIONAL QUE ENTREGA LA INFORMACIÓN */}
          <div className="mb-3.5">
            <div className="bg-slate-800 text-white font-bold text-[8.5pt] px-2.5 py-0.5 tracking-wider uppercase border border-slate-900">
              IDENTIFICACIÓN DEL O LA PROFESIONAL QUE ENTREGA LA INFORMACIÓN
            </div>
            <table className="w-full border-collapse border border-slate-900 text-[8pt]">
              <tbody>
                <tr>
                  <td className="border border-slate-900 bg-slate-100 p-1.5 font-bold w-[25%]">Nombre de Identidad:</td>
                  <td className="border border-slate-900 p-1.5 font-bold" colSpan={2}>
                    <input
                      type="text"
                      value={formData.profesionalNombre}
                      onChange={e => setFormData({ ...formData, profesionalNombre: e.target.value })}
                      className="w-full bg-transparent font-bold outline-none"
                    />
                  </td>
                  <td className="border border-slate-900 bg-slate-100 p-1.5 font-bold w-[12%]">RUT:</td>
                  <td className="border border-slate-900 p-1.5 font-mono">
                    <input
                      type="text"
                      value={formData.profesionalRut}
                      onChange={e => setFormData({ ...formData, profesionalRut: e.target.value })}
                      className="w-full bg-transparent outline-none font-mono"
                    />
                  </td>
                </tr>
                <tr>
                  <td className="border border-slate-900 bg-slate-100 p-1.5 font-bold">Rol / Cargo:</td>
                  <td className="border border-slate-900 p-1.5" colSpan={2}>
                    <input
                      type="text"
                      value={formData.rolCargo}
                      onChange={e => setFormData({ ...formData, rolCargo: e.target.value })}
                      className="w-full bg-transparent outline-none"
                    />
                  </td>
                  <td className="border border-slate-900 bg-slate-100 p-1.5 font-bold">Teléfono:</td>
                  <td className="border border-slate-900 p-1.5">
                    <input
                      type="text"
                      value={formData.telefono}
                      onChange={e => setFormData({ ...formData, telefono: e.target.value })}
                      className="w-full bg-transparent outline-none"
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* III. RESULTADOS DE LA EVALUACIÓN */}
          <div className="mb-3.5">
            <div className="bg-slate-800 text-white font-bold text-[8.5pt] px-2.5 py-0.5 tracking-wider uppercase border border-slate-900">
              1. RESULTADOS DE LA EVALUACIÓN INTEGRAL (LOGROS Y FORTALEZAS)
            </div>
            <div className="border border-slate-900 p-2">
              <textarea
                rows={4}
                value={formData.resultadosEvaluacion}
                onChange={e => setFormData({ ...formData, resultadosEvaluacion: e.target.value })}
                className="w-full p-1.5 border border-slate-300 text-[8pt] outline-none bg-slate-50 focus:bg-white leading-relaxed"
              />
            </div>
          </div>

          {/* IV. APOYOS EDUCATIVOS QUE SE ENTREGARÁN */}
          <div className="mb-3.5">
            <div className="bg-slate-800 text-white font-bold text-[8.5pt] px-2.5 py-0.5 tracking-wider uppercase border border-slate-900">
              2. APOYOS EDUCATIVOS QUE SE ENTREGARÁN EN EL COLEGIO
            </div>
            <div className="border border-slate-900 p-2">
              <textarea
                rows={3}
                value={formData.apoyosEducativos}
                onChange={e => setFormData({ ...formData, apoyosEducativos: e.target.value })}
                className="w-full p-1.5 border border-slate-300 text-[8pt] outline-none bg-slate-50 focus:bg-white leading-relaxed"
              />
            </div>
          </div>

          {/* V. RECOMENDACIONES PARA EL HOGAR */}
          <div className="mb-3.5">
            <div className="bg-slate-800 text-white font-bold text-[8.5pt] px-2.5 py-0.5 tracking-wider uppercase border border-slate-900">
              3. RECOMENDACIONES PARA EL HOGAR Y ACOMPAÑAMIENTO FAMILIAR
            </div>
            <div className="border border-slate-900 p-2">
              <textarea
                rows={3}
                value={formData.recomendacionesHogar}
                onChange={e => setFormData({ ...formData, recomendacionesHogar: e.target.value })}
                className="w-full p-1.5 border border-slate-300 text-[8pt] outline-none bg-slate-50 focus:bg-white leading-relaxed"
              />
            </div>
          </div>
        </div>

        {/* VI. TOMA DE CONOCIMIENTO Y FIRMAS */}
        <div className="border-t-2 border-slate-900 pt-3">
          <div className="border border-slate-900 p-3 bg-slate-50 text-[8pt] mb-4">
            <span className="font-bold uppercase block mb-1">Toma de Conocimiento del Apoderado/a:</span>
            <p className="text-[7.5pt] text-slate-600 mb-2">
              Declaro haber sido informado/a de manera clara sobre los resultados de la evaluación psicopedagógica y los apoyos que recibirá mi pupilo/a.
            </p>
            <div className="flex gap-4">
              <input
                type="text"
                placeholder="Observaciones de la familia..."
                value={formData.apoderadoObservaciones}
                onChange={e => setFormData({ ...formData, apoderadoObservaciones: e.target.value })}
                className="w-full bg-white border border-slate-300 p-1.5 text-[7.5pt] outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 text-center text-[8pt] items-end">
            <div className="flex flex-col items-center">
              <div className="w-56 border-b border-slate-900 mb-1"></div>
              <strong className="text-slate-900 block">{formData.profesionalNombre}</strong>
              <span className="text-[7pt] text-slate-500">FIRMA PROFESIONAL QUE ENTREGA LA INFORMACIÓN</span>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-56 border-b border-slate-900 mb-1"></div>
              <strong className="text-slate-900 block">{formData.apoderadoNombre}</strong>
              <span className="text-[7pt] text-slate-500">FIRMA APODERADO/A TITULAR O SUPLENTE</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
