import { useState, useEffect, useRef } from 'react';
import { Terminal, ShieldAlert, Cpu, Heart, Play, Square, X } from 'lucide-react';
import { Drone, TelemetryLog } from '../types';

interface ConsoleModalProps {
  drone: Drone;
  onClose: () => void;
}

export function ConsoleModal({ drone, onClose }: ConsoleModalProps) {
  const [logs, setLogs] = useState<TelemetryLog[]>([]);
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState<'testing' | 'launched' | 'aborted'>('testing');
  
  // Interactive variables
  const [thrustSlider, setThrustSlider] = useState(88);
  const [altitude, setAltitude] = useState(2500);
  const [signalStrength, setSignalStrength] = useState(99);

  const logEndRef = useRef<HTMLDivElement>(null);

  // Initialize simulation stream
  useEffect(() => {
    const startupMessages = [
      { level: 'info', message: `ESTABLISHING SECURITY SHAKEHAND WITH PROTOCOL UNIT: ${drone.id.toUpperCase()}` },
      { level: 'info', message: 'UPLINK CODE: SECURE [RSA-4096 COMPLIANT]' },
      { level: 'info', message: 'ATTACHED TELEMETRY HOST: ' + window.location.hostname },
      { level: 'success', message: 'CONNECTION ESTABLISHED [LATENCY: 0.72ms]' },
      { level: 'info', message: 'DISPATCHING FIRMWARE CHECKS...' },
      { level: 'success', message: 'PEGA-OS 4.0.1 COMPLIENT - ENCRYPTED CORES SECURE' },
      { level: 'info', message: 'COMMENCING HARDWARE SUB-MATRIX EVALUATION...' },
      { level: 'success', message: 'MOTOR ROTOR FREQUENCY: 11,400 RPM - NOMINAL' },
      { level: 'success', message: 'ATMOSPHERIC PRESSURE HYDRAULICS: 101.3 KPA' },
      { level: 'info', message: 'LOADING NAVIGATIONAL VECTOR PATH MATRICES...' },
      { level: 'warn', message: 'MINOR CROSSWIND VECTOR REGISTERED: ADAPTIVE THRUST COMPENSATED' },
      { level: 'success', message: 'SATELLITE ORBIT RETRIEVAL SUCCESSFUL [SAT ID: PEGASUS-N04]' },
      { level: 'success', message: 'LAUNCH SEQUENCE CONVERGENCE ATTAINED!' }
    ];

    let timer = 0;
    startupMessages.forEach((msg, idx) => {
      setTimeout(() => {
        setLogs(prev => [...prev, {
          timestamp: new Date().toLocaleTimeString(),
          level: msg.level as any,
          message: msg.message
        }]);
        setProgress(Math.floor(((idx + 1) / startupMessages.length) * 100));
        
        if (idx === startupMessages.length - 1) {
          setStage('launched');
        }
      }, timer);
      timer += 400 + Math.random() * 400;
    });
  }, [drone]);

  // Scroll to bottom when logs update
  useEffect(() => {
    if (logEndRef.current) {
      logEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);

  // Telemetry fluctuation
  useEffect(() => {
    if (stage !== 'launched') return;
    const interval = setInterval(() => {
      setAltitude(prev => {
        const drift = Math.floor(Math.random() * 11) - 5;
        const next = prev + drift;
        return next > 100 ? next : 100;
      });
      setSignalStrength(prev => {
        const drift = Math.floor(Math.random() * 3) - 1;
        const next = prev + drift;
        return next > 90 ? (next <= 100 ? next : 100) : 92;
      });
    }, 2000);
    return () => clearInterval(interval);
  }, [stage]);

  const handleAbort = () => {
    setStage('aborted');
    setLogs(prev => [
      ...prev,
      {
        timestamp: new Date().toLocaleTimeString(),
        level: 'warn',
        message: '!! CRITICAL ABORT SPECIFICATION RECEIVED !! EMERGENCY COLD RETRIEVAL ACTUATING.'
      },
      {
        timestamp: new Date().toLocaleTimeString(),
        level: 'info',
        message: 'DISENGAGING CORES. DEACTIVATING PROPULSION SHIELD.'
      }
    ]);
  };

  const handleReLaunch = () => {
    setLogs([]);
    setProgress(0);
    setStage('testing');
    setThrustSlider(88);
    setAltitude(2500);
  };

  const addManualTrigger = (message: string, level: 'info' | 'warn' | 'success') => {
    setLogs(prev => [
      ...prev,
      {
        timestamp: new Date().toLocaleTimeString(),
        level,
        message
      }
    ]);
  };

  return (
    <div className="fixed inset-0 bg-brand-bg/90 backdrop-blur-md flex items-center justify-center p-4 z-50 overflow-y-auto">
      <div className="glass-panel w-full max-w-4xl rounded-xl overflow-hidden neon-border-glow border-brand-outline-variant relative">
        
        {/* Header HUD Bar */}
        <div className="bg-brand-surface-container px-6 py-4 border-b border-brand-outline-variant/65 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-brand-cyan animate-pulse"></span>
            <div className="font-mono text-xs uppercase text-brand-on-surface-variant font-bold tracking-widest flex items-center gap-2">
              <Terminal className="w-4 h-4 text-brand-cyan" />
              <span>Telemetry Dock // Unit: {drone.name.toUpperCase()}</span>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="text-brand-on-surface-variant hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* HUD grid wrapper */}
        <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-8 text-white">
          
          {/* Left panel: Drone status, stats and controls */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="relative group rounded-lg overflow-hidden border border-brand-outline-variant-50 bg-brand-surface-container">
                <img 
                  src={drone.image} 
                  alt={drone.name} 
                  className="w-full h-44 object-cover object-center opacity-85 hover:opacity-100 transition-opacity" 
                />
                <div className="absolute top-3 left-3 bg-brand-surface-container-lowest/80 px-2 py-0.5 rounded text-[10px] font-mono border border-brand-outline-variant/50">
                  {drone.serial}
                </div>
              </div>

              <div>
                <h3 className="font-sans text-xl font-bold text-brand-primary uppercase">{drone.name}</h3>
                <p className="font-mono text-xs text-brand-on-surface-variant mt-1">{drone.category}</p>
              </div>

              {/* Action State Indicator badge */}
              <div className="p-3 rounded-lg border flex items-center gap-3 bg-brand-surface-container-low/50 border-brand-outline-variant/30">
                {stage === 'testing' && (
                  <>
                    <span className="w-2.5 h-2.5 rounded-full bg-brand-purple animate-pulse"></span>
                    <span className="font-mono text-xs text-brand-purple font-bold uppercase tracking-wider">PRE-FLIGHT INTEGRATION TEST IN PROGRESS...</span>
                  </>
                )}
                {stage === 'launched' && (
                  <>
                    <span className="w-2.5 h-2.5 rounded-full bg-brand-cyan animate-pulse"></span>
                    <span className="font-mono text-xs text-brand-cyan font-bold uppercase tracking-wider">UNIT DEDEPLOYED AND LIVE IN TRANSIT</span>
                  </>
                )}
                {stage === 'aborted' && (
                  <>
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping"></span>
                    <span className="font-mono text-xs text-red-400 font-bold uppercase tracking-wider text-glow-red">MISSION ABORTED // EMERGENCY SECURE ACTIVE</span>
                  </>
                )}
              </div>
            </div>

            {/* Interactive HUD Sliders (Simulated controls) */}
            {stage === 'launched' && (
              <div className="space-y-4 p-4 rounded-lg bg-brand-surface-container-lowest border border-brand-outline-variant/30 font-mono text-xs">
                <div className="text-brand-cyan uppercase text-[11px] tracking-widest font-bold mb-2">// SECURE VECTOR STEERING overrides</div>
                
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-brand-on-surface-variant">Thrust Matrix</span>
                    <span className="text-brand-cyan font-bold">{thrustSlider}% THRUST</span>
                  </div>
                  <input 
                    type="range" 
                    min="10" 
                    max="120" 
                    value={thrustSlider} 
                    onChange={(e) => {
                      const val = parseInt(e.target.value);
                      setThrustSlider(val);
                      addManualTrigger(`THRUST VECTOR FLUID ADJUSTED TO ${val}%`, 'info');
                    }}
                    className="w-full accent-brand-cyan cursor-none"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-brand-on-surface-variant">Altitude Matrix</span>
                    <span className="text-brand-cyan font-bold">{altitude} M</span>
                  </div>
                  <input 
                    type="range" 
                    min="100" 
                    max="10000" 
                    step="50"
                    value={altitude} 
                    onChange={(e) => {
                      const val = parseInt(e.target.value);
                      setAltitude(val);
                      addManualTrigger(`STABILIZED ALTITUDE LOCK ASSIGNED: ${val} METERS`, 'info');
                    }}
                    className="w-full accent-brand-cyan cursor-none"
                  />
                </div>

                {/* Simulated quick testing triggers */}
                <div className="grid grid-cols-2 gap-2 pt-2">
                  <button 
                    onClick={() => addManualTrigger(`SENSORS DETECT OVERHEAD CLOUD COMPRESSION: STABILIZERS SECURED.`, 'info')}
                    className="p-1 px-2 border border-brand-outline-variant/50 rounded bg-brand-surface-container hover:bg-brand-outline-variant/30 text-[10px] text-left uppercase text-brand-on-surface hover:text-white transition-all"
                  >
                    Cloud Drift
                  </button>
                  <button 
                    onClick={() => addManualTrigger(`TRIGGERED ELECTROMAGNETIC PULSE DIAGNOSTIC LOCK: PASS!`, 'success')}
                    className="p-1 px-2 border border-brand-outline-variant/50 rounded bg-brand-surface-container hover:bg-brand-outline-variant/30 text-[10px] text-left uppercase text-brand-on-surface hover:text-white transition-all"
                  >
                    EMP Diagnostic
                  </button>
                </div>
              </div>
            )}

            {/* Static diagnostic boxes */}
            <div className="grid grid-cols-3 gap-2 text-center font-mono text-[10px] uppercase">
              <div className="p-2 border border-brand-outline-variant/20 rounded bg-brand-surface border-brand-cyan/20">
                <div className="text-brand-cyan font-bold">SIGNAL</div>
                <div className="text-white font-semibold text-xs mt-0.5">{signalStrength}%</div>
              </div>
              <div className="p-2 border border-brand-outline-variant/20 rounded bg-brand-surface">
                <div className="text-brand-purple font-bold">DRIVE TEMP</div>
                <div className="text-white font-semibold text-xs mt-0.5">42.8°C</div>
              </div>
              <div className="p-2 border border-brand-outline-variant/20 rounded bg-brand-surface">
                <div className="text-brand-outline font-bold">BATTERY</div>
                <div className="text-white font-semibold text-xs mt-0.5">READY</div>
              </div>
            </div>

            {/* Tactical actions */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              {stage === 'launched' ? (
                <button 
                  onClick={handleAbort}
                  className="p-3 bg-red-600/20 text-red-400 border border-red-500/30 font-mono text-xs font-bold uppercase rounded hover:bg-red-600 hover:text-white transition-all active:scale-95 flex items-center justify-center gap-2"
                >
                  <ShieldAlert className="w-4 h-4" />
                  Abort Mission
                </button>
              ) : stage === 'aborted' ? (
                <button 
                  onClick={handleReLaunch}
                  className="p-3 bg-brand-cyan-glow text-brand-on-primary font-mono text-xs font-bold uppercase rounded hover:opacity-90 transition-all active:scale-95 flex items-center justify-center gap-2"
                >
                  <Play className="w-4 h-4" />
                  re-initialize
                </button>
              ) : (
                <button 
                  disabled
                  className="p-3 bg-brand-surface-container opacity-50 text-white font-mono text-xs font-bold uppercase rounded flex items-center justify-center gap-2 cursor-not-allowed"
                >
                  <Cpu className="w-4 h-4" />
                  Preparing...
                </button>
              )}
              
              <button 
                onClick={onClose}
                className="p-3 border border-brand-outline-variant text-brand-on-surface-variant font-mono text-xs font-bold uppercase rounded hover:text-white transition-all"
              >
                Close Dock
              </button>
            </div>
          </div>

          {/* Right panel: Live scrolling log console terminal */}
          <div className="lg:col-span-7 flex flex-col h-[420px] lg:h-full min-h-[350px]">
            <div className="font-mono text-[10px] text-brand-outline uppercase tracking-wider mb-2 flex justify-between items-center px-1">
              <span>// Live Console Output</span>
              <span>Buffer Safe</span>
            </div>
            
            <div className="flex-1 bg-brand-surface-container-lowest border border-brand-outline-variant/40 rounded-lg p-4 font-mono text-xs overflow-y-auto flex flex-col gap-2 relative">
              
              {/* Terminal glass decoration lines */}
              <div className="absolute inset-x-0 top-0 h-4 bg-gradient-to-b from-brand-surface-container-lowest via-brand-surface-container-lowest/80 to-transparent pointer-events-none z-10"></div>
              
              <div className="flex-1 py-2 flex flex-col gap-2.5">
                {logs.length === 0 && (
                  <div className="text-brand-outline select-none italic text-center py-20 uppercase font-mono text-xs animate-pulse">
                    Awaiting secure telemetry adapter initialization...
                  </div>
                )}
                {logs.map((log, index) => (
                  <div 
                    key={index}
                    className={`flex items-start gap-2.5 transition-all duration-300 leading-relaxed border-b border-brand-outline-variant/10 pb-1.5`}
                  >
                    <span className="text-brand-outline select-none shrink-0 text-[10px] pt-0.5">[{log.timestamp}]</span>
                    <span className={`shrink-0 uppercase text-[10px] font-bold px-1 rounded flex items-center gap-0.5 ${
                      log.level === 'success' ? 'bg-brand-cyan/10 text-brand-cyan border border-brand-cyan/20' :
                      log.level === 'warn' ? 'bg-brand-purple/10 text-brand-purple border border-brand-purple/20' :
                      'bg-brand-surface-container text-white border border-brand-outline-variant/40'
                    }`}>
                      {log.level === 'success' && <Heart className="w-2.5 h-2.5 text-brand-cyan shrink-0" />}
                      {log.level === 'warn' && <ShieldAlert className="w-2.5 h-2.5 text-brand-purple shrink-0" />}
                      {log.level}
                    </span>
                    <span className="text-brand-on-surface break-all">{log.message}</span>
                  </div>
                ))}
                <div ref={logEndRef} />
              </div>
            </div>

            {/* Bottom launcher state load progress bar */}
            <div className="mt-4 space-y-1.5">
              <div className="flex justify-between items-center text-[10px] font-mono text-brand-on-surface-variant">
                <span className="uppercase tracking-widest font-bold flex items-center gap-1.5">
                  <span className={`w-1.5 h-1.5 rounded-full ${stage === 'launched' ? 'bg-brand-cyan animate-pulse' : 'bg-brand-purple animate-ping'}`} />
                  Preparation Vector Core Status: {stage.toUpperCase()}
                </span>
                <span className="font-bold text-brand-cyan text-xs">{progress}%</span>
              </div>
              <div className="h-1.5 w-full bg-brand-surface-container rounded-full overflow-hidden border border-brand-outline-variant/30 relative">
                <div 
                  className={`h-full transition-all duration-300 relative ${stage === 'aborted' ? 'bg-red-500' : 'bg-brand-cyan'}`}
                  style={{ width: `${progress}%` }}
                >
                  <div className="absolute right-0 top-0 bottom-0 w-2.5 bg-white blur-[4px]" />
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
