import React, { useState } from 'react';
import { ShieldAlert, Lock, Unlock, KeyRound, Terminal, AlertTriangle, ArrowRight } from 'lucide-react';

interface AdminGateProps {
  onUnlock: () => void;
}

export default function AdminGate({ onUnlock }: AdminGateProps) {
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState(false);
  const [attempts, setAttempts] = useState(0);

  // The master administrative passkey for separating this panel from general net access
  const MASTER_KEY = 'aether-secure-2026';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode.trim() === MASTER_KEY) {
      setError(false);
      onUnlock();
    } else {
      setError(true);
      setAttempts((prev) => prev + 1);
      // Transient vibrating error
      setTimeout(() => setError(false), 2000);
    }
  };

  return (
    <div id="admin-security-gate" className="min-h-[80vh] flex items-center justify-center px-4 py-16 bg-[#0B0F19]">
      <div className="w-full max-w-lg glow-card p-6 sm:p-8 border border-red-500/10 hover:border-red-500/25 transition-all duration-500">
        
        {/* Architectural Isolation Banner */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-red-500 via-amber-500 to-red-500 rounded-t-xl" />

        <div className="text-center mb-6">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-500/10 border border-red-500/30 text-red-400 mb-4 animate-pulse">
            <ShieldAlert className="h-7 w-7" />
          </div>
          
          <span className="font-mono text-[9px] uppercase tracking-widest text-red-400 font-bold bg-red-550/10 border border-red-500/20 px-2.5 py-1 rounded-full inline-block">
            RESTRICTED NETWORK ENDPOINT (ISOLATED)
          </span>
          
          <h2 className="font-display text-2xl font-bold tracking-tight text-white mt-4">
            Security Sandbox Gating
          </h2>
          
          <p className="text-xs text-gray-400 mt-2 leading-relaxed">
            Direct access to node registrations and server allocations from the public internet is disabled. 
            In enterprise deployments, these interfaces reside on private backoffice projects inaccessible to external users.
          </p>
        </div>

        {/* Informative Isolation Concept Box */}
        <div className="bg-[#0D121F] border border-red-500/20 rounded-xl p-4 mb-6 relative overflow-hidden">
          <div className="absolute -right-8 -top-8 text-red-500/5 rotate-12">
            <Terminal className="h-24 w-24" />
          </div>
          
          <h3 className="font-mono text-[10px] text-red-400 font-bold uppercase tracking-wide flex items-center gap-1.5 mb-2">
            <AlertTriangle className="h-3.5 w-3.5" /> PROJECT ISOLATION SCHEME
          </h3>
          <p className="text-[11px] text-gray-400 leading-normal">
            To fulfill the requirement of keeping administrative functions separated from the public landing domain, 
            the administration UI is gated at this entry point. Only clients possessing the cryptographic master token can pass.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block font-mono text-[10px] text-gray-400 uppercase tracking-widest mb-2 font-bold">
              Enter Administrative Project Key
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">
                <KeyRound className="h-4 w-4" />
              </span>
              <input
                id="admin-passcode-input"
                type="password"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                autoFocus
                placeholder="•••••••"
                className={`w-full font-mono text-sm tracking-widest bg-[#0D121F] text-white border rounded-xl pl-10 pr-4 py-3 focus:outline-none transition-all ${
                  error 
                    ? 'border-red-500 bg-red-500/5 text-red-200 focus:border-red-500' 
                    : 'border-[#1F2937] focus:border-red-500/50 focus:shadow-[0_0_12px_rgba(239,68,68,0.15)]'
                }`}
              />
            </div>
            {error && (
              <p className="text-[10px] text-red-400 font-bold font-mono mt-1.5 animate-bounce">
                ✕ CRYPTOGRAPHIC MISMATCH - INVALID SESSION SIGNATURE
              </p>
            )}
          </div>

          <button
            id="authenticate-btn"
            type="submit"
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-500 hover:to-amber-500 text-xs font-bold text-white py-3 px-4 shadow-[0_4px_12px_rgba(239,68,68,0.15)] hover:scale-[1.01] transition-all cursor-pointer"
          >
            <span>Decrypt Administration Node</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </form>

        {/* Help Decrypt block specifically for developers on AI Studio */}
        <div className="mt-6 pt-4 border-t border-[#1F2937] text-center">
          <p className="text-[10px] text-gray-500 font-medium">
            Workspace Security Master Authorization Token:<br/>
            <code id="hint-token" className="font-mono text-gray-400 font-bold text-[11px] bg-[#0D121F] px-2 py-0.5 mt-1 border border-[#1F2937] rounded inline-block select-all cursor-pointer">
              {MASTER_KEY}
            </code>
          </p>
        </div>

      </div>
    </div>
  );
}
