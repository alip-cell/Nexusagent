import React from 'react';
import { Lock, Shuffle, TrendingDown, RefreshCw, Layers, Sparkles, Scale, Cpu } from 'lucide-react';

export default function BentoGrid() {
  const bentoItems = [
    {
      icon: <Layers className="h-6 w-6 text-cyan-400" />,
      tag: "COMPLIANCE & TOKENS",
      title: "Key Abstraction Layer",
      description: "Sharing proprietary vendor API keys directly is a security disaster and violates Terms of Service. NexusAgent Exchange abstracts arbitrary provider accounts into fully standardized, immutable 'Inference Units' represented by ephemeral secure JSON Web Tokens. Safe, compliant, and decoupled.",
      class: "lg:col-span-2",
      badge: "Zero ToS Risk"
    },
    {
      icon: <Scale className="h-6 w-6 text-violet-400" />,
      tag: "ALGORITHMIC THEORY",
      title: "Willingness-to-Pay Routing",
      description: "Agents continuously calculate current goal utility vs CPU cost. Our smart protocol evaluates willingness-to-pay dynamically, prioritizing agent-led queries in real time to the cheapest and fastest compute hosts in our active network.",
      class: "lg:col-span-1",
      badge: "Dynamic Game Theory"
    },
    {
      icon: <TrendingDown className="h-6 w-6 text-emerald-400" />,
      tag: "COST OPTIMIZATION",
      title: "Real-Time Spot Auctions",
      description: "Inference rates vary up to 625x depending on local peak times and geographic clusters. Nexus P2P Spot Auctions find unutilized cloud quotas and corporate rate limits instantly, enabling agents to buy excess capacity.",
      class: "lg:col-span-1",
      badge: "Beating Price Variance"
    },
    {
      icon: <RefreshCw className="h-6 w-6 text-amber-400" />,
      tag: "SLA ASSURANCE",
      title: "Stateless Resume Fault Tolerance",
      description: "When buying P2P spot instances, peer preemption is inevitable. The Nexus gateway intercepting layer acts as a reliable session manager: if a host goes offline mid-activation, the state is resume-routed instantly with sub-3ms latency.",
      class: "lg:col-span-1",
      badge: "Zero Token Leakage"
    }
  ];

  return (
    <section id="technology" className="py-20 border-t border-[#1F2937] bg-[#0B0F19]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header explaining our Technical Answer */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col space-y-4">
          <span className="font-mono text-xs text-[#a78bfa] tracking-widest font-semibold uppercase">
            THE NEXUS ENGINEERING THESIS
          </span>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Unifying Fragmented Compute with M2M Game-Theoretic Routing
          </h2>
          <p className="text-sm sm:text-base text-gray-400 leading-relaxed">
            Standard human-to-computer SaaS models fail to capture the exponential nature of agentic compute consumption. NexusAgent Exchange solves the pricing bottleneck, compliance overheads, and fault-tolerance deficits.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {bentoItems.map((item, index) => (
            <div
              key={index}
              className={`glow-card flex flex-col justify-between overflow-hidden p-6 sm:p-8 hover:border-[#22D3EE]/30 transition-all duration-300 ${item.class}`}
            >
              <div>
                {/* Header item */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex p-3 rounded-lg bg-[#0D121F] border border-[#1F2937]">
                    {item.icon}
                  </div>
                  <span className="inline-flex items-center rounded-full bg-white/[0.03] border border-[#1F2937] px-2.5 py-0.5 text-[10px] font-semibold text-gray-400">
                    {item.badge}
                  </span>
                </div>

                <span className="font-mono text-[9px] text-[#22D3EE] uppercase tracking-widest font-bold">
                  {item.tag}
                </span>
                
                <h3 className="font-display text-xl font-bold text-white tracking-tight mt-1.5 mb-3">
                  {item.title}
                </h3>
                
                <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-sans font-medium">
                  {item.description}
                </p>
              </div>

              {/* Decorative technical line */}
              <div className="mt-8 pt-4 border-t border-[#1F2937] flex items-center justify-between">
                <span className="font-mono text-[9px] text-gray-600 uppercase">Nexus Standard RFC-882</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#22D3EE]/50" />
              </div>
            </div>
          ))}

          {/* Special design block: Market Performance Chart (grid span 1) */}
          <div className="glow-card flex flex-col justify-between overflow-hidden p-6 sm:p-8 hover:border-[#8B5CF6]/30 transition-all duration-300 lg:col-span-1">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-[10px] text-[#8B5CF6] uppercase tracking-widest font-bold">
                  EFFICIENCY BENCHMARK
                </span>
                <span className="inline-flex items-center rounded-full bg-emerald-550/10 border border-[#1F2937] px-2.5 py-0.5 text-[10px] font-bold text-[#10B981]">
                  Optimal Rates
                </span>
              </div>

              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-display text-xl font-bold text-white tracking-tight">
                    Market Performance
                  </h3>
                  <p className="text-xs text-[#6B7280] font-medium mt-0.5">
                    Compared to traditional Hyperscaler limits
                  </p>
                </div>
                <div className="text-2xl font-extrabold text-[#10B981] font-mono leading-none">
                  -62.4%
                </div>
              </div>

              <p className="text-xs text-gray-45.0 leading-relaxed font-sans font-medium">
                Our dynamic token-bucket packer leverages idle corporate allowances server side, dropping cost margins significantly under peak demand cycles.
              </p>
            </div>

            {/* Simulated bar chart directly formatted matching the beautiful Design HTML layout */}
            <div>
              <div className="height-[40px] h-10 mt-6 flex items-end gap-2 bg-[#0D121F] border border-[#1F2937] p-2.5 rounded-lg">
                <div className="flex-1 h-[40%] bg-[#374151] rounded-xs"></div>
                <div className="flex-1 h-[60%] bg-[#374151] rounded-xs"></div>
                <div className="flex-1 h-[35%] bg-[#374151] rounded-xs"></div>
                <div className="flex-1 h-[80%] bg-[#374151] rounded-xs"></div>
                <div className="flex-1 h-[50%] bg-[#374151] rounded-xs"></div>
                <div className="flex-1 h-[95%] bg-[#22D3EE] rounded-xs animate-pulse"></div>
              </div>

              <div className="mt-4 pt-4 border-t border-[#1F2937] flex items-center justify-between">
                <span className="font-mono text-[9px] text-[#6B7280] uppercase">M2M OPTIMIZED SCHEME</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#8B5CF6]/55" />
              </div>
            </div>
          </div>

        </div>

        {/* Supporting Quote/Stat banner */}
        <div className="mt-12 p-6 rounded-2xl border border-[#a78bfa]/15 bg-indigo-950/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <Sparkles className="h-5 w-5 text-[#a78bfa] shrink-0" />
            <p className="text-xs sm:text-sm text-gray-300">
              ⚡ <strong>Jevons’ Paradox Mitigation:</strong> As inference costs fall due to standard M2M spot pricing efficiency, agent consumption will scale 100x—creating a high-volume trading market for compute rate allowances.
            </p>
          </div>
          <span className="font-mono text-[10px] text-violet-400 bg-violet-400/5 px-2.5 py-1 rounded border border-violet-400/20 shrink-0 font-bold">
            6.5 Trillion predicted IU swaps by Q4
          </span>
        </div>

      </div>
    </section>
  );
}
