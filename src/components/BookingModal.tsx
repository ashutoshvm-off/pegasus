import React, { useState } from 'react';
import { Calendar, CheckCircle2, Ticket, X } from 'lucide-react';

interface BookingModalProps {
  onClose: () => void;
}

export function BookingModal({ onClose }: BookingModalProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    company: '',
    fleetSize: '1-5',
    chosenUnit: 'all',
    briefNotes: ''
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [ticketNumber, setTicketNumber] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.company) {
      alert('Please fill out all required fields.');
      return;
    }

    setLoading(true);
    
    // Simulate high-performance server encryption handshake for slot reservation
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      const randNum = Math.floor(100000 + Math.random() * 900000);
      setTicketNumber(`PEGASUS-CONFIRMED #SLOT-${randNum}`);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 bg-brand-bg/90 backdrop-blur-md flex items-center justify-center p-4 z-50 overflow-y-auto">
      <div className="glass-panel w-full max-w-lg rounded-xl overflow-hidden neon-border-glow border-brand-outline-variant relative">
        <div className="bg-brand-surface-container px-6 py-4 border-b border-brand-outline-variant/65 flex justify-between items-center">
          <div className="flex items-center gap-3 text-brand-cyan">
            <Calendar className="w-5 h-5" />
            <span className="font-mono text-xs uppercase font-bold tracking-widest">
              Pegasus Flight Slot Scheduler
            </span>
          </div>
          <button 
            onClick={onClose}
            className="text-brand-on-surface-variant hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 text-white text-xs">
          {!success ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="font-mono text-brand-on-surface-variant leading-relaxed">
                Provide enterprise metrics below to schedule a prioritized tactical flight simulation demonstration. A defense liaison will reach out with telemetry assets within 12 hours.
              </p>

              {/* Enterprise Credentials */}
              <div className="space-y-3 pt-2">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono uppercase text-[10px] text-brand-outline tracking-wider font-bold">
                      Full Legal Name *
                    </label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. Capt. Sarah Jenkins"
                      value={formData.fullName}
                      onChange={e => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full bg-brand-surface-container-lowest border border-brand-outline-variant/40 rounded p-2.5 outline-none font-mono text-xs focus:border-brand-cyan transition-colors"
                    />
                  </div>
                  
                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono uppercase text-[10px] text-brand-outline tracking-wider font-bold">
                      Agency / Corporate Email *
                    </label>
                    <input 
                      type="email" 
                      required
                      placeholder="sjenkins@agency.gov"
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-brand-surface-container-lowest border border-brand-outline-variant/40 rounded p-2.5 outline-none font-mono text-xs focus:border-brand-cyan transition-colors"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="font-mono uppercase text-[10px] text-brand-outline tracking-wider font-bold">
                    Organization / Company *
                  </label>
                  <input 
                    type="text" 
                    required
                    placeholder="Lockheed Aerospace Systems"
                    value={formData.company}
                    onChange={e => setFormData({ ...formData, company: e.target.value })}
                    className="w-full bg-brand-surface-container-lowest border border-brand-outline-variant/40 rounded p-2.5 outline-none font-mono text-xs focus:border-brand-cyan transition-colors"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono uppercase text-[10px] text-brand-outline tracking-wider font-bold">
                      Expected Fleet Size
                    </label>
                    <select 
                      value={formData.fleetSize}
                      onChange={e => setFormData({ ...formData, fleetSize: e.target.value })}
                      className="w-full bg-brand-surface-container-lowest border border-brand-outline-variant/40 rounded p-2.5 outline-none font-mono text-xs focus:border-brand-cyan transition-colors text-white"
                    >
                      <option value="1-5">1-5 Units (Tactical Scout)</option>
                      <option value="5-20">5-20 Units (Fleet Squadron)</option>
                      <option value="20-100">20-100 Units (Industrial Swarm)</option>
                      <option value="100+">100+ Units (Enterprise Global Grid)</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono uppercase text-[10px] text-brand-outline tracking-wider font-bold">
                      Demonstration Target Drone
                    </label>
                    <select 
                      value={formData.chosenUnit}
                      onChange={e => setFormData({ ...formData, chosenUnit: e.target.value })}
                      className="w-full bg-brand-surface-container-lowest border border-brand-outline-variant/40 rounded p-2.5 outline-none font-mono text-xs focus:border-brand-cyan transition-colors text-white"
                    >
                      <option value="all">Compare All Units (Tactical Display)</option>
                      <option value="x1">X-1 Interceptor (High Altitude Speed)</option>
                      <option value="carrier-7">Carrier-7 (Heavy Cargo Logistics)</option>
                      <option value="scout-v">Scout-V (Stealth Infiltration)</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="font-mono uppercase text-[10px] text-brand-outline tracking-wider font-bold">
                    Tactical Requirements / Notes
                  </label>
                  <textarea 
                    rows={2}
                    placeholder="Details about mission objective, operating altitude parameters or regional constraints..."
                    value={formData.briefNotes}
                    onChange={e => setFormData({ ...formData, briefNotes: e.target.value })}
                    className="w-full bg-brand-surface-container-lowest border border-brand-outline-variant/40 rounded p-2.5 outline-none font-mono text-xs focus:border-brand-cyan transition-colors resize-none"
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-3 justify-end leading-none">
                <button 
                  type="button" 
                  onClick={onClose}
                  className="px-5 py-3 border border-brand-outline-variant rounded font-mono font-bold uppercase hover:bg-brand-surface hover:text-white text-brand-on-surface-variant transition-colors active:scale-95 duration-150"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  disabled={loading}
                  className="px-6 py-3 bg-brand-cyan text-brand-on-primary rounded font-mono font-bold uppercase hover:opacity-90 transition-opacity flex items-center justify-center gap-2 active:scale-95 duration-150 disabled:opacity-55"
                >
                  {loading ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-brand-on-primary border-t-transparent rounded-full animate-spin"></div>
                      Encrypting...
                    </>
                  ) : (
                    'Reserve Slot'
                  )}
                </button>
              </div>
            </form>
          ) : (
            <div className="py-8 text-center space-y-6">
              <div className="flex justify-center">
                <div className="p-4 rounded-full bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan animate-pulse">
                  <CheckCircle2 className="w-12 h-12" />
                </div>
              </div>
              
              <div className="space-y-2">
                <h3 className="font-sans text-xl font-bold uppercase text-brand-primary tracking-wide">
                  Demo Slot Reserved
                </h3>
                <p className="font-mono text-brand-on-surface-variant max-w-sm mx-auto leading-relaxed">
                  Congratulations Capt. <span className="text-white font-bold">{formData.fullName}</span>, your tactical compare array pipeline trial slot has been scheduled successfully.
                </p>
              </div>

              {/* Digital Flight Ticket Display */}
              <div className="bg-brand-surface-container-lowest/80 border border-brand-cyan/20 rounded p-4 max-w-sm mx-auto text-left font-mono space-y-3">
                <div className="flex items-center gap-2 text-brand-cyan border-b border-brand-outline-variant/20 pb-2">
                  <Ticket className="w-4 h-4" />
                  <span className="text-[10px] font-bold uppercase tracking-wider">Flight Token Key</span>
                </div>
                
                <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-[10px] text-brand-on-surface-variant">
                  <div>
                    <span className="text-brand-outline uppercase block">Ticket ID</span>
                    <span className="text-white font-semibold break-all">{ticketNumber}</span>
                  </div>
                  <div>
                    <span className="text-brand-outline uppercase block">Command Agent</span>
                    <span className="text-white font-semibold">{formData.company}</span>
                  </div>
                  <div>
                    <span className="text-brand-outline uppercase block">Platform Node</span>
                    <span className="text-brand-cyan font-bold">{formData.chosenUnit.toUpperCase()} UNIT SPECIAL</span>
                  </div>
                  <div>
                    <span className="text-brand-outline uppercase block">Flight Scale</span>
                    <span className="text-white font-semibold">{formData.fleetSize} UNITS CLUSTER</span>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <button 
                  onClick={onClose}
                  className="px-8 py-3 bg-brand-cyan text-brand-on-primary rounded font-mono font-bold uppercase hover:opacity-90 transition-opacity active:scale-95 duration-150"
                >
                  Return to Dashboard
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
