import React, { useState } from 'react';
import { Cpu, Terminal, Menu, X, ShieldAlert, BarChart3, Database } from 'lucide-react';

interface NavbarProps {
  currentView: 'landing' | 'admin';
  setView: (view: 'landing' | 'admin') => void;
  signupCount: number;
}

export default function Navbar({ currentView, setView, signupCount }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/[0.08] bg-[#050811]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Logo */}
        <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => setView('landing')}>
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-indigo-600 shadow-[0_0_15px_rgba(6,182,212,0.3)] shrink-0">
            <Cpu className="h-5.5 w-5.5 text-white" />
            <div className="absolute -top-1 -right-1 h-3 w-3 animate-ping rounded-full bg-cyan-400 opacity-75" />
            <div className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-cyan-400" />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-lg font-bold tracking-tight text-white sm:text-xl">
              Nexus<span className="text-cyan-400">Agent</span>
            </span>
            <div className="flex items-center gap-1.5 leading-none">
              <span className="font-mono text-[9px] tracking-widest text-[#a78bfa] uppercase">M2M Exchange</span>
            </div>
          </div>
        </div>

        {/* Navigation Content & View Selector */}
        <nav className="hidden lg:flex items-center gap-6">
          <a href="#protocols" className="text-xs font-semibold text-cyan-400 transition-colors hover:text-cyan-300 flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
            Agent Protocols (MCP)
          </a>
          <a href="#m2m-trading" className="text-xs font-medium text-gray-300 transition-colors hover:text-white">
            M2M Swap Desk
          </a>
          <a href="#agent-vault" className="text-xs font-medium text-gray-300 transition-colors hover:text-white">
            Agent Vault
          </a>
          <a href="#technology" className="text-xs font-medium text-gray-400 transition-colors hover:text-white">
            Technology
          </a>
          <a href="#arbitrage" className="text-xs font-medium text-gray-400 transition-colors hover:text-white">
            Spot Rates
          </a>
          <a href="#integration" className="text-xs font-medium text-gray-400 transition-colors hover:text-white">
            SDK
          </a>
        </nav>

        {/* Right side status & action */}
        <div className="flex items-center gap-3">
          
          <div className="hidden sm:flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1.5 border border-emerald-500/20 text-emerald-400 font-mono text-[11px]">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>2 Agents Active</span>
          </div>

          <a
            href="#protocols"
            className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-cyan-500 to-indigo-600 px-3.5 py-2 text-xs font-bold text-white transition-all hover:from-cyan-400 hover:to-indigo-500 shadow-md shadow-cyan-950/40"
          >
            <Terminal className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Connect Machine API</span>
            <span className="sm:hidden">API</span>
          </a>

          {/* Mobile menu trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-white/[0.04] border border-white/[0.08] text-gray-300 hover:text-white lg:hidden"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#070b16] border-b border-white/[0.08] px-4 pt-3 pb-6 space-y-3 font-sans text-sm animate-fadeIn">
          <a
            href="#protocols"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 px-3 rounded-lg bg-cyan-950/30 text-cyan-400 font-semibold border border-cyan-500/20"
          >
            ⚡ Agent Protocols (MCP & x402)
          </a>
          <a
            href="#m2m-trading"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 px-3 rounded-lg hover:bg-white/[0.04] text-gray-200"
          >
            📊 M2M Swap Desk & Server Workers
          </a>
          <a
            href="#agent-vault"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 px-3 rounded-lg hover:bg-white/[0.04] text-gray-200"
          >
            🔒 Agent Vault & Session Keys
          </a>
          <a
            href="#technology"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 px-3 rounded-lg hover:bg-white/[0.04] text-gray-200"
          >
            🏛️ Bento Architecture & Thesis
          </a>
          <a
            href="#arbitrage"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 px-3 rounded-lg hover:bg-white/[0.04] text-gray-200"
          >
            📈 Spot Rates & Arbitrage Matrix
          </a>
          <a
            href="#integration"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 px-3 rounded-lg hover:bg-white/[0.04] text-gray-200"
          >
            💻 Machine Gateway SDK
          </a>
          <a
            href="#register"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 px-3 rounded-lg bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-bold text-center mt-2"
          >
            🚀 Connect Agent Swarm
          </a>
        </div>
      )}
    </header>
  );
}
