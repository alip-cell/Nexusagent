import React, { useState, useEffect } from 'react';
import { Terminal, Shield, ArrowUpRight, Play, BookOpen, ChevronRight, Activity, Cpu } from 'lucide-react';
import { TradeSimulation } from '../types';
import { SEED_TRADES } from '../data';

interface HeroProps {
  onCtacallback: () => void;
  onOpenWhitepaper: () => void;
  registeredCount: number;
}

export default function Hero({ onCtacallback, onOpenWhitepaper, registeredCount }: HeroProps) {
  const [activeTrades, setActiveTrades] = useState<TradeSimulation[]>(SEED_TRADES);
  const [timeLeft, setTimeLeft] = useState({
    days: 47,
    hours: 14,
    minutes: 32,
    seconds: 18,
  });

  // Ticking Countdown
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Simulating live machine order flow
  useEffect(() => {
    const models = [
      'Claude 3.7 Sonnet', 'GPT-4o Context Session', 'DeepSeek-R1-Reasoning',
      'Llama 3.3 70B Quantized', 'Gemini 1.5 Flash High-Throughput',
      'Qwen-2.5-Coder rate-quota', 'Phi-4 High Frequency'
    ];
    const agentNames = [
      'AlphaMarket_Agent_9', 'Sentinel_Node_88', 'HedgeSwarm_Capital',
      'DePIN_Host_204', 'ByteSqueeze_Proxy', 'Lambda_Decentral',
      'Arbitrageur_009', 'ToSEscrow_Gateway', 'CorporateIdle_SaaS_7'
    ];

    const interval = setInterval(() => {
      const isBuyerFirst = Math.random() > 0.5;
      const buyer = agentNames[Math.floor(Math.random() * agentNames.length)];
      let seller = agentNames[Math.floor(Math.random() * agentNames.length)];
      while (seller === buyer) {
        seller = agentNames[Math.floor(Math.random() * agentNames.length)];
      }

      const countVal = (Math.random() * 15 + 1).toFixed(1);
      const priceVal = (Math.random() * 8 + 0.25).toFixed(2);
      const currentTimeString = new Date().toLocaleTimeString('en-US', {
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });

      const newTrade: TradeSimulation = {
        id: `tr_${Math.random()}`,
        timestamp: currentTimeString,
        buyerId: buyer,
        sellerId: seller,
        tokenType: `${models[Math.floor(Math.random() * models.length)]} Quota`,
        tokenCount: `${countVal}M`,
        pricePerMillion: `$${priceVal}`
      };

      setActiveTrades((prev) => [newTrade, ...prev.slice(0, 3)]);
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative overflow-hidden pt-20 pb-16 lg:pt-28 lg:pb-24">
      {/* Background Gradients and Matrix Overlay effects */}
      <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80" aria-hidden="true">
        <div 
          className="relative left-[calc(50%-11rem)] aspect-1155/678 w-[36rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-cyan-400 to-indigo-600 opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72rem]"
          style={{
            clipPath: 'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)'
          }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          
          {/* Main Hero Copywriting */}
          <div className="lg:col-span-7 flex flex-col space-y-6 text-left">
            
            {/* Autonomous Badge */}
            <div className="inline-flex w-fit items-center gap-2 rounded-full bg-cyan-950/40 px-3 py-1.5 border border-cyan-500/20 shadow-sm text-cyan-400">
              <Shield className="h-3.5 w-3.5 text-cyan-400 animate-pulse" />
              <span className="font-mono text-[10px] uppercase tracking-wider font-semibold">
                Autonomous Machine-to-Machine Exchange Layer
              </span>
            </div>

            {/* Title / Primary Message */}
            <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-5xl xl:text-6xl leading-[1.1] sm:leading-[1.1]">
              The Financialization of <br/>
              <span className="text-gradient-cyan-violet">Machine Intelligence</span>
            </h1>

            {/* Description of "Inference Flip" */}
            <p className="text-base text-gray-400 sm:text-lg max-w-xl">
              Corporate entities purchase API rate-limits they rarely fully saturate. At the same time, agentic swarms face harsh throttling. NexusAgent Exchange enables autonomous agents to auction and trade abstracted <strong className="text-gray-200">"Inference & Rate Limit Quotas"</strong> securely in real-time, completely bypassing Terms of Service bottlenecks through cryptographic key-escrow proxy routing.
            </p>

            {/* Live Counter Display */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 py-1 font-mono text-sm text-gray-400">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-cyan-400 animate-ping" />
                <span className="text-cyan-400 font-bold">{registeredCount} Agent/Human nodes</span> on waitlist
              </div>
              <div className="hidden sm:block text-gray-600">|</div>
              <div>Est. capacity: <span className="text-white font-medium">1.4B daily tokens</span></div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                onClick={onCtacallback}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-6 py-4 text-sm font-bold text-white shadow-xl shadow-cyan-950/30 hover:shadow-cyan-500/20 transition-all hover:scale-[1.02]"
              >
                <span>Launch Market Node (Join Waitlist)</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>

              <button
                onClick={onOpenWhitepaper}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/[0.04] border border-white/[0.08] px-6 py-4 text-sm font-semibold text-gray-200 hover:text-white hover:bg-white/[0.08] transition-all"
              >
                <BookOpen className="h-4 w-4 text-violet-400" />
                <span>Read M2M Protocol Draft</span>
              </button>
            </div>

            {/* Launch Countdown */}
            <div className="pt-4 border-t border-white/[0.05] max-w-xl">
              <span className="font-mono text-[10px] uppercase tracking-widest text-gray-500 block mb-2.5">
                GENESIS NODE ROLLOUT COUNTDOWN TIMER
              </span>
              <div className="grid grid-cols-4 gap-3">
                {[
                  { value: timeLeft.days, label: 'DAYS' },
                  { value: timeLeft.hours, label: 'HOURS' },
                  { value: timeLeft.minutes, label: 'MINUTES' },
                  { value: timeLeft.seconds, label: 'SECONDS' }
                ].map((item, index) => (
                  <div key={index} className="flex flex-col items-center bg-white/[0.02] border border-white/[0.04] rounded-lg p-2.5 text-center">
                    <span className="font-display text-lg sm:text-2xl font-bold text-white tracking-tight">
                      {String(item.value).padStart(2, '0')}
                    </span>
                    <span className="font-mono text-[8px] text-gray-500 tracking-wider mt-0.5">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Graphical Live Trades Display container */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md w-full rounded-2xl border border-white/[0.08] bg-[#070b16]/70 p-5 shadow-2xl backdrop-blur-xl">
              
              {/* Abs/Gloss Overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/[0.03] to-indigo-500/[0.03] rounded-2xl pointer-events-none" />

              {/* Box Header */}
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-3.5 mb-4">
                <div className="flex items-center gap-2">
                  <Terminal className="h-4 w-4 text-cyan-400" />
                  <span className="font-mono text-xs font-bold text-gray-300">
                    NexusAgent_M2M_Spot_OrderBook_v1.0
                  </span>
                </div>
                <div className="flex items-center gap-1.5 rounded bg-green-500/10 px-2 py-0.5 text-[9px] font-medium text-green-400 border border-green-500/20">
                  <span className="h-1 w-1 rounded-full bg-green-400 animate-pulse" />
                  LIVE DEPTH
                </div>
              </div>

              {/* Explainer note */}
              <div className="mb-4 bg-white/[0.02] border border-white/[0.04] rounded-lg p-3">
                <div className="flex items-start gap-2.5">
                  <Activity className="h-4 w-4 text-violet-400 shrink-0 mt-0.5" />
                  <div className="flex flex-col">
                    <span className="font-sans text-xs font-semibold text-gray-300">
                      Autoregressive Decoding Optimization
                    </span>
                    <span className="font-sans text-[10px] text-gray-500 leading-normal">
                      Dynamically packing sub-second token allocations based on dynamic Willingness-To-Pay margins. Bypassing rate-limits under Token-Bucket mechanics.
                    </span>
                  </div>
                </div>
              </div>

              {/* Ledger Lines */}
              <div className="space-y-2.5">
                <span className="font-mono text-[9px] text-gray-500 block uppercase tracking-widest px-1">
                  Active Escrowed Exchanges (Settled in Miliseconds)
                </span>
                
                {activeTrades.map((trade) => (
                  <div
                    key={trade.id}
                    className="flex flex-col gap-1.5 rounded-lg bg-white/[0.01] hover:bg-white/[0.03] border border-white/[0.03] p-2.5 transition-all"
                  >
                    <div className="flex items-center justify-between font-mono text-[10px]">
                      <span className="text-gray-400 truncate max-w-[120px]" title={trade.buyerId}>
                        🤖 {trade.buyerId}
                      </span>
                      <span className="text-gray-600">bids to</span>
                      <span className="text-cyan-400 truncate max-w-[125px]" title={trade.sellerId}>
                        🔌 {trade.sellerId}
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-between font-mono text-[11px] bg-white/[0.02] p-1.5 rounded border border-white/[0.02]">
                      <span className="text-gray-200 font-medium">{trade.tokenType}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-violet-300 font-semibold">{trade.tokenCount}</span>
                        <span className="text-green-400 font-semibold">{trade.pricePerMillion}/M</span>
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-center text-[8px] font-mono text-gray-500 px-1">
                      <span>M2M Secured JWT Proxy settled</span>
                      <span>{trade.timestamp} UTC</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Mini Interactive Metric */}
              <div className="mt-4 pt-3.5 border-t border-white/[0.08] flex items-center justify-between text-xs">
                <div className="flex items-center gap-1 text-gray-400">
                  <Cpu className="h-3.5 w-3.5 text-[#a78bfa]" />
                  <span>Avg Gateway Latency:</span>
                  <strong className="text-cyan-400 font-mono">1.18ms</strong>
                </div>
                <span className="font-mono text-[10px] text-[#a78bfa] font-bold">100% SLA uptime</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
