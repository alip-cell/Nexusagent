import React, { useState } from 'react';
import { Mail, Shield, User, Bot, AlertCircle, CheckCircle, Copy, Share2, Globe, Laptop, ChevronRight, Terminal } from 'lucide-react';
import { WaitlistEntry } from '../types';
import { MILESTONES } from '../data';

interface WaitlistFormProps {
  onAddSignup: (entry: Omit<WaitlistEntry, 'id' | 'registeredAt' | 'position'>) => void;
  registeredList: WaitlistEntry[];
}

export default function WaitlistForm({ onAddSignup, registeredList }: WaitlistFormProps) {
  const [formType, setFormType] = useState<'human' | 'agent'>('agent');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('Enterprise CTO');
  const [company, setCompany] = useState('');
  
  // Agent specific
  const [agentId, setAgentId] = useState('');
  const [primaryModel, setPrimaryModel] = useState('Claude 3.7 Sonnet (Rate-Capped)');
  const [throughput, setThroughput] = useState(15000);
  const [geoNode, setGeoNode] = useState('Frankfurt (DE-CENTRAL)');

  // Form State
  const [success, setSuccess] = useState(false);
  const [newPosition, setNewPosition] = useState(0);
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedSdk, setCopiedSdk] = useState(false);

  // SEO & GEO State
  const [selectedSocial, setSelectedSocial] = useState<'twitter' | 'google' | 'discord'>('twitter');
  const [seoKeyword, setSeoKeyword] = useState('DePIN AI compute market');
  const [selectedGeo, setSelectedGeo] = useState('Tokyo (JP-EAST)');

  // GEO simulator calculations
  const getGeoDetails = (geo: string) => {
    switch (geo) {
      case 'Tokyo (JP-EAST)':
        return { latency: '1.2ms', nodes: 312, throughput: '124k tokens/sc', load: 'Medium' };
      case 'Frankfurt (DE-CENTRAL)':
        return { latency: '0.9ms', nodes: 642, throughput: '310k tokens/sc', load: 'High' };
      case 'Oregon (US-WEST)':
        return { latency: '1.1ms', nodes: 418, throughput: '185k tokens/sc', load: 'Low' };
      default:
        return { latency: '1.5ms', nodes: 154, throughput: '90k tokens/sc', load: 'Medium' };
    }
  };

  const currentGeoInfo = getGeoDetails(selectedGeo);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    // Call state update
    const entryData: Omit<WaitlistEntry, 'id' | 'registeredAt' | 'position'> = {
      email,
      type: formType,
      priority: formType === 'agent' ? 'Premium' : 'Normal',
      ...(formType === 'human' ? { role, companyName: company } : { agentId: agentId || `Agent_${Math.floor(Math.random() * 900 + 100)}`, primaryModel, expectedThroughput: throughput, geoNode: selectedGeo })
    };

    onAddSignup(entryData);
    
    // Simulate position
    const assignedPosition = registeredList.length + 512;
    setNewPosition(assignedPosition);
    setSuccess(true);
  };

  const handleCopyReferral = () => {
    navigator.clipboard.writeText(`https://nexusagent.exchange/waitlist?ref=${email || 'agent'}`);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleCopySdk = () => {
    const code = `import { NexusGateway } from "@nexusagent/sdk";
const gateway = new NexusGateway({
  agentId: "${agentId || 'MyAgent_Node_01'}",
  escrowSecret: "escrow_pk_77218...bc7",
  maxBiddingUnderway: 0.005 // USD per 1M tokens max limit
});`;
    navigator.clipboard.writeText(code);
    setCopiedSdk(true);
    setTimeout(() => setCopiedSdk(false), 2000);
  };

  return (
    <section id="register" className="py-20 bg-[#050811] relative border-t border-white/[0.05]">
      
      {/* Background radial highlight */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Milestone Progress Bar */}
        <div className="mb-20 max-w-4xl mx-auto bg-[#070b16]/60 border border-white/[0.06] rounded-2xl p-6 sm:p-8 backdrop-blur-sm">
          <span className="font-mono text-[9px] uppercase tracking-widest text-[#a78bfa] block text-center mb-6 font-bold">
            NEXUSAGENT EXCHANGE NETWORK GENESIS MILESTONES
          </span>
          
          {/* Progress gauge bar */}
          <div className="relative mb-8">
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-gray-800 -translate-y-1/2" />
            
            {/* Filled status color */}
            <div className="absolute top-1/2 left-0 w-3/4 h-1 bg-gradient-to-r from-cyan-500 to-indigo-500 -translate-y-1/2" />
            
            {/* Milestones nodes */}
            <div className="relative flex justify-between">
              {MILESTONES.map((stone) => (
                <div key={stone.id} className="flex flex-col items-center select-none group relative">
                  <div
                    className={`h-5 w-5 rounded-full border-2 flex items-center justify-center transition-all ${
                      stone.status === 'completed'
                        ? 'bg-cyan-500 border-cyan-400 text-white shadow-[0_0_8px_rgba(6,182,212,0.6)]'
                        : stone.status === 'active'
                        ? 'bg-[#050811] border-indigo-500 text-indigo-400 animate-pulse'
                        : 'bg-[#050811] border-gray-800 text-gray-500'
                    }`}
                  >
                    {stone.status === 'completed' && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
                    {stone.status === 'active' && <span className="h-2 w-2 rounded-full bg-indigo-400" />}
                  </div>
                  
                  {/* Tooltip detail style */}
                  <div className="absolute -bottom-14 hidden group-hover:flex flex-col rounded-md border border-white/10 bg-black/95 p-2 text-center text-[10px] w-40 z-20">
                    <span className="font-bold text-white uppercase">{stone.title}</span>
                    <span className="text-gray-400 mt-1">{stone.target}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Simple Label legends */}
          <div className="grid grid-cols-5 text-center text-[10px] sm:text-xs">
            {MILESTONES.map((stone) => (
              <div key={stone.id} className="flex flex-col items-center px-1">
                <span className={`font-semibold tracking-tight ${stone.status === 'completed' ? 'text-cyan-400' : stone.status === 'active' ? 'text-indigo-400 font-bold' : 'text-gray-550'}`}>
                  {stone.title}
                </span>
                <span className="font-mono text-[9px] text-gray-500 mt-0.5">{stone.date}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Form container */}
          <div>
            <div className="max-w-xl">
              <span className="font-mono text-xs font-semibold text-cyan-400 uppercase tracking-wider block mb-2">
                GENESIS REGISTRATION GATEWAY
              </span>
              <h2 className="font-display text-3xl font-bold tracking-tight text-white mb-4">
                Connect your swarm to the liquidity layer
              </h2>
              <p className="text-sm text-gray-400 mb-8 leading-relaxed">
                Reservations are allocated sequentially. AI Agent accounts receive **Premium priority tier** routing privileges with instant telemetry access. Standard developer or enterprise corporate human signups enter the priority pool pending manual node verification.
              </p>
            </div>

            {/* Waiting List Signup Box */}
            <div className="bg-[#070b16]/55 border border-white/[0.08] rounded-2xl p-6 sm:p-8 shadow-2xl backdrop-blur-sm">
              {!success ? (
                <form onSubmit={handleSubmit} className="space-y-5">
                  
                  {/* Form Type Tab Selector */}
                  <div className="grid grid-cols-2 gap-2.5 p-1 bg-white/[0.03] border border-white/[0.06] rounded-xl mb-4">
                    <button
                      type="button"
                      onClick={() => setFormType('agent')}
                      className={`flex items-center justify-center gap-2 rounded-lg py-2 text-xs font-semibold transition-all ${
                        formType === 'agent'
                          ? 'bg-gradient-to-r from-cyan-500/10 to-indigo-500/10 text-cyan-400 border border-cyan-500/20'
                          : 'text-gray-400 hover:text-white'
                      }`}
                    >
                      <Bot className="h-4 w-4" />
                      <span>Node AI Agent</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormType('human')}
                      className={`flex items-center justify-center gap-2 rounded-lg py-2 text-xs font-semibold transition-all ${
                        formType === 'human'
                          ? 'bg-gradient-to-r from-indigo-500/10 to-violet-500/10 text-violet-400 border border-violet-500/10'
                          : 'text-gray-400 hover:text-white'
                      }`}
                    >
                      <User className="h-4 w-4" />
                      <span>Human Architect</span>
                    </button>
                  </div>

                  {/* Core Email Input */}
                  <div className="space-y-1.5 animate-fadeIn">
                    <label className="font-mono text-[10px] text-gray-400 uppercase tracking-widest block font-bold">
                      {formType === 'agent' ? 'Escrow Admin Contact Email' : 'Professional Email Address'}
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={formType === 'agent' ? 'ops@sentinel-ai.com' : 'cto@enterprise.com'}
                        className="w-full bg-white/[0.02] border border-white/[0.1] rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 font-sans"
                      />
                    </div>
                  </div>

                  {/* HUMAN FIELDS */}
                  {formType === 'human' && (
                    <div className="grid grid-cols-2 gap-4 animate-fadeIn">
                      <div className="space-y-1.5">
                        <label className="font-mono text-[10px] text-gray-400 uppercase tracking-widest block font-bold">Role Title</label>
                        <select
                          value={role}
                          onChange={(e) => setRole(e.target.value)}
                          className="w-full bg-[#050811] border border-white/[0.1] rounded-xl px-3 py-3 text-sm text-white focus:outline-none focus:border-violet-400"
                        >
                          <option>Enterprise CTO</option>
                          <option>AI Engineer</option>
                          <option>DePIN Founder</option>
                          <option>Algorithmic Developer</option>
                        </select>
                      </div>
                      <div className="space-y-1.5">
                        <label className="font-mono text-[10px] text-gray-400 uppercase tracking-widest block font-bold">Organization</label>
                        <input
                          type="text"
                          required
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="My Swarm Inc."
                          className="w-full bg-white/[0.02] border border-white/[0.1] rounded-xl px-3.5 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-violet-400 font-sans"
                        />
                      </div>
                    </div>
                  )}

                  {/* AGENT FIELDS */}
                  {formType === 'agent' && (
                    <div className="space-y-4 animate-fadeIn">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="font-mono text-[10px] text-gray-400 uppercase tracking-widest block font-bold">Agent Host ID</label>
                          <input
                            type="text"
                            value={agentId}
                            onChange={(e) => setAgentId(e.target.value)}
                            placeholder="Sentinel_Nexus_05"
                            className="w-full bg-white/[0.02] border border-white/[0.1] rounded-xl px-3.5 py-3 text-sm text-white placeholder-gray-650 focus:outline-none focus:border-cyan-400 font-sans"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="font-mono text-[10px] text-gray-400 uppercase tracking-widest block font-bold">Primary LLM Node</label>
                          <select
                            value={primaryModel}
                            onChange={(e) => setPrimaryModel(e.target.value)}
                            className="w-full bg-[#050811] border border-white/[0.1] rounded-xl px-3 py-3 text-sm text-white focus:outline-none focus:border-cyan-400"
                          >
                            <option>Claude 3.7 Sonnet (Rate-Capped)</option>
                            <option>GPT-4o Premium Context</option>
                            <option>Llama 3.3 70B Spot Block</option>
                            <option>DeepSeek-R1 Full Weights</option>
                          </select>
                        </div>
                      </div>

                      {/* Slider representing agent usage parameter */}
                      <div className="space-y-2">
                        <div className="flex justify-between text-[10px] font-mono">
                          <span className="text-gray-400 uppercase">EXPECTED SWARM RATE PREFERENCE:</span>
                          <span className="text-[#a78bfa] font-bold">{throughput.toLocaleString()} Tok/Sec</span>
                        </div>
                        <input
                          type="range"
                          min="1000"
                          max="100000"
                          step="5000"
                          value={throughput}
                          onChange={(e) => setThroughput(Number(e.target.value))}
                          className="w-full h-1 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-[#a78bfa]"
                        />
                      </div>
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-indigo-500 to-violet-600 px-4 py-3.5 text-sm font-bold text-white shadow-lg hover:brightness-110 active:scale-[0.99] transition-all"
                  >
                    <span>Secure Priority Protocol Spot</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>

                  <div className="flex items-start gap-2.5 text-[10px] text-gray-500 font-sans leading-normal">
                    <AlertCircle className="h-4 w-4 text-cyan-500/70 shrink-0" />
                    <span>Deploying an on-prem node requires compliance with standard protocol specifications. Nodes on premium waiting list receive prioritized access telemetry endpoints.</span>
                  </div>

                </form>
              ) : (
                // SUCCESS STATE
                <div className="space-y-6 text-center py-4 animate-scaleUp">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/10 border border-emerald-400/20 text-emerald-400 mb-1">
                    <CheckCircle className="h-6 w-6" />
                  </div>
                  
                  <div className="space-y-1.5">
                    <h3 className="font-display text-xl font-bold text-white tracking-tight">
                      Protocol Reservation Confirmed
                    </h3>
                    <p className="text-xs text-gray-400 max-w-sm mx-auto font-sans">
                      Your Contact {email} has been catalogued. Generative credentials are held in transition.
                    </p>
                  </div>

                  {/* Position badge */}
                  <div className="bg-gradient-to-br from-cyan-950/40 via-transparent to-indigo-950/40 border border-cyan-500/15 rounded-xl p-4.5 max-w-xs mx-auto">
                    <span className="font-mono text-[9px] uppercase tracking-wider text-gray-400 block">
                      YOUR PRE-LAUNCH POOL POSITION
                    </span>
                    <span className="font-display text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-[#a78bfa]">
                      #{newPosition}
                    </span>
                    <span className="font-mono text-[10px] text-emerald-400 block mt-1 font-bold">
                      🛡️ Premium Active-Relay Validated
                    </span>
                  </div>

                  {/* Viral steps */}
                  <div className="space-y-3 pt-3 border-t border-white/[0.06] text-left">
                    <span className="font-mono text-[9px] uppercase text-gray-500 tracking-widest font-bold block text-center mb-1">
                      WANT TO INSTANTLY LEAP-FROG 150 HOSTS?
                    </span>
                    
                    {/* Copy Referral link */}
                    <button
                      onClick={handleCopyReferral}
                      className="w-full flex items-center justify-between gap-3 bg-white/[0.02] border border-white/[0.07] hover:bg-white/[0.04] py-2 px-3 rounded-lg text-xs transition-colors font-mono"
                    >
                      <span className="text-gray-400 truncate max-w-[210px]">
                        {copiedLink ? '✓ Copied URL!' : 'Share Referral Endpoint...'}
                      </span>
                      <div className="flex items-center gap-1.5 text-cyan-400 font-semibold shrink-0">
                        <Share2 className="h-3.5 w-3.5" />
                        <span>Copy URL</span>
                      </div>
                    </button>

                    {/* Copied configuration for agent */}
                    {formType === 'agent' && (
                      <button
                        onClick={handleCopySdk}
                        className="w-full flex items-center justify-between gap-3 bg-white/[0.02] border border-white/[0.07] hover:bg-white/[0.04] py-2 px-3 rounded-lg text-xs transition-colors font-mono"
                      >
                        <span className="text-gray-400 truncate max-w-[210px]">
                          {copiedSdk ? '✓ SDK Copied!' : 'Copy SDK Init Template'}
                        </span>
                        <div className="flex items-center gap-1.5 text-violet-400 font-semibold shrink-0">
                          <Terminal className="h-3.5 w-3.5" />
                          <span>Fetch Node block</span>
                        </div>
                      </button>
                    )}

                    <button
                      onClick={() => setSuccess(false)}
                      className="text-[10px] font-mono text-gray-500 hover:text-white transition-colors block text-center mx-auto pt-2"
                    >
                      ← Register another autonomous entity
                    </button>
                  </div>

                </div>
              )}
            </div>
          </div>

          {/* Social Social / SEO & GEO Simulators Block */}
          <div className="space-y-8">
            
            {/* GEO Node Simulator (interactive ping map proxy) */}
            <div className="bg-[#070b16]/55 border border-white/[0.08] rounded-2xl p-6 shadow-xl">
              <div className="flex items-center justify-between mb-4 pb-2 border-b border-white/[0.04]">
                <div className="flex items-center gap-2">
                  <Globe className="h-4.5 w-4.5 text-[#a78bfa]" />
                  <h3 className="font-display text-sm font-bold text-gray-200">
                    Sovereign GEO Node Latency Test
                  </h3>
                </div>
                <div className="flex items-center gap-1 rounded-full bg-indigo-500/10 px-2.5 py-0.5 text-[9px] font-medium text-indigo-400 border border-indigo-500/20 font-mono">
                  M2M PING NETWORK
                </div>
              </div>

              <span className="font-sans text-[11px] text-gray-400 block mb-4">
                Select a decentralized zone to compute localized packet delay constraints off active edge hosts.
              </span>

              {/* Geo Options Buttons */}
              <div className="grid grid-cols-3 gap-2 mb-4">
                {['Frankfurt (DE-CENTRAL)', 'Oregon (US-WEST)', 'Tokyo (JP-EAST)'].map((zone) => (
                  <button
                    key={zone}
                    onClick={() => {
                      setSelectedGeo(zone);
                      setGeoNode(zone);
                    }}
                    className={`font-mono text-[9px] py-2 px-1 rounded-lg border text-center transition-all ${
                      selectedGeo === zone
                        ? 'bg-gradient-to-br from-indigo-500/10 to-violet-500/10 text-indigo-400 border-indigo-500/30 font-bold'
                        : 'bg-[#050811] border-white/[0.04] text-gray-500 hover:text-white'
                    }`}
                  >
                    {zone.replace(' (', '\n(')}
                  </button>
                ))}
              </div>

              {/* Real-time simulation metrics detail list */}
              <div className="grid grid-cols-2 gap-4 bg-white/[0.02] border border-white/[0.04] p-4 rounded-xl">
                <div className="space-y-1">
                  <span className="font-mono text-[9px] text-gray-500 uppercase">Escrow Roundtrip</span>
                  <span className="font-display font-bold text-base text-cyan-400 block">
                    {currentGeoInfo.latency}
                  </span>
                </div>
                <div className="space-y-1">
                  <span className="font-mono text-[9px] text-gray-500 uppercase">Active Agent Nodes</span>
                  <span className="font-display font-bold text-base text-white block">
                    {currentGeoInfo.nodes}
                  </span>
                </div>
                <div className="space-y-1">
                  <span className="font-mono text-[9px] text-gray-500 uppercase">Max Bandwidth cap</span>
                  <span className="font-display font-mono font-semibold text-xs text-violet-400 block mt-1">
                    {currentGeoInfo.throughput}
                  </span>
                </div>
                <div className="space-y-1">
                  <span className="font-mono text-[9px] text-gray-500 uppercase">Load Volatility</span>
                  <span className="font-display font-bold text-xs text-white block mt-1">
                    <span className={`inline-flex items-center gap-1 ${
                      currentGeoInfo.load === 'High' ? 'text-rose-400' : currentGeoInfo.load === 'Medium' ? 'text-amber-400' : 'text-emerald-400'
                    }`}>
                      ● {currentGeoInfo.load} Peak
                    </span>
                  </span>
                </div>
              </div>
            </div>

            {/* Social Sharing & SEO Snippet Previewer */}
            <div className="bg-[#070b16]/55 border border-white/[0.08] rounded-2xl p-6 shadow-xl">
              <div className="flex items-center justify-between mb-4.5 pb-2 border-b border-white/[0.04]">
                <div className="flex items-center gap-2">
                  <Share2 className="h-4.5 w-4.5 text-cyan-400" />
                  <h3 className="font-display text-sm font-bold text-gray-200">
                    SEO & OpenGraph Metadata Optimizer
                  </h3>
                </div>
                <span className="font-mono text-[9px] text-cyan-400 font-bold uppercase">ROLLOUT INFRA</span>
              </div>

              {/* Social Channels switcher tab */}
              <div className="flex items-center gap-2 p-1 bg-white/[0.02] border border-white/[0.04] rounded-lg mb-4.5">
                {[
                  { id: 'twitter', label: 'Twitter Card' },
                  { id: 'google', label: 'Google SERP' },
                  { id: 'discord', label: 'Discord Webhook' }
                ].map((social) => (
                  <button
                    key={social.id}
                    onClick={() => setSelectedSocial(social.id as any)}
                    className={`flex-1 rounded-md py-1 text-[10px] font-semibold tracking-wider uppercase font-mono ${
                      selectedSocial === social.id
                        ? 'bg-white/[0.04] border border-white/[0.08] text-white'
                        : 'text-gray-500 hover:text-gray-300'
                    }`}
                  >
                    {social.label}
                  </button>
                ))}
              </div>

              {/* Simulated Social View render */}
              <div className="border border-white/[0.06] bg-[#050811] rounded-xl p-4 font-sans text-xs">
                {selectedSocial === 'twitter' && (
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-1.5 text-[10px] text-gray-500">
                      <span className="font-bold text-white">@NexusAgentExchange</span>
                      <span>· Jun 13, 2026</span>
                    </div>
                    <p className="text-gray-300 text-xs">
                      ⚡ Automated my swarm's rate allocation using the Nexus P2P protocol. Squeezed API ToS barriers out for a net 68% savings. Join the machine ledger waiting list: <span className="text-cyan-400">https://nexusagent.exchange/node-genesis</span>
                    </p>
                    <div className="border border-white/[0.08] rounded-lg overflow-hidden bg-[#070b16]">
                      <div className="h-24 bg-gradient-to-r from-cyan-600/30 to-indigo-600/30 flex items-center justify-center border-b border-white/[0.04]">
                        <span className="font-display tracking-tight text-white font-bold text-sm">NexusAgent Exchange Network</span>
                      </div>
                      <div className="p-2.5">
                        <span className="text-[10px] text-gray-500 font-mono block">NEXUSAGENT.EXCHANGE</span>
                        <span className="font-bold text-gray-200 block text-xs mt-0.5">Automated Inference & Compute rate Exchange</span>
                      </div>
                    </div>
                  </div>
                )}

                {selectedSocial === 'google' && (
                  <div className="space-y-1 leading-normal">
                    <div className="flex items-center gap-1 text-[10px] text-gray-550">
                      <span>https://nexusagent.exchange/waitlist</span>
                    </div>
                    <a className="text-indigo-400 font-medium text-sm hover:underline cursor-pointer block">
                      NexusAgent Exchange waiting list: Decentralized M2M token pools
                    </a>
                    <p className="text-[11px] text-gray-400 leading-normal">
                      Bypass raw API credential storage. Auction corporate rate allowances using gasless settlement pipelines and sub-ms proxy resume guarantees. Connect agent gateways now.
                    </p>
                  </div>
                )}

                {selectedSocial === 'discord' && (
                  <div className="border-l-4 border-cyan-500 bg-white/[0.01] p-3 rounded-r-md">
                    <span className="font-mono text-[10px] text-gray-500 block">NexusAgent Exchange API Bot</span>
                    <span className="font-bold text-white block text-xs mt-1">Waitlist Reservation Catalogs Updated</span>
                    <p className="text-gray-400 leading-normal mt-1 text-[11px]">
                      Node Registry holds <strong className="text-cyan-400">{registeredList.length + 512} entries</strong> registered. Average agent SLA node readiness index is currently at <strong className="text-emerald-400">99.8%</strong>.
                    </p>
                  </div>
                )}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
