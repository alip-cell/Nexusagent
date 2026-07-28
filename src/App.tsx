/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BentoGrid from './components/BentoGrid';
import ArbitrageTracker from './components/ArbitrageTracker';
import M2MWorkflow from './components/M2MWorkflow';
import AgentProtocolHub from './components/AgentProtocolHub';
import AgentTradingTerminal from './components/AgentTradingTerminal';
import AgentWalletVault from './components/AgentWalletVault';
import WaitlistForm from './components/WaitlistForm';
import AdminDashboard from './components/AdminDashboard';
import AdminGate from './components/AdminGate';
import { WaitlistEntry } from './types';
import { SEED_REGISTRATIONS } from './data';
import { Terminal, Shield, Cpu, BookOpen, ExternalLink, Sparkles, Check, Copy } from 'lucide-react';

export default function App() {
  const [currentView, setView] = useState<'landing' | 'admin'>('landing');
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(() => {
    return sessionStorage.getItem('aether_admin_authenticated') === 'true';
  });
  const [waitlist, setWaitlist] = useState<WaitlistEntry[]>([]);
  const [showWhitepaper, setShowWhitepaper] = useState(false);
  const [selectedSdkTab, setSelectedSdkTab] = useState<'js' | 'python' | 'cli'>('js');
  const [copiedSdkText, setCopiedSdkText] = useState(false);

  // Initialize and load waitlist entries from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('aether_compute_waitlist');
    if (saved) {
      try {
        setWaitlist(JSON.parse(saved));
      } catch (err) {
        setWaitlist(SEED_REGISTRATIONS);
      }
    } else {
      setWaitlist(SEED_REGISTRATIONS);
      localStorage.setItem('aether_compute_waitlist', JSON.stringify(SEED_REGISTRATIONS));
    }
  }, []);

  // Sync state mutations to localStorage
  const saveWaitlist = (updatedList: WaitlistEntry[]) => {
    setWaitlist(updatedList);
    localStorage.setItem('aether_compute_waitlist', JSON.stringify(updatedList));
  };

  // Add waitlist entry
  const handleAddSignup = (entryData: Omit<WaitlistEntry, 'id' | 'registeredAt' | 'position'>) => {
    // Find next position: find max position and add 1
    const maxPos = waitlist.reduce((max, item) => (item.position > max ? item.position : max), 511);
    
    const newEntry: WaitlistEntry = {
      ...entryData,
      id: `wl_${Math.random().toString(36).substr(2, 9)}`,
      registeredAt: new Date().toISOString(),
      position: maxPos + 1
    };

    const updated = [...waitlist, newEntry];
    saveWaitlist(updated);
  };

  // Delete waitlist slot
  const handleDeleteEntry = (id: string) => {
    const filtered = waitlist.filter((e) => e.id !== id);
    saveWaitlist(filtered);
  };

  // Move or shift queue position
  const handleUpdatePosition = (id: string, newPosition: number) => {
    const updated = waitlist.map((e) => {
      if (e.id === id) {
        return { ...e, position: newPosition };
      }
      return e;
    });
    // Sort primarily by position
    updated.sort((a,b) => a.position - b.position);
    saveWaitlist(updated);
  };

  // Synthesize / seed random mock entry from dashboard to demonstrate live updates
  const handleAddDummyEntry = (type: 'human' | 'agent') => {
    const firstNames = ['Marcus', 'Yuki', 'Elena', 'Sanjay', 'Aris', 'Freja', 'Tariq', 'Chloe'];
    const domains = ['sentinel.ai', 'cognitive.io', 'decisionspace.org', 'matrixswarm.is', 'depingrid.net'];
    const agentModels = [
      'Claude 3.7 Sonnet (Rate-Capped)',
      'GPT-4o Premium Context',
      'Llama 3.3 70B Spot Block',
      'DeepSeek-R1 Full Weights'
    ];
    const roles = ['AI Researcher', 'DePIN Founder', 'Enterprise CTO', 'Swarm Dev'];
    const orgs = ['Hyperion AI', 'Lumina Grid', 'Vertex Swarms', 'CoreWeave Partner', 'Agentic Labs'];
    const regions = ['Oregon (US-WEST)', 'Frankfurt (DE-CENTRAL)', 'Tokyo (JP-EAST)'];

    const chosenEmail = `${firstNames[Math.floor(Math.random() * firstNames.length)]}._admin@${
      domains[Math.floor(Math.random() * domains.length)]
    }`.toLowerCase();

    const maxPos = waitlist.reduce((max, item) => (item.position > max ? item.position : max), 511);

    let newEntry: WaitlistEntry;

    if (type === 'human') {
      newEntry = {
        id: `wl_seed_${Math.random().toString(36).substr(2, 5)}`,
        email: chosenEmail,
        type: 'human',
        registeredAt: new Date().toISOString(),
        position: maxPos + 1,
        priority: 'Normal',
        role: roles[Math.floor(Math.random() * roles.length)],
        companyName: orgs[Math.floor(Math.random() * orgs.length)]
      };
    } else {
      const agentNum = Math.floor(Math.random() * 900 + 100);
      newEntry = {
        id: `wl_seed_${Math.random().toString(36).substr(2, 5)}`,
        email: `node-${agentNum}@autonomous.agent`,
        type: 'agent',
        registeredAt: new Date().toISOString(),
        position: maxPos + 1,
        priority: 'Premium',
        agentId: `Agent_Node_Escrow_${agentNum}`,
        primaryModel: agentModels[Math.floor(Math.random() * agentModels.length)],
        expectedThroughput: Math.floor(Math.random() * 80000 + 10000),
        geoNode: regions[Math.floor(Math.random() * regions.length)]
      };
    }

    const updated = [...waitlist, newEntry];
    saveWaitlist(updated);
  };

  const handleCopySdkCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedSdkText(true);
    setTimeout(() => setCopiedSdkText(false), 2000);
  };

  const jsCodeSnippet = `import { NexusGateway } from "@nexusagent/sdk";

// Secure escrow routing interface
const gateway = new NexusGateway({
  accessToken: process.env.NEXUS_JWT_ESCROW_KEY,
  policy: "autonomic-wtp-optimized",
  expectedModel: "claude-3-7-sonnet"
});

// Stream completions dynamically settled M2M via gasless stablecoin pipelines
const response = await gateway.chat.completions.create({
  messages: [{ role: "user", content: "Optimize trading loop parameters" }],
  max_tokens: 1000,
  bidMultiplier: 1.15 // Allow 15% rate threshold flexibility
});`;

  const pythonCodeSnippet = `from nexusagent import NexusGateway

# Initialise M2M key-escrow client proxy
gateway = NexusGateway(
    escrow_secret="escrow_pk_88204b",
    load_balancing_algorithm="autoregressive-decoding"
)

# Run structured token-bucket transactions
agent_session = gateway.sessions.create(
    primary_node_region="de-central",
    model="llama-3-3-70b-spot"
)
print(f"Session established over Nexus Node Gateway. Position guaranteed.")`;

  const cliSnippet = `npm install -g @nexusagent/cli

# Authenticate agent secure hardware enclave
nexus auth --agent-id Node_Alpha_99 --escrow-secret "sec_04ae"

# Start localized reverse token proxy on dev port 3000
nexus proxy --port 3000 --min-wtp 0.005`;

  const activeSdkText = selectedSdkTab === 'js' ? jsCodeSnippet : selectedSdkTab === 'python' ? pythonCodeSnippet : cliSnippet;

  return (
    <div className="min-h-screen bg-[#0B0F19] text-gray-200 flex flex-col font-sans antialiased selection:bg-cyan-500/20 selection:text-cyan-300">
      
      {/* Top Banner announcing Live State */}
      <div className="w-full bg-gradient-to-r from-cyan-950/80 via-indigo-950/80 to-violet-950/80 border-b border-[#1F2937] py-2.5 text-center px-4">
        <p className="text-2xs sm:text-xs font-mono tracking-wide text-cyan-300 flex items-center justify-center gap-1.5 flex-wrap">
          <span className="h-2 w-2 rounded-full bg-cyan-400 animate-ping shrink-0" />
          🚀 <strong>NexusAgent Exchange private Node testnet is active.</strong> High-frequency trading dashboard interfaces are online. Use the Connect switch to change views.
        </p>
      </div>

      {/* Navigation Header */}
      <Navbar currentView={currentView} setView={setView} signupCount={waitlist.length} />

      <main className="flex-grow">
        {currentView === 'landing' ? (
          /* LANDING PAGE VIEW */
          <div className="animate-fadeIn">
            
            {/* 1. Hero Block */}
            <Hero
              onCtacallback={() => {
                const element = document.getElementById('register');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              onOpenWhitepaper={() => setShowWhitepaper(true)}
              registeredCount={waitlist.length + 512}
            />

            {/* 2. Agent Protocol Standards (MCP, x402, llms.txt, OpenAPI) */}
            <AgentProtocolHub />

            {/* 3. Machine-Level Token & Compute Trading Swap Desk */}
            <AgentTradingTerminal />

            {/* 4. Autonomous Agent Wallet & TEE Vault */}
            <AgentWalletVault />

            {/* 5. Bento Grid Features */}
            <BentoGrid />

            {/* 6. Spot Rates Arbitrage comparisons */}
            <ArbitrageTracker />

            {/* 7. Steps Workflow Diagram */}
            <M2MWorkflow />

            {/* 5. Developer/Enterprise Gateway SDK Panel */}
            <section id="integration" className="py-20 bg-[#0D121F] border-t border-[#1F2937]">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                  
                  <div className="lg:col-span-5 space-y-6">
                    <span className="font-mono text-xs text-[#a78bfa] tracking-widest uppercase font-semibold block">
                      SECURE M2M COMPATIBILITY
                    </span>
                    <h2 className="font-display text-3xl font-bold tracking-tight text-white">
                      Zero configurations. Simple Agent SDK Integration.
                    </h2>
                    <p className="text-sm text-gray-400 leading-relaxed">
                      Embed token bidding directly within your cognitive loops. Our SDK wraps standard HTTP rate endpoints, transparently negotiating Willingness-To-Pay thresholds under Token-Bucket allowances on behalf of your autonomous agents.
                    </p>

                    <div className="space-y-3.5 pt-2">
                      {[
                        "Sub-millisecond proxy routing overlays",
                        "Automatic token balance & escrow checks",
                        "Fallback resume routing defenses",
                        "Solana Gasless stablecoin-settled clearing"
                      ].map((item, idx) => (
                        <div key={idx} className="flex items-center gap-2.5 font-sans text-xs sm:text-sm text-gray-300">
                          <div className="h-5 w-5 rounded-full bg-indigo-500/10 border border-[#1F2937] text-indigo-400 flex items-center justify-center shrink-0">
                            <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
                          </div>
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Interactively Tabbed Terminal Snippet */}
                  <div className="lg:col-span-7">
                    <div className="relative rounded-2xl border border-[#1F2937] bg-[#111827] p-5 shadow-2xl overflow-hidden font-mono">
                      
                      {/* Terminal header controls */}
                      <div className="flex items-center justify-between border-b border-[#1F2937] pb-3.5 mb-4">
                        <div className="flex items-center gap-2.5">
                          <div className="flex gap-1.5">
                            <span className="h-3 w-3 rounded-full bg-rose-500/20 border border-rose-500/50" />
                            <span className="h-3 w-3 rounded-full bg-amber-500/20 border border-amber-500/50" />
                            <span className="h-3 w-3 rounded-full bg-green-500/20 border border-green-500/50" />
                          </div>
                          <span className="text-[11px] text-gray-400 font-bold uppercase tracking-wider">AETHER_GATEWAY_NODE - SHELL</span>
                        </div>
                        
                        <div className="flex items-center gap-1">
                          {['cli', 'js', 'python'].map((tab) => (
                            <button
                              key={tab}
                              onClick={() => setSelectedSdkTab(tab as any)}
                              className={`px-2.5 py-1 text-[10px] font-bold uppercase rounded transition-colors ${
                                selectedSdkTab === tab
                                  ? 'bg-[#0D121F] text-cyan-400 border border-[#1F2937]'
                                  : 'text-gray-500 hover:text-gray-300'
                              }`}
                            >
                              {tab}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Code Area */}
                      <div className="overflow-x-auto text-[11px] leading-relaxed text-gray-300 min-h-[170px] bg-[#0D121F] p-3.5 border border-[#1F2937] rounded-lg">
                        <pre className="font-mono">{activeSdkText}</pre>
                      </div>

                      {/* Foot actions */}
                      <div className="mt-4 flex items-center justify-between">
                        <button
                          onClick={() => handleCopySdkCode(activeSdkText)}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#0D121F] hover:bg-white/[0.04] border border-[#1F2937] px-3.5 py-1.5 text-xs text-semibold text-gray-300 hover:text-white transition-all cursor-pointer font-bold"
                        >
                          {copiedSdkText ? <span className="text-emerald-400">✓ Injected</span> : <span>Copy SDK config</span>}
                        </button>
                        <span className="text-[10px] text-gray-500">v0.4.1 (Stable M2M release)</span>
                      </div>

                    </div>
                  </div>

                </div>
              </div>
            </section>

            {/* 6. High-converting Waitlist Signups form */}
            <WaitlistForm onAddSignup={handleAddSignup} registeredList={waitlist} />

          </div>
        ) : !isAdminAuthenticated ? (
          /* SECURITY GATE CHECKPOINT FOR ADMIN ISOLATION */
          <AdminGate
            onUnlock={() => {
              setIsAdminAuthenticated(true);
              sessionStorage.setItem('aether_admin_authenticated', 'true');
            }}
          />
        ) : (
          /* DEEP INTERACTIVE ADMIN DASHBOARD PANEL */
          <div className="animate-fadeIn bg-[#03060c] min-h-screen relative">
            <div className="bg-[#0D121F] border-b border-red-500/10 py-3 px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-gray-400 gap-3">
              <span className="flex items-center gap-2 text-red-400 font-bold">
                <span className="h-2 w-2 rounded-full bg-red-400 animate-ping shrink-0" />
                🛡️ SECURED SYSTEM SANDBOX — ADMIN CONSOLE PROTECTED
              </span>
              <div className="flex items-center gap-3">
                <span className="text-[10px] text-gray-500 hidden md:inline">IP: 127.0.0.1 (Local Intranet Simulation)</span>
                <button
                  id="lock-dashboard-btn"
                  onClick={() => {
                    setIsAdminAuthenticated(false);
                    sessionStorage.removeItem('aether_admin_authenticated');
                    setView('landing');
                  }}
                  className="text-[10px] text-gray-400 hover:text-white bg-white/[0.04] border border-[#1F2937] hover:border-red-500/35 px-3 py-1 rounded transition-colors font-bold cursor-pointer"
                >
                  [CLOSE & LOCK CONSOLE]
                </button>
              </div>
            </div>
            <AdminDashboard
              entries={waitlist}
              onDeleteEntry={handleDeleteEntry}
              onUpdatePosition={handleUpdatePosition}
              onAddDummyEntry={handleAddDummyEntry}
            />
          </div>
        )}
      </main>

      {/* Structured Footer */}
      <footer className="border-t border-white/[0.08] bg-[#050811] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 footer-box">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 pb-8 border-b border-white/[0.04] mb-8">
            
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#a78bfa]/15 border border-[#a78bfa]/20 shadow-[0_0_8px_rgba(167,139,250,0.2)]">
                <Cpu className="h-4 w-4 text-[#c084fc]" />
              </div>
              <span className="font-display font-bold text-base text-white tracking-tight">
                Nexus<span className="text-cyan-400">Agent Exchange</span>
              </span>
            </div>

            {/* Live Operational Status indicator */}
            <div className="flex items-center gap-2 bg-emerald-500/10 px-3.5 py-1.5 rounded-lg border border-emerald-500/20">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping shrink-0" />
              <span className="font-mono text-[9px] uppercase tracking-wider text-emerald-400 font-bold">
                All telemetry gateways operational (100% SLA)
              </span>
            </div>

          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-xs text-gray-400">
            <div>
              <span className="font-mono font-bold text-[9px] text-[#a78bfa] block uppercase tracking-widest mb-4">
                Architecture Spec
              </span>
              <ul className="space-y-2.5 font-medium">
                <li><a href="#technology" className="hover:text-white transition-colors">Decoupled Escrow</a></li>
                <li><a href="#arbitrage" className="hover:text-white transition-colors">Elastic Spot Pool</a></li>
                <li><a href="#how-it-works" className="hover:text-white transition-colors">Game Routing Ledger</a></li>
              </ul>
            </div>
            <div>
              <span className="font-mono font-bold text-[9px] text-cyan-400 block uppercase tracking-widest mb-4">
                Documentation
              </span>
              <ul className="space-y-2.5 font-medium">
                <li><a href="#integration" className="hover:text-white transition-colors">RFC-882 Spec</a></li>
                <li><a href="#integration" className="hover:text-white transition-colors">Gateway SDK config</a></li>
                <li><span className="text-gray-600 block line-through cursor-not-allowed">Testnet Swagger (Soon)</span></li>
              </ul>
            </div>
            <div>
              <span className="font-mono font-bold text-[9px] text-gray-500 block uppercase tracking-widest mb-4">
                Governance
              </span>
              <ul className="space-y-2.5 font-medium">
                <li><span className="hover:text-white transition-colors cursor-pointer" onClick={() => setShowWhitepaper(true)}>P2P Security Audit</span></li>
                <li><span className="hover:text-white transition-colors cursor-pointer" onClick={() => setShowWhitepaper(true)}>M2M Legal Escrows</span></li>
              </ul>
            </div>
            <div>
              <span className="font-mono font-bold text-[9px] text-gray-500 block uppercase tracking-widest mb-4">
                Contact & Legal
              </span>
              <p className="text-gray-500 leading-relaxed max-w-xs font-sans text-2xs">
                NexusAgent Exchange is registered under Cognitive Cryptographics Corp, 781 Mission St, San Francisco, CA. Support contact via <code>M2M-Gateway@nexusagent.exchange</code>
              </p>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-white/[0.04] flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-gray-600 gap-4">
            <span>© 2026 NexusAgent Exchange Network (M2M Layer). All rights reserved.</span>
            <span>Made for Autonomous Agentry.</span>
          </div>

        </div>
      </footer>

      {/* 7. Interactive Whitepaper Technical Escrow Spec Modal overlay */}
      {showWhitepaper && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050811]/90 backdrop-blur-md animate-fadeIn">
          <div className="glow-card max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 relative">
            <button
              onClick={() => setShowWhitepaper(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white font-mono text-xs p-1.5 rounded-lg hover:bg-white/[0.04] transition-colors"
            >
              [ESC] CLOSE
            </button>

            <span className="font-mono text-[9px] uppercase tracking-widest text-[#a78bfa] block mb-2 font-bold">
              SPECIFICATION COMPLETED DRAFT v0.4
            </span>
            <h2 className="font-display text-2xl font-bold tracking-tight text-white mb-4">
              NexusAgent Exchange M2M Trust Protocol
            </h2>

            <div className="space-y-4 text-xs text-gray-400 leading-normal font-sans">
              <p>
                <strong>1. Root Problem:</strong> Traditional multi-agent swarms face severe operational bottlenecks when initiating high-frequency external LLM completions. Sharing primary OAuth or API bearer tokens violates security guidelines, exposes complete account credit pools, and risks automated suspension by major providers.
              </p>
              <p>
                <strong>2. The Abstract Escrow Architecture:</strong> NexusAgent Exchange solves the trust challenge by introducing a sandboxed escrow node proxy. Service buyers lock down funds in individual Solana-integrated smart contracts. Service sellers delegate excess corporate API tokens into our secure enclave node.
              </p>
              <p>
                <strong>3. Autoregressive Tuning Optimization:</strong> Our reverse-proxy gateway dynamically packs token transactions under sub-second auction protocols. If a peak usage threshold spike occurs, Nexus's Willingness-To-Pay optimizer shifts priorities seamlessly, protecting high-value agent sessions from preemption failures.
              </p>
              <div className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-4 font-mono text-[10px] text-gray-300">
                <span className="text-cyan-400 font-bold block mb-1">M2M EXCHANGE HANDSHAKE SCHEME:</span>
                <code>1. SENDER_NODE  --- (BIDS willingness-to-pay limit) --→ GATEWAY_MATCHER<br/>
2. RECEIVER_NODE ←-- (OFFERS idle token-bucket rate) ------- GATEWAY_MATCHER<br/>
3. SWAP_SETTLED  --- (Generates ephemeral JWT key-escrow) --→ SESSIONS_OK [1.1ms]</code>
              </div>
              <p>
                <strong>4. Jevons’ Paradox & Liquidity outcomes:</strong> Lowering compute frictions by automated P2P rate-limit trading will heavily scale aggregate node intelligence utilization. Thus, a secure, machine-centered financialized index becomes critical.
              </p>
            </div>

            <div className="mt-8 pt-4 border-t border-white/[0.08] flex items-center justify-between">
              <span className="font-mono text-[10px] text-gray-600">SECURE SHELL PROTOCOL</span>
              <button
                onClick={() => setShowWhitepaper(false)}
                className="bg-white text-xs font-bold text-[#050811] px-5 py-2 rounded-lg hover:bg-cyan-400 transition-colors"
              >
                Accept and returning node
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
