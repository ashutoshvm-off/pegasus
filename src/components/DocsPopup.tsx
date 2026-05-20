import { useState } from 'react';
import { BookOpen, Code, Terminal, X, Copy, Check } from 'lucide-react';

interface DocsPopupProps {
  onClose: () => void;
}

export function DocsPopup({ onClose }: DocsPopupProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const apiEndpoints = [
    {
      id: 'init_subsystem',
      name: 'init_subsystem --core-id [HEX]',
      description: 'Initializes the custom hardware core matrix on the selected drone. Configures thermal telemetry sensors and establishes motor rotor coils communication.',
      param: '--core-id: Unique hex address of aircraft microprocessor (e.g. 0x442)',
      returnValue: '0x00 -> Nominal, 0x01 -> Sensor Timeout Fail, 0x02 -> Overvoltage Fault',
      example: 'init_subsystem --core-id 0x442'
    },
    {
      id: 'sync_telemetry',
      name: 'sync_telemetry --node [ID]',
      description: 'Pairs internal telemetry nodes to active Low Earth Orbit satellites. Relays location, remaining flight charge, and crosswind speed indicators.',
      param: '--node: Multi-node tracking channel. Coordinates satellite alignment.',
      returnValue: 'JSON string structure containing altitude, pitch, roll, and latency indicators.',
      example: 'sync_telemetry --node 0x001'
    },
    {
      id: 'deploy_swarm',
      name: 'deploy_swarm --size [N] --pattern [STR]',
      description: 'Invokes tactical group swarm protocols. Coordinates multiple aircraft to dynamically space and maintain anti-collision boundaries.',
      param: '--size: Number of participating aircraft. --pattern: Grid shape config (e.g. "V_SHAPE")',
      returnValue: 'Cryptographically secure vector flight plan hashes.',
      example: 'deploy_swarm --size 500 --pattern V_SHAPE'
    }
  ];

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="fixed inset-0 bg-brand-bg/90 backdrop-blur-md flex items-center justify-center p-4 z-50 overflow-y-auto">
      <div className="glass-panel w-full max-w-3xl rounded-xl overflow-hidden neon-border-glow border-brand-outline-variant relative">
        <div className="bg-brand-surface-container px-6 py-4 border-b border-brand-outline-variant/65 flex justify-between items-center">
          <div className="flex items-center gap-3 text-brand-cyan">
            <BookOpen className="w-5 h-5" />
            <span className="font-mono text-xs uppercase font-bold tracking-widest">
              Pegasus OS Kernel Documentation [API Reference]
            </span>
          </div>
          <button 
            onClick={onClose}
            className="text-brand-on-surface-variant hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6 text-white text-xs max-h-[75vh] overflow-y-auto">
          <div>
            <h3 className="font-sans text-lg font-bold text-brand-primary uppercase flex items-center gap-2">
              <Terminal className="w-4 h-4 text-brand-cyan" />
              Pegasus OS Command Utilities
            </h3>
            <p className="font-mono text-brand-on-surface-variant leading-relaxed mt-2">
              The Pegasus drone fleet is orchestrated through modular bash-equivalent API nodes. Review the core specifications below to integrate with defense systems.
            </p>
          </div>

          <div className="space-y-4">
            {apiEndpoints.map(api => (
              <div 
                key={api.id}
                className="p-4 rounded-lg bg-brand-surface-container-low border border-brand-outline-variant/20 font-mono space-y-3"
              >
                <div className="flex justify-between items-center bg-brand-surface-container-lowest p-2 rounded border border-brand-outline-variant/30">
                  <span className="text-brand-cyan font-bold text-xs">{api.name}</span>
                  <button 
                    onClick={() => handleCopy(api.id, api.example)}
                    className="text-brand-outline hover:text-white transition-colors flex items-center gap-1 cursor-pointer"
                    title="Copy command template"
                  >
                    {copiedId === api.id ? (
                      <Check className="w-3.5 h-3.5 text-brand-cyan" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span className="text-[10px]">{copiedId === api.id ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <p className="text-brand-on-surface-variant leading-relaxed pr-2">
                  {api.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1.5 text-[11px] text-brand-outline border-t border-brand-outline-variant/10">
                  <div>
                    <span className="text-brand-purple font-semibold block">Parameters</span>
                    <span className="text-brand-on-surface-variant">{api.param}</span>
                  </div>
                  <div>
                    <span className="text-brand-cyan font-semibold block">Return Signature</span>
                    <span className="text-brand-on-surface-variant">{api.returnValue}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-lg border border-brand-purple/20 bg-brand-purple/5 font-mono text-[11px] leading-relaxed">
            <span className="text-brand-purple font-bold block uppercase mb-1 flex items-center gap-1.5">
              <Code className="w-4 h-4" />
              Security Authorization Mandate
            </span>
            All API commands must carry high-level cryptographic handshakes. Any node pairing that registers latency metrics greater than 10.0ms will trigger automated parachute deceleration and return-to-base (RTB) protocols immediately.
          </div>
        </div>

        <div className="bg-brand-surface-container-low px-6 py-4 border-t border-brand-outline-variant/40 flex justify-end">
          <button 
            onClick={onClose}
            className="px-6 py-2.5 bg-brand-cyan text-brand-on-primary font-mono text-xs font-bold rounded uppercase hover:opacity-90 transition-opacity active:scale-95 duration-150"
          >
            Acknowledge API
          </button>
        </div>
      </div>
    </div>
  );
}
