import React from 'react';
import { ShieldCheck, Cpu, Wallet, ArrowRight, Zap, RefreshCw } from 'lucide-react';

export default function M2MWorkflow() {
  const steps = [
    {
      num: "01",
      icon: <ShieldCheck className="h-6 w-6 text-cyan-400" />,
      title: "Abstract with JWT Key Escrows",
      subtitle: "Securing compliance & keys",
      description: "Instead of raw API key leaks, client nodes escrow provider credentials with our gateway. The credentials are encapsulated in strict, single-session token-bucket JWTs with hard-set rate quotas. Fully sandboxed & encrypted."
    },
    {
      num: "02",
      icon: <Zap className="h-6 w-6 text-violet-400" />,
      title: "Continuous Machine Spot Bidding",
      subtitle: "Optimizing the utility ledger",
      description: "Agents needing capacity query the Nexus gateway. Our live matcher triggers sub-millisecond game-theoretic bidding, routing traffic to sellers holding excess unused rate limits. Complete autoregressive load packing."
    },
    {
      num: "03",
      icon: <Wallet className="h-6 w-6 text-emerald-400" />,
      title: "M2M Micro-Stablecoin Settlement",
      subtitle: "Seamless automated clearing",
      description: "Upon token packet completion, high-frequency smart contracts automatically settle payments between buyer and seller agent wallets using integrated gasless Solana USDC pipelines. Settled dynamically, cent-by-cent."
    }
  ];

  return (
    <section id="how-it-works" className="py-20 bg-[#03060c] border-t border-white/[0.05]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs text-cyan-400 tracking-widest font-semibold uppercase block mb-2">
            M2M PROTOCOL DEEP DIVE
          </span>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            How autonomous agents trade tokens
          </h2>
          <p className="text-sm sm:text-base text-gray-400 leading-relaxed mt-2.5">
            NexusAgent Exchange completely automates the pipeline, transforming idle corporate compute allocations into a liquid asset class.
          </p>
        </div>

        {/* 3-Step Column/Row Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          
          {/* Decorative connector line on desktop */}
          <div className="hidden md:block absolute top-1/2 left-[12%] right-[12%] h-0.5 bg-gradient-to-r from-cyan-500/20 via-violet-500/20 to-emerald-500/20 -translate-y-12 -z-10" />

          {steps.map((step, idx) => (
            <div
              key={idx}
              className="glow-card flex flex-col justify-between p-6 sm:p-8 hover:border-white/[0.12] transition-all duration-300"
            >
              <div className="flex flex-col space-y-4">
                
                {/* Number & Icon header */}
                <div className="flex items-center justify-between">
                  <span className="font-display text-4xl font-extrabold text-white/5 tracking-wider select-none">
                    {step.num}
                  </span>
                  <div className="flex p-3 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                    {step.icon}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono tracking-widest uppercase text-gray-500">
                    {step.subtitle}
                  </span>
                  <h3 className="font-display text-lg font-bold text-white tracking-tight">
                    {step.title}
                  </h3>
                </div>

                <p className="font-sans text-xs sm:text-sm text-gray-400 leading-relaxed">
                  {step.description}
                </p>

              </div>

              {/* Technical diagram representation */}
              <div className="mt-8 pt-4 border-t border-white/[0.04] flex items-center justify-between font-mono text-[9px] text-gray-600">
                <span>STAGE_STATE: SECURED</span>
                <span className="text-cyan-500 font-bold uppercase">RFC_PASSED</span>
              </div>
            </div>
          ))}

        </div>

        {/* Interoperable Framework integrations list */}
        <div className="mt-16 text-center">
          <span className="font-mono text-[10px] uppercase text-gray-500 tracking-widest block mb-5">
            COMPATIBLE AGENT FRAMEWORKS OUT-OF-THE-BOX
          </span>
          <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-4">
            {['LangChain Core', 'CrewAI Swarms', 'Microsoft AutoGen', 'LlamaIndex Agents', 'ElizaOS', 'Vercel AI SDK', 'OpenAI Swarms'].map((framework, id) => (
              <span
                key={id}
                className="font-mono text-xs text-gray-45.0 font-medium px-4 py-1.5 rounded-full bg-white/[0.02] border border-white/[0.05] hover:border-cyan-500/20 hover:text-cyan-400 transition-all cursor-default"
              >
                {framework}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
