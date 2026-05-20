import { useState } from 'react';
import { Cpu, Layers, Shield, Sparkles, X } from 'lucide-react';

interface SchematicsModalProps {
  onClose: () => void;
}

type LayerType = 'structure' | 'power' | 'radar' | 'avionics';

export function SchematicsModal({ onClose }: SchematicsModalProps) {
  const [activeLayer, setActiveLayer] = useState<LayerType>('structure');

  const layers: { id: LayerType; label: string; color: string; description: string; icon: any }[] = [
    {
      id: 'structure',
      label: 'Structural Carbon Layout',
      color: 'text-brand-cyan border-brand-cyan/30',
      description: 'Aerospace-grade hollow carbon frame featuring monocoque strength structures. Dampens internal rotor vibration and distributes external shear forces.',
      icon: Layers
    },
    {
      id: 'power',
      label: 'Ionic Propulsion bus',
      color: 'text-brand-purple border-brand-purple/30',
      description: 'High-voltage solid-state plasma grid lines. Transmits electricity directly to ionizers in the left & right engine channels for zero-combustion flight.',
      icon: Sparkles
    },
    {
      id: 'radar',
      label: 'radar signature override',
      color: 'text-red-400 border-red-500/30',
      description: 'Reflective radar stealth skins with active frequency dispersion meshes. Deflects incoming tactical multi-band LIDAR triggers.',
      icon: Shield
    },
    {
      id: 'avionics',
      label: 'Pega-Core Micro-Avionics',
      color: 'text-yellow-400 border-yellow-500/30',
      description: 'Dual-redundant 8-core CPU nodes integrated with sub-millisecond edge sensors for real-time wind and obstacle corrections.',
      icon: Cpu
    }
  ];

  return (
    <div className="fixed inset-0 bg-brand-bg/90 backdrop-blur-md flex items-center justify-center p-4 z-50 overflow-y-auto">
      <div className="glass-panel w-full max-w-4xl rounded-xl overflow-hidden neon-border-glow border-brand-outline-variant relative">
        <div className="bg-brand-surface-container px-6 py-4 border-b border-brand-outline-variant/65 flex justify-between items-center">
          <div className="flex items-center gap-3 text-brand-cyan">
            <Cpu className="w-5 h-5 animate-spin" style={{ animationDuration: '6s' }} />
            <span className="font-mono text-xs uppercase font-bold tracking-widest">
              Pegasus Avionics Blueprint Engine [v4.0]
            </span>
          </div>
          <button 
            onClick={onClose}
            className="text-brand-on-surface-variant hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-8 text-white">
          
          {/* Layer Selector Left Section */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-sans text-lg font-bold text-brand-primary uppercase">Schematics HUD</h3>
            <p className="font-mono text-xs text-brand-on-surface-variant leading-relaxed">
              Toggle specific hardware layers to project CAD matrices onto the composite viewport.
            </p>

            <div className="space-y-2 pt-2">
              {layers.map(item => {
                const IconComp = item.icon;
                const isSelected = activeLayer === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveLayer(item.id)}
                    className={`w-full p-3 font-mono text-xs uppercase font-bold text-left rounded-lg border transition-all duration-200 cursor-pointer flex items-center gap-3 ${
                      isSelected 
                        ? 'bg-brand-surface-container border-brand-cyan text-brand-cyan shadow-[0_0_10px_rgba(0,219,231,0.1)]' 
                        : 'border-brand-outline-variant/30 hover:border-brand-on-surface-variant/50 text-brand-on-surface-variant'
                    }`}
                  >
                    <IconComp className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Current layer info box */}
            <div className="p-4 rounded-lg bg-brand-surface-container-low border border-brand-outline-variant/30 font-mono text-xs">
              <div className="text-[10px] uppercase text-brand-outline font-bold tracking-widest mb-1.5">// LAYER SPECIFICATION</div>
              <p className="text-brand-on-surface-variant leading-relaxed">
                {layers.find(l => l.id === activeLayer)?.description}
              </p>
            </div>
          </div>

          {/* Blueprint Vector Viewer Section on Right */}
          <div className="lg:col-span-8 flex flex-col justify-between items-center bg-brand-surface-container-lowest border border-brand-outline-variant/40 rounded-xl p-6 relative min-h-[350px] overflow-hidden">
            
            {/* Engineering Grid Decoration in blueprint box */}
            <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none"></div>
            
            <div className="absolute top-3 left-3 bg-brand-surface-container-low/70 border border-brand-outline-variant/30 text-[10px] font-mono p-1 rounded">
              NODE VIEW: RAPTOR-BLUEPRINT.DWG
            </div>

            <div className="absolute top-3 right-3 bg-brand-surface-container-low/70 border border-brand-outline-variant/30 text-[10px] font-mono p-1 rounded text-brand-cyan uppercase animate-pulse">
              SYNC STATUS: PEGA_SECURE
            </div>

            {/* Dynamic Interactive SVG Canvas representing the Drone Blueprint */}
            <div className="flex-1 w-full max-w-md flex items-center justify-center relative z-10 py-4 mt-4">
              <svg 
                viewBox="0 0 400 300" 
                className="w-full h-full max-h-[250px] drop-shadow-[0_0_20px_rgba(0,219,231,0.05)] transition-all duration-300"
              >
                {/* Center Core Circle (CPU Layer) */}
                <circle 
                  cx="200" 
                  cy="150" 
                  r="24" 
                  className={`fill-none stroke-2 transition-all duration-500 ${
                    activeLayer === 'avionics' 
                      ? 'stroke-yellow-400 stroke-[3.5px] drop-shadow-[0_0_8px_rgba(234,179,8,0.5)]' 
                      : 'stroke-brand-outline/40'
                  }`} 
                />
                <circle cx="200" cy="150" r="4" className="fill-brand-cyan" />

                {/* Left wing carbon bone */}
                <line 
                  x1="200" 
                  y1="150" 
                  x2="50" 
                  y2="150" 
                  className={`stroke-[3.5px] transition-all duration-500 ${
                    activeLayer === 'structure' 
                      ? 'stroke-brand-cyan stroke-[4.5px] drop-shadow-[0_0_8px_rgba(0,219,231,0.5)]' 
                      : 'stroke-brand-outline/40'
                  }`} 
                />
                
                {/* Right wing carbon bone */}
                <line 
                  x1="200" 
                  y1="150" 
                  x2="350" 
                  y2="150" 
                  className={`stroke-[3.5px] transition-all duration-500 ${
                    activeLayer === 'structure' 
                      ? 'stroke-brand-cyan stroke-[4.5px] drop-shadow-[0_0_8px_rgba(0,219,231,0.5)]' 
                      : 'stroke-brand-outline/40'
                  }`} 
                />

                {/* Left Ion engine thruster ring */}
                <ellipse 
                  cx="50" 
                  cy="150" 
                  rx="15" 
                  ry="25" 
                  className={`fill-none stroke-2 transition-all duration-500 ${
                    activeLayer === 'power' 
                      ? 'stroke-brand-purple stroke-[3px] drop-shadow-[0_0_10px_rgba(235,178,255,0.6)]' 
                      : 'stroke-brand-outline/40'
                  }`} 
                />

                {/* Right Ion engine thruster ring */}
                <ellipse 
                  cx="350" 
                  cy="150" 
                  rx="15" 
                  ry="25" 
                  className={`fill-none stroke-2 transition-all duration-500 ${
                    activeLayer === 'power' 
                      ? 'stroke-brand-purple stroke-[3px] drop-shadow-[0_0_10px_rgba(235,178,255,0.6)]' 
                      : 'stroke-brand-outline/40'
                  }`} 
                />

                {/* Front nose tracking core */}
                <polygon 
                  points="200,60 170,120 230,120" 
                  className={`fill-none stroke-2 transition-all duration-500 ${
                    activeLayer === 'radar' 
                      ? 'stroke-red-400 stroke-[3px] drop-shadow-[0_0_10px_rgba(248,113,113,0.5)]' 
                      : 'stroke-brand-outline/30'
                  }`} 
                />

                {/* Power distribution wiring bus lines */}
                <path 
                  d="M200,150 L110,150 L50,150" 
                  className={`fill-none stroke-1.5 stroke-dasharray transition-all duration-500 ${
                    activeLayer === 'power' 
                      ? 'stroke-brand-purple [stroke-dasharray:10,5] stroke-[2px] animate-[pulse_2s_infinite]' 
                      : 'stroke-transparent'
                  }`} 
                />
                
                <path 
                  d="M200,150 L290,150 L350,150" 
                  className={`fill-none stroke-1.5 stroke-dasharray transition-all duration-500 ${
                    activeLayer === 'power' 
                      ? 'stroke-brand-purple [stroke-dasharray:10,5] stroke-[2px] animate-[pulse_2s_infinite]' 
                      : 'stroke-transparent'
                  }`} 
                />

                {/* Radar reflection boundaries outer hull */}
                <path 
                  d="M170,50 L50,110 L50,190 L170,250 L230,250 L350,190 L350,110 L230,50 Z" 
                  className={`fill-none stroke-1.5 transition-all duration-500 ${
                    activeLayer === 'radar' 
                      ? 'stroke-red-400 stroke-[2.5px] [stroke-dasharray:6,4] drop-shadow-[0_0_12px_rgba(248,113,113,0.7)] animate-pulse' 
                      : 'stroke-brand-outline/25'
                  }`} 
                />

                {/* Precision alignment crosshairs */}
                <line x1="200" y1="20" x2="200" y2="280" className="stroke-brand-outline/10 stroke-1 [stroke-dasharray:4,4]" />
                <line x1="20" y1="150" x2="380" y2="150" className="stroke-brand-outline/10 stroke-1 [stroke-dasharray:4,4]" />
              </svg>
            </div>

            {/* Bottom coordinate projection readouts */}
            <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-brand-outline-variant/30 font-mono text-[10px] uppercase text-brand-on-surface-variant">
              <div>
                <span className="text-brand-outline block">System Node</span>
                <span className="text-white font-bold">RPT-01 CORE</span>
              </div>
              <div>
                <span className="text-brand-outline block">Layer Type</span>
                <span className={`font-bold uppercase ${
                  activeLayer === 'structure' ? 'text-brand-cyan' :
                  activeLayer === 'power' ? 'text-brand-purple' :
                  activeLayer === 'radar' ? 'text-red-400' :
                  'text-yellow-400'
                }`}>{activeLayer}</span>
              </div>
              <div>
                <span className="text-brand-outline block">Active Voltage</span>
                <span className="text-white font-bold">{activeLayer === 'power' ? '4.8 kV' : '0.0 V'}</span>
              </div>
              <div>
                <span className="text-brand-outline block">Telemetry Grid</span>
                <span className="text-white font-bold">PEGASUS-N04</span>
              </div>
            </div>

          </div>

        </div>

        <div className="bg-brand-surface-container-low px-6 py-4 border-t border-brand-outline-variant/40 flex justify-end">
          <button 
            onClick={onClose}
            className="px-6 py-2.5 bg-brand-cyan text-brand-on-primary font-mono text-xs font-bold rounded uppercase hover:opacity-90 transition-opacity active:scale-95 duration-150"
          >
            Acknowledge Blueprint
          </button>
        </div>
      </div>
    </div>
  );
}
