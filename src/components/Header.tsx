import { useState, useEffect } from 'react';
import { Radio, Wifi, BatteryCharging } from 'lucide-react';

interface HeaderProps {
  onOpenDocs: () => void;
  onOpenCommand: () => void;
}

export function Header({ onOpenDocs, onOpenCommand }: HeaderProps) {
  const [latency, setLatency] = useState(12);
  const [batteryCharge, setBatteryCharge] = useState(100);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Simulate real-time signal variation
  useEffect(() => {
    const interval = setInterval(() => {
      setLatency(prev => {
        const diff = Math.floor(Math.random() * 5) - 2;
        const next = prev + diff;
        return next > 3 ? (next < 25 ? next : 24) : 4;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Simulate battery discharging very slowly
  useEffect(() => {
    const interval = setInterval(() => {
      setBatteryCharge(prev => (prev > 95 ? prev - 1 : 100));
    }, 45000);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const target = document.getElementById(id);
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className="bg-brand-surface/80 backdrop-blur-xl border-b border-white/5 sticky top-0 z-50 overflow-hidden w-full transition-all duration-300">
      {/* Decorative top border */}
      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-brand-cyan/20"></div>
      
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between relative z-20">
        
        {/* Brand Logo & Edition block */}
        <div className="flex items-center gap-6">
          <a 
            href="#hero" 
            onClick={(e) => { e.preventDefault(); scrollToSection('hero'); }}
            className="font-serif text-3xl font-bold text-white tracking-tight italic hover:opacity-85 transition-opacity uppercase"
          >
            Pegasus
          </a>
          
          <div className="hidden lg:flex flex-col border-l border-white/10 pl-6 h-8 justify-center">
            <span className="text-[9px] tracking-[0.3em] font-bold uppercase text-brand-cyan">Edition 2.6</span>
            <span className="text-[8px] tracking-wide text-brand-on-surface-variant font-mono uppercase opacity-50">Logistics OS v4</span>
          </div>
        </div>

        {/* Desktop Links (Editorial Spacing & Sizing) */}
        <div className="hidden md:flex items-center gap-10">
          <button 
            onClick={() => scrollToSection('fleet')} 
            className="text-brand-on-surface-variant hover:text-white text-xs font-medium tracking-[0.2em] uppercase transition-colors duration-200 cursor-pointer"
          >
            Fleet
          </button>
          <button 
            onClick={() => scrollToSection('software')} 
            className="text-brand-on-surface-variant hover:text-white text-xs font-medium tracking-[0.2em] uppercase transition-colors duration-200 cursor-pointer"
          >
            Software
          </button>
          <button 
            onClick={() => scrollToSection('technology')} 
            className="text-brand-on-surface-variant hover:text-white text-xs font-medium tracking-[0.2em] uppercase transition-colors duration-200 cursor-pointer"
          >
            Technology
          </button>
          <button 
            onClick={() => scrollToSection('command')} 
            className="text-brand-on-surface-variant hover:text-white text-xs font-medium tracking-[0.2em] uppercase transition-colors duration-200 cursor-pointer"
          >
            Command
          </button>
          <button 
            onClick={onOpenDocs} 
            className="text-brand-cyan hover:text-white text-xs font-semibold tracking-[0.2em] uppercase transition-all duration-200 cursor-pointer border border-brand-cyan/25 px-2.5 py-1 rounded bg-brand-cyan/5"
          >
            Docs
          </button>
        </div>

        {/* System telemetry readouts */}
        <div className="flex items-center gap-6">
          <div className="hidden sm:flex items-center gap-2 text-brand-on-surface-variant">
            <span className="text-[10px] uppercase tracking-widest font-mono text-brand-on-surface-variant/40">Ping</span>
            <span className="font-mono text-xs text-brand-cyan font-bold">{latency}ms</span>
          </div>

          <div className="flex items-center gap-4 border-l border-white/10 pl-6">
            <span 
              className="text-brand-outline hover:scale-110 transition-transform duration-200 cursor-help" 
              title="Sensors Array: ACTIVE"
            >
              <Radio className="w-4 h-4 opacity-75 text-brand-cyan" />
            </span>
            <span 
              className="text-brand-outline hover:scale-110 transition-transform duration-200 cursor-help" 
              title="Satellite Comms Link: 4 nodes synchronized"
            >
              <Wifi className="w-4 h-4 opacity-75 text-brand-cyan" />
            </span>
            <div 
              className="text-brand-outline hover:scale-110 transition-transform duration-200 cursor-help flex items-center gap-1.5"
              title={`Hardware Battery Grid Status: 3-cell redundancy active. ${batteryCharge}% Charge`}
            >
              <BatteryCharging className="w-4 h-4 opacity-75 text-brand-cyan" />
              <span className="font-mono text-[10px] font-bold text-brand-cyan hidden xs:inline">{batteryCharge}%</span>
            </div>
          </div>

          {/* Mobile Menu Icon */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-brand-on-surface hover:text-brand-cyan transition-colors"
            aria-label="Toggle Menu"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-brand-surface-container border-b border-brand-outline-variant px-6 py-4 flex flex-col gap-4 relative z-20">
          <button 
            onClick={() => scrollToSection('fleet')} 
            className="text-left text-brand-on-surface hover:text-brand-cyan text-sm py-2 font-mono uppercase"
          >
            // 01. Fleet
          </button>
          <button 
            onClick={() => scrollToSection('software')} 
            className="text-left text-brand-on-surface hover:text-brand-cyan text-sm py-2 font-mono uppercase"
          >
            // 02. Software
          </button>
          <button 
            onClick={() => scrollToSection('technology')} 
            className="text-left text-brand-on-surface hover:text-brand-cyan text-sm py-2 font-mono uppercase"
          >
            // 03. Technology
          </button>
          <button 
            onClick={() => scrollToSection('command')} 
            className="text-left text-brand-on-surface hover:text-brand-cyan text-sm py-2 font-mono uppercase"
          >
            // 04. Command
          </button>
          <button 
            onClick={() => { setIsMobileMenuOpen(false); onOpenDocs(); }} 
            className="text-left text-brand-purple hover:text-white text-sm py-2 font-mono uppercase"
          >
            // 05. Documentation
          </button>
        </div>
      )}
    </nav>
  );
}
