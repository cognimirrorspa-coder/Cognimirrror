'use client';

import { useState, useEffect, useRef, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { supabase } from '../../utils/supabaseClient';
import { useAuth } from '../../contexts/AuthContext';
import { useBluetoothCube } from '../../contexts/BluetoothContext';
import ReactionGame from '../../components/ReactionGame';
import SimonGame from '../../components/SimonGame';
import { Link2, AlertTriangle, ShieldCheck, Bluetooth, Activity, Wifi, Zap, ArrowLeft } from 'lucide-react';

const DEMO_EVAL_ID = 'demo-eval-id';
const ETIQUETA_REMOTA = 'EVALUACION_REMOTE_PIE';

// Mismas teclas que aceptan los juegos
const keyToFace = (e, testType) => {
  const k = e.key.toUpperCase();
  if (k === 'ARROWRIGHT' || k === 'L') return 'R';
  if (k === 'ARROWLEFT' || k === 'A') return 'L';
  if (k === 'ARROWUP') return 'U';
  if (testType === 'reaction') return null;
  if (k === 'R') return 'R';
  if (k === 'W' || k === 'U') return 'U';
  if (k === 'ARROWDOWN' || k === 'S' || k === 'D') return 'D';
  if (k === ' ' || k === 'ENTER' || k === 'F') return 'F';
  return null;
};

// Resumen para el monitor del evaluador
const summarizeTelemetry = ({ results, telemetry, level }) => {
  if (results) {
    const ok = results.filter(r => r.status === 'Ok' || r.status === 'Corregido');
    const last = ok.filter(r => r.type === 'GO' && r.time).at(-1);
    return { score: ok.length, mistakes: results.length - ok.length, reactionTime: last?.time || 0, level: 1 };
  }
  const moves = telemetry || [];
  const ok = moves.filter(t => t.isCorrect);
  return { score: ok.length, mistakes: moves.length - ok.length, reactionTime: ok.at(-1)?.latencyMs || 0, level: level || 1 };
};

function RemoteEvalContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get('token');

  const { user } = useAuth();
  const { isConnected, device, openScanner, subscribeToGyro, subscribeToMoves } = useBluetoothCube();

  // Verification States
  const [verifying, setVerifying] = useState(true);
  const [isValid, setIsValid] = useState(false);
  const [evalRecord, setEvalRecord] = useState(null);
  const [patientData, setPatientData] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  // Game Play States
  const [step, setStep] = useState('welcome'); // welcome, instructions, playing, saving, save_error, completed
  const [wasSaved, setWasSaved] = useState(false);
  const [linkRevoked, setLinkRevoked] = useState(false);
  const [sessionStartTime, setSessionStartTime] = useState(null);
  const [currentTestType, setCurrentTestType] = useState(null);
  const [gameKey, setGameKey] = useState(0);
  const channelRef = useRef(null);
  const lastTelemetryRef = useRef(null);
  const isSubscribedRef = useRef(false);
  const usedKeyboardRef = useRef(false);
  const pendingSaveRef = useRef(null); // resultado terminado que aún no está en la base de datos
  const savedRef = useRef(false);

  // Refleja las teclas en el monitor. El juego ya las procesa por su cuenta: no se reenvían a él.
  useEffect(() => {
    const handleKeys = (e) => {
      if (step !== 'playing') return;
      const face = keyToFace(e, currentTestType);

      if (face) {
        usedKeyboardRef.current = true;
        if (channelRef.current && isSubscribedRef.current) {
          channelRef.current.send({
            type: 'broadcast',
            event: 'move',
            payload: { notation: face }
          });
        }
      }
    };
    window.addEventListener('keydown', handleKeys);
    return () => window.removeEventListener('keydown', handleKeys);
  }, [step, currentTestType]);

  // Cada intento empieza sin marcar el teclado
  useEffect(() => {
    if (step === 'playing') usedKeyboardRef.current = false;
  }, [step, gameKey]);

  // Avisar antes de cerrar la página si el resultado todavía no se guardó
  useEffect(() => {
    if (step !== 'saving' && step !== 'save_error') return;
    const warn = (e) => { e.preventDefault(); e.returnValue = ''; };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [step]);

  // Verify the Magic Link Token
  useEffect(() => {
    if (!token) {
      setVerifying(false);
      setIsValid(false);
      setErrorMsg('Token de acceso no proporcionado. Verifica el enlace enviado por tu psicólogo.');
      return;
    }

    if (token === 'demo-token') {
      setIsValid(true);
      setEvalRecord({
        id: DEMO_EVAL_ID,
        token: 'demo-token',
        activo: true,
        tipo_test: 'reaction',
        expira_en: new Date(Date.now() + 86400000).toISOString()
      });
      setPatientData({
        id: 'demo-patient-id',
        nombre: 'Estudiante',
        apellido: 'de Demostración',
        id_sujeto: 'S-DEMO'
      });
      setCurrentTestType('reaction');
      setVerifying(false);
      return;
    }

    async function verify() {
      try {
        const { data, error } = await supabase
          .from('evaluaciones_remotas')
          .select('id, token, activo, tipo_test, expira_en, pacientes(id, nombre, id_sujeto)')
          .eq('token', token)
          .single();

        if (error || !data) {
          setIsValid(false);
          setErrorMsg('El enlace de evaluación no existe o es inválido.');
        } else if (!data.activo) {
          setIsValid(false);
          setErrorMsg('Este enlace de evaluación ya fue utilizado y se encuentra desactivado.');
        } else if (new Date(data.expira_en) < new Date()) {
          setIsValid(false);
          setErrorMsg('Este enlace ha expirado (validez máxima de 24 horas). Solicita uno nuevo.');
        } else if (!data.pacientes) {
          setIsValid(false);
          setErrorMsg('No se pudo cargar al estudiante de esta evaluación. Avisa a tu especialista.');
        } else {
          setIsValid(true);
          setEvalRecord(data);
          setPatientData(data.pacientes);
          setCurrentTestType(data.tipo_test);
        }
      } catch (err) {
        console.error('Error verifying token:', err);
        setIsValid(false);
        setErrorMsg('Error de conexión con el servidor. Inténtalo de nuevo.');
      } finally {
        setVerifying(false);
      }
    }

    verify();
  }, [token]);

  // Realtime channel for remote commands
  useEffect(() => {
    if (!token) return;

    const channel = supabase.channel(`eval_${token}`);

    channel.on('broadcast', { event: 'command' }, (event) => {
      const payload = event.payload;
      // Con un resultado terminado, ningún comando debe descartarlo ni reabrir la prueba
      if (pendingSaveRef.current || savedRef.current) return;
      if (payload.type === 'CHANGE_TEST') {
        setCurrentTestType(payload.testType);
        setGameKey(k => k + 1);
      } else if (payload.type === 'START') {
        setSessionStartTime(Date.now());
        setStep('playing');
      } else if (payload.type === 'RESTART') {
        setGameKey(k => k + 1);
      } else if (payload.type === 'CANCEL') {
        setStep('welcome');
      } else if (payload.type === 'FINISH') {
        setStep('completed');
      }
    });

    channel.subscribe(async (status, err) => {
      console.log(`[Realtime Alumno] Canal para token ${token} status:`, status, err || '');
      if (status === 'SUBSCRIBED') {
        isSubscribedRef.current = true;
        const tracked = await channel.track({ online: true, device: isConnected ? 'Cubo BLE' : 'Teclado' });
        console.log('[Realtime Alumno] Presence track result:', tracked);

        // Send queued telemetry if it exists
        if (lastTelemetryRef.current) {
          channel.send({
            type: 'broadcast',
            event: 'telemetry',
            payload: lastTelemetryRef.current
          });
          console.log('[Realtime Alumno] Telemetría inicial enviada');
        }
      } else {
        isSubscribedRef.current = false;
      }
    });

    channelRef.current = channel;

    return () => {
      channel.unsubscribe();
      channelRef.current = null;
      isSubscribedRef.current = false;
    };
  }, [token]);

  // Actualizar presencia al conectar/desconectar el cubo por BLE
  useEffect(() => {
    if (channelRef.current && isSubscribedRef.current) {
      channelRef.current.track({ online: true, device: isConnected ? 'Cubo BLE' : 'Teclado' });
      console.log('[Realtime Alumno] Presence track actualizado para dispositivo:', isConnected ? 'Cubo BLE' : 'Teclado');
    }
  }, [isConnected]);

  // Realtime broadcast for gyro and BLE moves
  useEffect(() => {
    if (!channelRef.current || !isConnected) return;

    const unsubscribeGyro = subscribeToGyro((data) => {
      if (channelRef.current && isSubscribedRef.current) {
        channelRef.current.send({
          type: 'broadcast',
          event: 'gyro',
          payload: data
        });
      }
    });

    const unsubscribeMoves = subscribeToMoves((notation) => {
      if (channelRef.current && isSubscribedRef.current) {
        channelRef.current.send({
          type: 'broadcast',
          event: 'move',
          payload: { notation }
        });
      }
    });

    return () => {
      unsubscribeGyro();
      unsubscribeMoves();
    };
  }, [isConnected, subscribeToGyro, subscribeToMoves]);

  const handleTelemetryUpdate = (data) => {
    const resumen = summarizeTelemetry(data);
    lastTelemetryRef.current = resumen;
    if (channelRef.current && isSubscribedRef.current) {
      channelRef.current.send({
        type: 'broadcast',
        event: 'telemetry',
        payload: resumen
      });
    }
  };

  // Prepara el resultado e inicia el guardado
  const handleFinishRemoteTest = (testType, session) => {
    const teclado = usedKeyboardRef.current || !isConnected;
    const modo = {
      isKeyboardMode: teclado,
      modo_evaluacion: teclado ? 'teclado_sin_cubo' : 'cubo_bluetooth',
      cubo_conectado: !teclado,
      inputMode: teclado ? 'teclado' : 'cubo_ble'
    };
    pendingSaveRef.current = {
      id: crypto.randomUUID(), // el mismo en cada reintento, para no duplicar la sesión
      tipo_test: testType,
      etiqueta_clinica: `Evaluación Remota${teclado ? ' [Modo Teclado - Sin Cubo]' : ''}`,
      estadisticas_json: {
        ...(session.metrics || {}),
        ...(session.stats || {}),
        ...modo,
        rawTurnsData: session.rawTurnsData || session.telemetry || []
      },
      intento_valido: session.intentoValido !== false
    };
    saveResult();
  };

  // Guarda la sesión. El enlace solo se desactiva cuando el guardado está confirmado.
  const saveResult = async () => {
    const pending = pendingSaveRef.current;
    if (!pending) return;
    setStep('saving');

    if (evalRecord.id === DEMO_EVAL_ID) {
      pendingSaveRef.current = null;
      setStep('completed');
      return;
    }

    try {
      if (!pending.intento_numero) {
        const { count } = await supabase
          .from('sesiones_clinicas')
          .select('id', { count: 'exact', head: true })
          .eq('id_paciente', patientData.id)
          .eq('tipo_test', pending.tipo_test)
          .eq('etiqueta_estudio', ETIQUETA_REMOTA);
        pending.intento_numero = (count || 0) + 1;
      }

      const { error } = await supabase
        .from('sesiones_clinicas')
        .insert([{
          ...pending,
          id_paciente: patientData.id,
          id_psicologo: user?.id || null,
          etiqueta_estudio: ETIQUETA_REMOTA,
          id_sujeto: patientData.id_sujeto || null
        }]);
      // 23505: un intento anterior sí llegó a guardarse
      if (error && error.code !== '23505') throw error;
    } catch (err) {
      console.error('[RemoteEval] No se pudo guardar la sesión:', err);
      if (channelRef.current && isSubscribedRef.current) {
        channelRef.current.send({ type: 'broadcast', event: 'save_failed', payload: {} });
      }
      setStep('save_error');
      return;
    }

    savedRef.current = true;
    pendingSaveRef.current = null;
    setWasSaved(true);
    if (channelRef.current && isSubscribedRef.current) {
      channelRef.current.send({
        type: 'broadcast',
        event: 'finished_session',
        payload: { sessionId: pending.id }
      });
    }

    try {
      const { error } = await supabase
        .from('evaluaciones_remotas')
        .update({ activo: false })
        .eq('id', evalRecord.id);
      if (error) throw error;
      setLinkRevoked(true);
    } catch (err) {
      console.error('[RemoteEval] No se pudo desactivar el enlace:', err);
    }
    setStep('completed');
  };

  if (verifying) {
    return (
      <div className="min-h-screen bg-[#07080f] flex flex-col items-center justify-center font-sans text-white">
        <div className="animate-spin inline-block w-10 h-10 border-4 border-cyan-500 border-t-transparent rounded-full mb-4" />
        <p className="text-sm text-white/50 tracking-widest uppercase font-mono animate-pulse">
          Validando token de seguridad...
        </p>
      </div>
    );
  }

  if (!isValid) {
    return (
      <div className="min-h-screen bg-[#07080f] flex items-center justify-center font-sans px-6 relative">
        <button
          onClick={() => router.back()}
          className="fixed top-4 left-4 z-50 flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-400 hover:text-white text-xs font-bold transition-all cursor-pointer backdrop-blur-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Volver</span>
        </button>

        <div className="relative w-full max-w-md bg-[#13161e] border border-white/5 p-8 rounded-3xl text-center shadow-2xl overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-[2px] bg-red-500" />
          <AlertTriangle className="mx-auto text-red-500 mb-6" size={48} />
          <h2 className="text-2xl font-black text-white tracking-tight uppercase mb-4">Acceso Denegado</h2>
          <p className="text-slate-400 text-sm leading-relaxed mb-6">{errorMsg}</p>
          <button
            onClick={() => router.push('/dashboard')}
            className="w-full py-3 mb-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white text-xs font-bold uppercase tracking-wider transition-all"
          >
            Ir al Dashboard
          </button>
          <div className="text-[10px] text-white/20 font-mono tracking-wider uppercase">
            CogniMirror Secure Link System
          </div>
        </div>
      </div>
    );
  }

  const testName = currentTestType === 'reaction' ? 'Reaction Mirror (Test de Reacción)' : 'Memory Mirror (Simón Dice)';
  const testDesc = currentTestType === 'reaction' 
    ? 'Mide tus reflejos cognitivos y control de impulsos. Gira el color indicado o inhibe la acción.'
    : 'Prueba de retención espacial. Observa y memoriza el patrón de colores que realiza el gemelo digital.';

  return (
    <div className="min-h-screen bg-[#07080f] text-slate-200 font-sans flex flex-col relative overflow-hidden select-none">
      
      {/* Background radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#1d4ed8/10_0%,transparent_70%)] pointer-events-none" />

      {/* Botón Flotante Volver al Dashboard (Visible en todas las fases excepto jugando) */}
      {!['playing', 'saving', 'save_error'].includes(step) && (
        <button
          onClick={() => router.push('/dashboard')}
          className="fixed top-4 left-4 z-50 flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#13161e]/90 hover:bg-[#1c2230] border border-white/15 text-slate-200 hover:text-white text-xs font-bold transition-all cursor-pointer backdrop-blur-md shadow-xl group"
        >
          <ArrowLeft className="w-4 h-4 text-cyan-400 group-hover:-translate-x-0.5 transition-transform" />
          <span>Volver al Dashboard</span>
        </button>
      )}

      {/* STEP 1: WELCOME SCREEN */}
      {step === 'welcome' && (
        <div className="my-auto mx-auto w-full max-w-xl p-4 sm:p-8 relative z-10">
          <div className="bg-[#13161e] border border-white/5 p-5 sm:p-8 rounded-3xl shadow-2xl flex flex-col items-center text-center">
            
            {/* Barra superior dentro de la tarjeta */}
            <div className="w-full flex items-center justify-between mb-4 pb-3 border-b border-white/5">
              <button
                onClick={() => router.push('/dashboard')}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white text-xs font-bold transition-all cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-cyan-400" />
                <span>Volver al Dashboard</span>
              </button>
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                {patientData.id_sujeto || 'PIE'}
              </span>
            </div>
            
            {/* Tag */}
            <span className="px-3 py-1 bg-cyan-950/40 text-cyan-400 border border-cyan-800/30 rounded-full text-[10px] font-black uppercase tracking-widest mb-6">
              Programa de Integración Escolar (PIE)
            </span>

            <h1 className="text-3xl font-black text-white uppercase tracking-tight mb-2">
              Evaluación Remota
            </h1>
            <p className="text-slate-400 text-sm mb-8">
              Hola, <strong className="text-white">{patientData.nombre}</strong>. Tu especialista te ha asignado una prueba cognitiva interactiva.
            </p>

            {/* Test Card */}
            <div className="w-full bg-black/40 border border-white/5 p-4 sm:p-6 rounded-2xl text-left mb-8 flex flex-col sm:flex-row gap-4 items-center sm:items-start text-center sm:text-left">
              <div className="w-12 h-12 bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center rounded-xl text-cyan-400 flex-shrink-0">
                {currentTestType === 'reaction' ? <Zap size={24} /> : <Activity size={24} />}
              </div>
              <div>
                <h3 className="text-sm font-black text-white uppercase tracking-wider">{testName}</h3>
                <p className="text-xs text-slate-500 leading-relaxed mt-1">{testDesc}</p>
              </div>
            </div>

            {/* Connection Area */}
            <div className="w-full flex flex-col gap-4 mb-8">
              <button 
                onClick={openScanner}
                className={`w-full py-4.5 rounded-2xl flex items-center justify-center gap-3 font-black text-xs uppercase tracking-widest border transition-all ${
                  isConnected 
                    ? 'bg-green-950/20 border-green-800 text-green-400' 
                    : 'bg-cyan-500 text-black border-transparent hover:bg-cyan-400 hover:scale-[1.02]'
                }`}
              >
                <Bluetooth size={16} className={isConnected ? 'text-green-400' : 'text-black'} />
                {isConnected ? `Conectado: ${device}` : 'Conectar Cubo Inteligente'}
              </button>

              {!isConnected && (
                <div className="text-[10px] text-slate-500 leading-relaxed">
                  * Si no cuentas con el Cubo físico a mano, puedes usar el teclado de tu PC como control alternativo ({currentTestType === 'reaction'
                    ? <>izquierda: <strong>A</strong> o <strong>←</strong>; derecha: <strong>L</strong> o <strong>→</strong></>
                    : <>flechas para izquierda, derecha, arriba y abajo; <strong>F</strong> o espacio para el frente</>}).
                </div>
              )}
            </div>

            <button
              onClick={() => setStep('instructions')}
              className="px-8 py-3.5 bg-white text-black font-black text-xs uppercase tracking-widest rounded-xl hover:scale-105 transition-all shadow-lg"
            >
              Comenzar Evaluación
            </button>

            {/* Enlace secundario para volver */}
            <button
              onClick={() => router.push('/dashboard')}
              className="mt-4 text-xs font-bold text-slate-500 hover:text-slate-300 transition-colors cursor-pointer flex items-center justify-center gap-1.5 py-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Volver al Dashboard Clínico</span>
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: RULES / INSTRUCTIONS */}
      {step === 'instructions' && (
        <div className="my-auto mx-auto w-full max-w-xl p-4 sm:p-8 relative z-10">
          <div className="bg-[#13161e] border border-white/5 p-5 sm:p-8 rounded-3xl shadow-2xl flex flex-col items-center text-center">
            
            {/* Barra superior de instrucciones */}
            <div className="w-full flex items-center justify-between mb-4 pb-3 border-b border-white/5">
              <button
                onClick={() => setStep('welcome')}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white text-xs font-bold transition-all cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-cyan-400" />
                <span>Volver a la Bienvenida</span>
              </button>
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                Instrucciones
              </span>
            </div>

            <h2 className="text-2xl font-black text-white tracking-tight uppercase mb-6">Reglas Generales</h2>
            
            <div className="w-full flex flex-col gap-4 text-left text-sm text-slate-400 leading-relaxed mb-8">
              {currentTestType === 'reaction' ? (
                <>
                  <div className="flex gap-4 items-center p-3 bg-black/30 rounded-xl border border-white/5">
                    <div className="w-8 h-8 rounded bg-red-500 flex-shrink-0" />
                    <p className="text-xs">Si la pantalla se enciende <strong className="text-white">ROJO</strong>, gira el lado <strong className="text-white">IZQUIERDO</strong> del cubo (Cara Roja) o pulsa <strong>A</strong> o <strong>←</strong>.</p>
                  </div>
                  <div className="flex gap-4 items-center p-3 bg-black/30 rounded-xl border border-white/5">
                    <div className="w-8 h-8 rounded bg-orange-500 flex-shrink-0" />
                    <p className="text-xs">Si la pantalla se enciende <strong className="text-white">NARANJO</strong>, gira el lado <strong className="text-white">DERECHO</strong> (Cara Naranja) o pulsa <strong>L</strong> o <strong>→</strong>.</p>
                  </div>
                  <div className="flex gap-4 items-center p-3 bg-black/30 rounded-xl border border-white/5">
                    <div className="w-8 h-8 rounded bg-blue-600 flex-shrink-0" />
                    <p className="text-xs">Si es <strong className="text-white">OTRO COLOR</strong>, mantén el cubo quieto. <strong className="text-white">¡No gires nada!</strong></p>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex gap-4 items-start p-3 bg-black/30 rounded-xl border border-white/5">
                    <p className="text-xs">Observa atentamente el gemelo digital en pantalla para memorizar la secuencia que se enciende.</p>
                  </div>
                  <div className="flex gap-4 items-start p-3 bg-black/30 rounded-xl border border-white/5">
                    <p className="text-xs">Replica el patrón exacto en el mismo orden usando las caras correspondientes del cubo inteligente o tu teclado. Sin cubo, pulsa <strong className="text-white">Enter</strong> para comenzar.</p>
                  </div>
                </>
              )}
            </div>

            <button
              onClick={() => {
                setSessionStartTime(Date.now());
                setStep('playing');
              }}
              className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-black font-black text-xs uppercase tracking-widest rounded-xl hover:brightness-110 shadow-lg cursor-pointer"
            >
              Iniciar Prueba Real
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: THE GAME PLAY */}
      {step === 'playing' && (
        <div className="flex-1 flex flex-col relative">
          {currentTestType === 'reaction' ? (
            <ReactionGame
              key={gameKey}
              activePatientId={patientData.id}
              addSession={async (_patId, sessionData) => sessionData}
              sessionMeta={{ attemptNumber: 1, clinicalLabel: 'Evaluación Remota' }}
              sessionStartTime={sessionStartTime}
              isWarmup={false}
              etiquetaEstudio={ETIQUETA_REMOTA}
              idSujeto={patientData.id_sujeto}
              onExit={(session) => {
                if (session) handleFinishRemoteTest('reaction', session);
                else setStep('welcome');
              }}
              onTelemetryUpdate={handleTelemetryUpdate}
            />
          ) : (
            <SimonGame
              key={gameKey}
              playerName={patientData.nombre}
              sessionMeta={{ attemptNumber: 1, clinicalLabel: 'Evaluación Remota' }}
              sessionStartTime={sessionStartTime}
              onExit={(record) => {
                if (record) handleFinishRemoteTest('memory', record);
                else setStep('welcome');
              }}
              onTelemetryUpdate={handleTelemetryUpdate}
            />
          )}
        </div>
      )}

      {/* GUARDANDO / ERROR AL GUARDAR */}
      {(step === 'saving' || step === 'save_error') && (
        <div className="my-auto mx-auto w-full max-w-md p-4 sm:p-8 relative z-10" role="status">
          <div className="bg-[#13161e] border border-white/5 p-5 sm:p-8 rounded-3xl text-center shadow-2xl relative overflow-hidden">
            {step === 'saving' ? (
              <>
                <div className="animate-spin inline-block w-10 h-10 border-4 border-cyan-500 border-t-transparent rounded-full mb-4" />
                <p className="text-slate-400 text-sm">Guardando tu resultado...</p>
              </>
            ) : (
              <>
                <div className="absolute top-0 left-0 w-full h-[2px] bg-amber-500" />
                <AlertTriangle className="mx-auto text-amber-400 mb-6" size={54} />
                <h2 className="text-2xl font-black text-white tracking-tight uppercase mb-4">Aún no se guardó</h2>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  Terminaste la prueba, pero el resultado no se pudo guardar. No cierres esta página: revisa tu conexión y reintenta.
                </p>
                <button
                  onClick={saveResult}
                  className="w-full py-3.5 rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-black text-xs uppercase tracking-wider transition-all shadow-lg shadow-blue-500/20 cursor-pointer"
                >
                  Reintentar
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* STEP 4: COMPLETED SCREEN */}
      {step === 'completed' && (
        <div className="my-auto mx-auto w-full max-w-md p-4 sm:p-8 relative z-10 animate-fade-in">
          <div className="bg-[#13161e] border border-white/5 p-5 sm:p-8 rounded-3xl text-center shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-[2px] bg-green-500" />
            <ShieldCheck className="mx-auto text-green-400 mb-6" size={54} />
            <h2 className="text-2xl font-black text-white tracking-tight uppercase mb-4">{wasSaved ? 'Evaluación Enviada' : 'Evaluación Terminada'}</h2>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              ¡Muchas gracias, <strong className="text-white">{patientData.nombre}</strong>! {wasSaved
                ? 'Tus resultados se guardaron y tu especialista ya puede verlos.'
                : 'La sesión terminó sin guardar resultados.'}
            </p>
            <button
              onClick={() => router.push('/dashboard')}
              className="w-full py-3.5 rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-black text-xs uppercase tracking-wider transition-all shadow-lg shadow-blue-500/20 cursor-pointer mb-6"
            >
              Ir al Dashboard Clínico
            </button>
            {linkRevoked && (
              <div className="p-4 bg-white/[0.02] border border-white/5 rounded-xl text-xs text-slate-500 mb-4">
                El enlace temporal ha sido revocado y no se puede reutilizar para resguardar la validez científica del test.
              </div>
            )}
            <p className="text-[10px] text-white/20 font-mono tracking-widest uppercase mb-2">
              Seguridad de Datos Ley N° 19.628
            </p>
          </div>
        </div>
      )}

    </div>
  );
}

export default function RemoteEvalPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#07080f] flex flex-col items-center justify-center font-sans text-white">
        <div className="animate-spin inline-block w-10 h-10 border-4 border-cyan-500 border-t-transparent rounded-full mb-4" />
        <p className="text-sm text-white/50 tracking-widest uppercase font-mono animate-pulse">
          Cargando entorno de evaluación remota...
        </p>
      </div>
    }>
      <RemoteEvalContent />
    </Suspense>
  );
}
