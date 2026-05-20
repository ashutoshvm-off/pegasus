import { useState, useEffect } from 'react';
import { 
  Terminal, 
  Copy, 
  Check, 
  ShieldAlert, 
  Orbit, 
  ExternalLink,
  ChevronRight, 
  Zap,
  CheckCircle,
  HelpCircle
} from 'lucide-react';
import { Header } from './components/Header';
import { ConsoleModal } from './components/ConsoleModal';
import { BookingModal } from './components/BookingModal';
import { SchematicsModal } from './components/SchematicsModal';
import { DocsPopup } from './components/DocsPopup';
import { DRONE_CATALOG, ROADMAP_MILESTONES } from './data';
import { Drone } from './types';

export default function App() {
  // Modal states
  const [selectedDrone, setSelectedDrone] = useState<Drone | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isSchematicsOpen, setIsSchematicsOpen] = useState(false);
  const [isDocsOpen, setIsDocsOpen] = useState(false);

  // Shell script copy feedback
  const [copiedScript, setCopiedScript] = useState(false);

  // Fluctuating stats for Synaptic Override section
  const [accuracy, setAccuracy] = useState(99.98);
  const [recovery, setRecovery] = useState(12);

  // Roadmap select filter to show specific milestone deliverable listings inline
  const [activeMilestoneId, setActiveMilestoneId] = useState<string>('vanguard');

  // Real-time UTC ticking clock for Footer telemetry sync
  const [currentTimeUTC, setCurrentTimeUTC] = useState<string>('12:00:00Z');

  // Interactive local states (Raptor home thrust)
  const [raptorThrust, setRaptorThrust] = useState(88);

  useEffect(() => {
    // Synchronize UTC clock
    const clockInterval = setInterval(() => {
      const now = new Date();
      const h = String(now.getUTCHours()).padStart(2, '0');
      const m = String(now.getUTCMinutes()).padStart(2, '0');
      const s = String(now.getUTCSeconds()).padStart(2, '0');
      setCurrentTimeUTC(`${h}:${m}:${s}Z`);
    }, 1000);

    // Fluctuate telemetry parameters lightly
    const statsInterval = setInterval(() => {
      setAccuracy(prev => {
        const drift = (Math.random() - 0.5) * 0.02;
        const next = prev + drift;
        return next > 99.85 ? (next < 99.99 ? parseFloat(next.toFixed(2)) : 99.99) : 99.85;
      });
      setRecovery(prev => {
        const drift = Math.floor(Math.random() * 3) - 1; // -1, 0, or 1
        const next = prev + drift;
        return next > 8 ? (next < 16 ? next : 15) : 9;
      });
    }, 2800);

    return () => {
      clearInterval(clockInterval);
      clearInterval(statsInterval);
    };
  }, []);

  const handleCopyScript = () => {
    const code = `export PEGASUS_ROOT=/sys/fleet
init_subsystem --core-id 0x442
sync_telemetry --node 0x001
[OK] KERNEL READY`;
    navigator.clipboard.writeText(code);
    setCopiedScript(true);
    setTimeout(() => setCopiedScript(false), 2000);
  };

  return (
    <div className="bg-brand-bg text-brand-on-surface min-h-screen relative flex flex-col justify-between selection:bg-brand-cyan-glow selection:text-brand-on-primary font-mono overflow-x-hidden">
      
      {/* Background Decorative Matrix Grid */}
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none z-0" />
      
      {/* Ambient glowing blobs */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-brand-cyan/5 blur-[120px] rounded-full pointer-events-none z-0" />
      <div className="absolute top-2/3 right-10 w-[450px] h-[450px] bg-brand-purple/5 blur-[140px] rounded-full pointer-events-none z-0" />

      {/* Global Header */}
      <Header 
        onOpenDocs={() => setIsDocsOpen(true)} 
        onOpenCommand={() => setIsBookingOpen(true)} 
      />

      {/* Main scrolling layout */}
      <main className="relative z-10 flex-grow w-full">
        
        {/* HERO SECTION */}
        <section 
          id="hero" 
          className="relative min-h-[90vh] flex items-center justify-center pt-24 pb-16 px-6 lg:px-16 border-b border-white/5"
        >
          <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Left Column: Vision & Actions (Editorial Showcase) */}
            <div className="lg:col-span-7 space-y-10 flex flex-col text-left py-4">
              <div className="flex flex-col gap-1">
                <span className="text-[10px] tracking-[0.3em] font-bold uppercase text-brand-cyan opacity-80">
                  Edition 2.6 // Technical Asset
                </span>
                <div className="h-[1px] w-12 bg-brand-cyan/60"></div>
              </div>
              
              <h1 className="text-5xl sm:text-7xl lg:text-[100px] leading-[0.85] font-extrabold uppercase tracking-[-0.04em] text-white">
                <span className="block">REDEFINING</span>
                <span className="block ml-10 sm:ml-20 italic font-serif font-light text-brand-cyan lowercase">The Sky</span>
              </h1>
              
              <div className="flex items-start gap-6 ml-1">
                <div className="w-12 h-[1px] bg-white/20 mt-3 shrink-0"></div>
                <p className="max-w-xl text-sm leading-relaxed text-brand-on-surface-variant tracking-wide">
                  Autonomous logistical orchestration powered by Pegasus OS. We build next-generation high-altitude surveillance systems and heavy-lift fleet technologies that elevate functional aerospace infrastructure beyond transient limits.
                </p>
              </div>

              <div className="flex flex-wrap gap-6 pt-2">
                <button 
                  onClick={() => setIsBookingOpen(true)}
                  className="px-8 py-4 bg-brand-cyan text-brand-on-primary font-bold text-xs tracking-widest uppercase hover:opacity-90 transition-all active:scale-95 duration-200 cursor-pointer rounded-none border border-brand-cyan/20"
                >
                  Initiate Command
                </button>
                <button 
                  onClick={() => setIsSchematicsOpen(true)}
                  className="px-8 py-4 border border-white/10 text-brand-cyan font-bold text-xs tracking-widest uppercase hover:bg-white/5 hover:border-brand-cyan/40 transition-all active:scale-95 duration-200 cursor-pointer rounded-none"
                >
                  View Schematics
                </button>
              </div>
            </div>

            {/* Right Column: Active Hardware HUD with Editorial Contrast Sidebar */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-12 gap-6 relative">
              <div className="sm:col-span-8 relative">
                <div className="absolute -inset-10 bg-brand-cyan/5 blur-[120px] rounded-full pointer-events-none" />
                
                <div className="p-1 rounded-sm border border-white/10 bg-brand-surface-container overflow-hidden group shadow-2xl relative">
                  {/* Embedded dynamic scan lines */}
                  <div className="scanline" />
                  
                  <img 
                    alt="Advanced Pegasus Drone" 
                    className="rounded-sm opacity-80 duration-700 h-[380px] w-full object-cover transition-all" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBSkZrGR279eAPOfsbR46So8ySa9iS8a_u4odFT-I84735MYwzo4WssS5RsAaUhkhFIglxft6IqDSS9AhsOtZ5AgsqQCPm8AXu66pWVac6cjZddOQx8rZQqtFb7UH7tn2vxjE2HLJcQ0QgVJdqM7cS9h4rHwwDzPvGFHwDIQxYu49ute0uxyhg7q8-MAfhjT16yPL5w77nsgtaYpdHTmIY6YTq4KNdPj7UeEu112MImweMVj4SCZaVvuAR2YE-uUFAF7uVc3zPZWmc"
                  />

                  {/* Interactive slider for Thrust HUD simulation */}
                  <div className="absolute bottom-4 left-4 right-4 p-4 bg-brand-surface-container-lowest/95 border border-white/10 rounded-sm text-white font-mono text-[10px] space-y-3 shadow-md z-20">
                    <div className="flex justify-between items-center font-bold text-brand-cyan">
                      <span>PILOT HUD: P-01 RAPTOR</span>
                      <span className="bg-brand-cyan/10 px-1.5 py-0.5 animate-pulse tracking-wide font-bold">{raptorThrust}% THRUST</span>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <input 
                        type="range" 
                        min="10" 
                        max="115" 
                        value={raptorThrust} 
                        onChange={e => setRaptorThrust(Number(e.target.value))}
                        className="w-full h-1 bg-brand-surface-container rounded-none accent-brand-cyan cursor-none"
                      />
                    </div>

                    <div className="flex justify-between text-[8px] text-brand-on-surface-variant opacity-60">
                      <span>STEERING LOCK: AUTO</span>
                      <span>RANGE LOCK: 1,280FT</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Side Specimen Panel matching the Design HTML's Right Column layout */}
              <div className="sm:col-span-4 flex flex-col justify-between py-2 border-l border-white/15 pl-6 font-mono text-xs">
                <div className="space-y-6">
                  <div className="space-y-1.5">
                    <span className="text-[9px] uppercase tracking-widest text-[#E2C39B] font-bold">STATUS SYSTEM</span>
                    <p className="leading-snug text-white font-light text-[11px]">Core active. Low-vibration diagnostics nominal.</p>
                  </div>
                  <div className="space-y-1.5">
                    <span className="text-[9px] uppercase tracking-widest text-[#E2C39B] font-bold">GRID LOCATION</span>
                    <p className="leading-snug text-white/70 font-light text-[11px]">35° 40' N, 139° 45' E<br/>Pacific Hanger 04</p>
                  </div>
                </div>

                <div className="mt-8">
                  <div className="aspect-[3/4] bg-white/5 rounded-sm relative overflow-hidden flex items-center justify-center border border-white/10">
                    <div className="absolute inset-0 opacity-20" style={{ background: "radial-gradient(circle at 50% 50%, #E2C39B 0%, transparent 70%)" }}></div>
                    <span className="text-[8px] uppercase tracking-[0.4em] text-[#E2C39B] rotate-90 whitespace-nowrap opacity-60">SPECIMEN P-01</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* FLEET SECTION */}
        <section 
          id="fleet" 
          className="py-24 px-6 lg:px-16 border-t border-white/10 max-w-7xl mx-auto"
        >
          {/* Header titles */}
          <div className="flex flex-col gap-4 mb-20 max-w-3xl text-left border-l-2 border-[#E2C39B] pl-8">
            <div className="flex items-center gap-2 text-brand-cyan tracking-[0.2em] font-bold text-[10px] uppercase font-mono">
              <span className="pulse-dot w-1.5 h-1.5 rounded-full bg-brand-cyan" />
              Operational Readiness: 100% // Verified Asset Group
            </div>
            
            <h2 className="text-4xl sm:text-6xl font-extrabold text-white uppercase tracking-tight leading-[0.95]">
              DRONE FLEET <br />
              <span className="text-brand-cyan font-serif italic lowercase font-light font-normal text-3xl sm:text-5xl block mt-2">deployment catalog</span>
            </h2>
            
            <p className="font-mono text-xs text-brand-on-surface-variant max-w-xl leading-relaxed mt-2">
              Access the definitive specifications for the Pegasus autonomous fleet. Each unit is integrated with Fleet OS 4.0, featuring ultra-low latency telemetry and remote-command capabilities.
            </p>
          </div>

          {/* Catalog grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {DRONE_CATALOG.map(drone => (
              <div 
                key={drone.id}
                className="bg-brand-surface-container/40 group relative overflow-hidden transition-all duration-300 rounded-none border border-white/10 hover:border-brand-cyan/40 flex flex-col justify-between"
              >
                <div className="p-6 space-y-6">
                  {/* Top row description */}
                  <div className="flex justify-between items-start">
                    <div className="flex flex-col gap-2">
                      <span className="font-mono text-[9px] tracking-wider text-brand-cyan bg-brand-cyan/5 border border-brand-cyan/15 px-2 py-1 w-fit rounded-none font-bold uppercase">
                        {drone.serial}
                      </span>
                      <h3 className="text-2xl font-bold text-white uppercase tracking-tight mt-1">
                        {drone.name}
                      </h3>
                    </div>
                  </div>

                  {/* Thumbnail */}
                  <div className="aspect-video w-full relative overflow-hidden rounded-none bg-brand-surface-container-lowest border border-white/5">
                    <img 
                      alt={drone.name} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-102 opacity-85" 
                      src={drone.image}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-bg/85 via-transparent to-transparent pointer-events-none" />
                  </div>

                  {/* Operational indicators specs */}
                  <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-6 font-mono text-[11px]">
                    <div className="flex flex-col gap-1">
                      <span className="text-[9px] text-[#E2C39B] uppercase font-bold tracking-wider">Max Flight Time</span>
                      <span className="text-white font-semibold">{drone.maxFlightTime}</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-[9px] text-[#E2C39B] uppercase font-bold tracking-wider">Payload Cap</span>
                      <span className="text-white font-semibold">{drone.payload}</span>
                    </div>
                  </div>
                </div>

                {/* Bottom Trigger Action */}
                <div className="p-6 pt-0">
                  <button 
                    onClick={() => setSelectedDrone(drone)}
                    className="w-full py-3.5 bg-transparent hover:bg-brand-cyan hover:text-brand-on-primary text-brand-cyan border border-brand-cyan/30 hover:border-transparent font-mono text-xs uppercase font-bold rounded-none duration-300 transition-all cursor-pointer text-center tracking-widest"
                  >
                    {drone.actionText}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SOFTWARE SECTION */}
        <section 
          id="software" 
          className="py-24 bg-[#0E0E0E] border-t border-b border-white/10 px-6 lg:px-16"
        >
          <div className="max-w-7xl mx-auto space-y-20">
            
            {/* Center titles */}
            <div className="text-center space-y-4 max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/[0.03] border border-white/10 text-brand-cyan text-[10px] uppercase tracking-[0.25em] font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan animate-pulse" />
                System status: operating nominal
              </div>
              
              <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight uppercase">
                Integrated Fleet <span className="font-serif italic text-brand-cyan lowercase font-normal">intelligence</span>
              </h2>
              
              <p className="font-mono text-xs text-brand-on-surface-variant max-w-xl mx-auto leading-relaxed">
                The Pegasus software stack leverages low-latency edge computing and autonomous AI to redefine aerospace logistical operations. Engineered for extreme real-world precision.
              </p>
            </div>

            {/* Layout grids */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
              
              {/* Left Side: Pegasus OS shell init terminal */}
              <div className="md:col-span-7 flex flex-col">
                <div className="p-6 sm:p-10 bg-brand-surface-container/25 border border-white/10 rounded-none flex flex-col justify-between h-full space-y-8">
                  <div className="space-y-3 text-left">
                    <h3 className="text-2xl font-bold text-white uppercase tracking-tight">Pegasus OS</h3>
                    <p className="font-mono text-xs text-brand-on-surface-variant leading-relaxed">
                      Our proprietary real-time operating system (RTOS) optimized for sub-millisecond telemetry processing and hardware-level security. Use commands directly.
                    </p>
                  </div>

                  {/* Monospaced code box */}
                  <div className="bg-brand-surface-container-lowest p-6 rounded-none border border-white/10 font-mono text-xs relative group mt-4">
                    <div className="flex justify-between items-center mb-4 text-[#A0A0A0] text-[9px] uppercase font-bold tracking-widest">
                      <span className="text-[#E2C39B] font-mono">pegasus_kernel_init.sh</span>
                      <button 
                        onClick={handleCopyScript}
                        className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer text-[9px]"
                        title="Copy shell init code"
                      >
                        {copiedScript ? (
                          <Check className="w-3.5 h-3.5 text-brand-cyan" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                        <span>{copiedScript ? 'COPIED!' : 'COPY'}</span>
                      </button>
                    </div>

                    <pre className="text-brand-cyan overflow-x-auto text-left leading-relaxed py-1">
<code># Initializing Subsystem Anchors
export PEGASUS_ROOT=/sys/fleet
init_subsystem --core-id 0x442
sync_telemetry --node 0x001
[OK] KERNEL READY</code>
                    </pre>
                  </div>
                </div>
              </div>

              {/* Right Side: Neural architecture block */}
              <div className="md:col-span-5 flex flex-col">
                <div className="p-6 sm:p-10 bg-brand-surface-container/25 border border-white/10 rounded-none relative overflow-hidden flex flex-col justify-center h-full space-y-8 text-left min-h-[305px]">
                  <div className="absolute top-0 right-0 w-36 h-36 bg-brand-cyan/5 blur-[80px] rounded-full pointer-events-none" />
                  
                  <span className="w-12 h-12 rounded-none bg-brand-cyan/5 border border-brand-cyan/25 flex items-center justify-center text-brand-cyan">
                    <Terminal className="w-5 h-5 opacity-80" />
                  </span>

                  <div className="space-y-3">
                    <h4 className="text-xl font-bold text-white uppercase tracking-tight">Neural Architecture</h4>
                    <p className="font-mono text-xs text-brand-on-surface-variant leading-relaxed">
                      Edge-optimized neural networks running directly on high-performance microprocessors for zero-latency decision making in complex, wind-reactive environments.
                    </p>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </section>

        {/* TECHNOLOGY AUTONOMY SECTION */}
        <section 
          id="technology" 
          className="py-24 border-t border-white/10 px-6 lg:px-16 max-w-7xl mx-auto"
        >
          <div className="space-y-24">
            
            {/* Synaptic Override row */}
            <div className="flex flex-col lg:flex-row gap-16 items-center">
              
              {/* Overrides descriptive text left */}
              <div className="flex-grow space-y-8 text-left lg:w-1/2">
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] tracking-[0.3em] font-bold uppercase text-brand-cyan">
                    System Autonomy // Link Node 04
                  </span>
                  <div className="h-[1px] w-8 bg-brand-cyan/60"></div>
                </div>
                
                <h2 className="text-4xl sm:text-6xl font-extrabold uppercase tracking-tight leading-[0.95] text-white">
                  NEURAL LINK <br />
                  <span className="text-brand-cyan font-serif italic lowercase font-light font-normal text-3xl sm:text-5xl block mt-2">synaptic override</span>
                </h2>
                
                <p className="font-mono text-xs text-brand-on-surface-variant leading-relaxed">
                  The Neural Link is more than an autopilot—it is a synthetic tactical consciousness. By mapping over 4.2 petabytes of sensor data per second, command nodes foresee mechanical deviations or turbulence before they impact aircraft vectors.
                </p>

                {/* Real-time fluctuating hardware gauges */}
                <div className="grid grid-cols-2 gap-6 pt-6 border-t border-white/10">
                  <div className="p-5 border border-white/10 bg-white/[0.02] rounded-none">
                    <div className="font-mono text-[9px] text-[#A0A0A0] font-bold uppercase tracking-widest">PREDICTION ACCURACY</div>
                    <div className="text-2xl sm:text-3xl font-extrabold text-white mt-2">
                      {accuracy}%
                    </div>
                  </div>
                  <div className="p-5 border border-white/10 bg-white/[0.02] rounded-none">
                    <div className="font-mono text-[9px] text-[#A0A0A0] font-bold uppercase tracking-widest">NODE RECOVERY</div>
                    <div className="text-2xl sm:text-3xl font-extrabold text-white mt-2">
                      {recovery}ms
                    </div>
                  </div>
                </div>
              </div>

              {/* Neural link system overlay representation on right */}
              <div className="w-full relative lg:w-1/2">
                <div className="absolute -inset-10 bg-brand-cyan/5 blur-[120px] rounded-full pointer-events-none" />
                
                <div className="rounded-none overflow-hidden border border-white/10 aspect-video group relative shadow-2xl bg-brand-surface-container">
                  <img 
                    alt="Neural Link System" 
                    className="w-full h-full object-cover opacity-70 transition-all duration-700 hover:scale-102" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDUOVVpttt4MCq-nleGtAqMcX1f6a9NVkxuMIGdk6XTckFQ3Z-C8NzC5AD6Gnvx0C7DxT8ueSoHxAXggA_-AkSCe752vzhTiO6N0jqgffDk9Z77pbUziwBv7IcJKV58XyAN9sG-plMBxb-CLeOp025es2kukQclUpliBy3MpDhLriaEw__ZE0XNYf4h4PeghGAqKWjFQ96Y-iRysnwPFWhh2c8mAwqtwKz2fGBQ_uY3D5u2XObFTht3v-dOxbtJTIAHEN1zkltvmOs"
                  />
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-bg/95 via-transparent to-transparent pointer-events-none" />
                  
                  <div className="absolute bottom-6 left-6 flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-brand-cyan animate-pulse" />
                    <span className="font-mono text-xs uppercase font-bold text-brand-cyan tracking-widest">
                      Neural Link OS v4.0 Active
                    </span>
                  </div>
                </div>
              </div>

            </div>

            {/* Interactive Timeline Roadmap representation */}
            <div className="bg-brand-surface-container/20 p-8 sm:p-14 border border-white/10 rounded-none relative">
              <div className="absolute top-0 right-10 w-24 h-24 bg-brand-cyan/5 blur-[80px] rounded-full pointer-events-none" />
              
              <h3 className="text-2xl sm:text-4xl font-extrabold mb-14 text-center tracking-tight text-white uppercase">
                Enterprise Mission <span className="font-serif italic text-brand-cyan lowercase font-normal">roadmap</span>
              </h3>
              
              <div className="max-w-4xl mx-auto relative pt-4">
                {/* Vertical Central timeline connection line */}
                <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[1px] bg-white/10" />

                <div className="space-y-16">
                  {ROADMAP_MILESTONES.map((milestone, idx) => {
                    const isEven = idx % 2 === 0;
                    const isSelected = activeMilestoneId === milestone.id;
                    const dotColor = 'border-brand-cyan';
                    const glowColor = isSelected ? 'shadow-[0_0_12px_rgba(226,195,155,0.2)]' : '';
                    
                    return (
                      <div 
                        key={milestone.id} 
                        className={`flex flex-col md:flex-row items-start relative select-none md:gap-12 lg:gap-16 cursor-pointer group`}
                        onClick={() => setActiveMilestoneId(milestone.id)}
                      >
                        {/* Milestone dot alignment */}
                        <div className="absolute left-6 md:left-1/2 -translate-x-[11px] top-1 md:top-2 z-10">
                          <div className={`w-[22px] h-[22px] rounded-full bg-brand-bg border-4 ${dotColor} ${glowColor} flex items-center justify-center transition-transform group-hover:scale-110 duration-200`}>
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan" />
                          </div>
                        </div>

                        {/* Content text */}
                        <div className={`pl-12 md:pl-0 w-full md:w-1/2 text-left ${isEven ? 'md:text-right md:pr-12' : 'md:order-last md:pl-12'}`}>
                          <div className="font-mono text-[10px] uppercase font-bold tracking-widest mb-1.5 text-brand-cyan">
                            {milestone.quarter}
                          </div>
                          
                          <h4 className="text-lg font-bold text-white uppercase group-hover:text-brand-cyan transition-colors">
                            {milestone.title}
                          </h4>
                          
                          <p className="font-mono text-xs text-brand-on-surface-variant mt-2.5 leading-relaxed">
                            {milestone.description}
                          </p>

                          {/* Dynamic clickable details expander indicator */}
                          <div className={`mt-4 flex items-center gap-1.5 text-[10px] font-bold text-brand-cyan ${isEven ? 'md:justify-end' : 'justify-start'}`}>
                            <span className="uppercase tracking-widest">{isSelected ? 'ACTIVE FOCUS WINDOW' : 'CLICK TO UNFOLD SPECIFICATION'}</span>
                            <ChevronRight className={`w-3.5 h-3.5 transition-transform ${isSelected ? 'rotate-90' : ''}`} />
                          </div>
                        </div>

                        {/* Right / Left Deliverables detail expansion drawer */}
                        <div className={`w-full md:w-1/2 pl-12 md:pl-12 md:pr-0 ${isEven ? 'md:order-last' : 'md:text-right md:pr-12 md:pl-0'}`}>
                          {isSelected ? (
                            <div className="p-5 rounded-none bg-[#090909]/90 border border-white/10 space-y-3.5 text-left transition-all duration-300">
                              <span className="text-[9px] uppercase font-bold text-brand-cyan tracking-widest flex items-center gap-1.5 border-b border-white/5 pb-2">
                                <Zap className="w-3.5 h-3.5 text-brand-cyan animate-pulse" />
                                Subsystem Milestones
                              </span>
                              <ul className="space-y-2 font-mono text-[11px] text-brand-on-surface-variant pr-1">
                                {milestone.deliverables.map((item, dIdx) => (
                                  <li key={dIdx} className="flex items-start gap-2.5 leading-normal">
                                    <CheckCircle className="w-4 h-4 shrink-0 text-brand-cyan pt-0.5" />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ) : (
                            <div className="hidden md:block py-6 text-brand-on-surface-variant/30 font-mono text-[11px]">
                              // Click to view active specs link overlay
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* READY FOR ASCENT CTA SECTION */}
        <section 
          id="command" 
          className="py-32 px-6 lg:px-16 text-center relative overflow-hidden border-t border-white/10"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-brand-cyan/5 blur-[120px] rounded-full pointer-events-none" />
          
          <div className="relative z-10 max-w-3xl mx-auto flex flex-col gap-8 items-center">
            <h2 className="text-4xl sm:text-6xl font-extrabold text-white uppercase tracking-tight">
              Ready for <span className="font-serif italic text-brand-cyan lowercase block sm:inline font-normal">ascent?</span>
            </h2>
            
            <p className="font-mono text-xs sm:text-sm text-brand-on-surface-variant leading-relaxed max-w-xl">
              Join the enterprise partners who are scaling their global operations with Pegasus. The sky is no longer the limit—it is the unified software platform.
            </p>
            
            <div className="flex flex-wrap justify-center gap-6 pt-4">
              <button 
                onClick={() => setIsBookingOpen(true)}
                className="px-10 py-4 bg-brand-cyan text-brand-on-primary font-bold text-xs uppercase tracking-widest rounded-none hover:opacity-90 transition-all active:scale-95 duration-200 cursor-pointer"
              >
                BOOK A DEMO
              </button>
              <button 
                onClick={() => setIsDocsOpen(true)}
                className="px-10 py-4 border border-white/15 text-white font-bold text-xs uppercase tracking-widest rounded-none hover:bg-white/5 transition-all active:scale-95 duration-200 cursor-pointer"
              >
                DOCUMENTATION
              </button>
            </div>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="bg-brand-surface-container-lowest border-t border-white/15 relative z-10">
        <div className="max-w-7xl mx-auto px-6 py-14 flex flex-col md:flex-row justify-between items-center gap-6">
          
          {/* Logo & Clock */}
          <div className="flex flex-col items-center md:items-start gap-3">
            <div className="font-serif text-3xl font-bold text-white italic uppercase tracking-tight">
              Pegasus
            </div>
            
            <div className="font-mono text-[9px] text-[#A0A0A0] font-bold flex items-center gap-2 tracking-widest">
              <span className="w-1.5 h-1.5 bg-brand-cyan rounded-full animate-pulse" />
              LAST SYSTEM SYNC: {currentTimeUTC}
            </div>
          </div>

          {/* Nav links */}
          <div className="flex flex-wrap justify-center gap-8 text-[11px] font-bold uppercase tracking-wider font-mono">
            <button 
              onClick={() => setIsDocsOpen(true)}
              className="text-brand-on-surface-variant hover:text-brand-cyan transition-colors cursor-pointer"
            >
              Logistics
            </button>
            <button 
              onClick={() => setIsDocsOpen(true)}
              className="text-brand-on-surface-variant hover:text-brand-cyan transition-colors cursor-pointer"
            >
              Fleet OS
            </button>
            <button 
              onClick={() => setIsSchematicsOpen(true)}
              className="text-brand-on-surface-variant hover:text-brand-cyan transition-colors cursor-pointer"
            >
              Schematics
            </button>
            <button 
              onClick={() => setIsDocsOpen(true)}
              className="text-brand-on-surface-variant hover:text-brand-cyan transition-colors cursor-pointer"
            >
              Safety
            </button>
          </div>

          {/* Copy statement */}
          <div className="text-brand-on-surface-variant text-[10px] tracking-wide font-mono text-center md:text-right leading-relaxed opacity-75">
            © 2026 PEGASUS DRONE TECH. <br />
            ALL SYSTEMS INTEGRATION NOMINAL.
          </div>

        </div>
      </footer>

      {/* RENDER ACTIVE INTERACTIVE MODALS */}
      {selectedDrone && (
        <ConsoleModal 
          drone={selectedDrone} 
          onClose={() => setSelectedDrone(null)} 
        />
      )}

      {isBookingOpen && (
        <BookingModal 
          onClose={() => setIsBookingOpen(false)} 
        />
      )}

      {isSchematicsOpen && (
        <SchematicsModal 
          onClose={() => setIsSchematicsOpen(false)} 
        />
      )}

      {isDocsOpen && (
        <DocsPopup 
          onClose={() => setIsDocsOpen(false)} 
        />
      )}

    </div>
  );
}
