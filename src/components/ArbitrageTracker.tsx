import React, { useState } from 'react';
import { INITIAL_MARKET_RATES } from '../data';
import { TrendingDown, ArrowDownRight, RefreshCw, BarChart3, Radio } from 'lucide-react';

export default function ArbitrageTracker() {
  const [dailyVolume, setDailyVolume] = useState<number>(50); // Millions of tokens
  const [selectedTier, setSelectedTier] = useState<'standard' | 'enterprise'>('standard');

  const getPriceMultiplier = () => {
    // Enterprise volume discount
    if (selectedTier === 'enterprise') return 0.85; 
    return 1.0; 
  };

  return (
    <section id="arbitrage" className="py-20 bg-[#050811] border-t border-white/[0.05]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400 border border-emerald-500/20 mb-3 uppercase tracking-wider font-mono">
            <Radio className="h-3 w-3 animate-pulse" /> Live Price Arbitrage Matrix
          </span>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Squeeze Out the 625x Cloud Markup
          </h2>
          <p className="text-sm sm:text-base text-gray-400 leading-relaxed mt-2.5">
            Compare traditional retail API quotas against the Nexus P2P Spot Market. Slide to calculate your swarm's daily inference rate-volume.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Slider & Calculator Controls Card */}
          <div className="lg:col-span-4 bg-[#070b16]/75 border border-white/[0.08] rounded-xl p-6 shadow-xl backdrop-blur-sm">
            <h3 className="font-display text-lg font-bold text-white mb-4 flex items-center gap-2">
              <BarChart3 className="h-4.5 w-4.5 text-cyan-400" />
              <span>Sizing Your Agent Swarm</span>
            </h3>

            {/* Volume Slider */}
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-gray-400">Daily Token Volume:</span>
                <span className="text-cyan-400 font-bold text-sm bg-cyan-950/40 px-2 py-0.5 rounded border border-cyan-500/10 font-mono">
                  {dailyVolume}M Tokens
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="500"
                value={dailyVolume}
                onChange={(e) => setDailyVolume(Number(e.target.value))}
                className="w-full h-1.5 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-cyan-400 focus:outline-none"
              />
              <div className="flex justify-between text-[10px] font-mono text-gray-500">
                <span>1M Tokens</span>
                <span>250M (Average)</span>
                <span>500M Tokens</span>
              </div>
            </div>

            {/* Service Tier Switcher */}
            <div className="space-y-2 mb-6">
              <span className="font-mono text-2xs text-gray-400 block mb-1">M2M CONTRACT TYPE</span>
              <div className="grid grid-cols-2 gap-2 p-1 bg-white/[0.03] border border-white/[0.06] rounded-lg">
                <button
                  onClick={() => setSelectedTier('standard')}
                  className={`rounded-md py-1.5 text-xs font-semibold ${
                    selectedTier === 'standard'
                      ? 'bg-gradient-to-r from-cyan-500/10 to-indigo-500/10 text-cyan-400 border border-cyan-500/10'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  Spot Auction (No SLA)
                </button>
                <button
                  onClick={() => setSelectedTier('enterprise')}
                  className={`rounded-md py-1.5 text-xs font-semibold ${
                    selectedTier === 'enterprise'
                      ? 'bg-gradient-to-r from-indigo-500/10 to-violet-500/10 text-violet-400 border border-violet-500/10'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  Pre-Escrow SLA (Bulk)
                </button>
              </div>
            </div>

            {/* Summary savings estimate calculation box */}
            <div className="bg-gradient-to-br from-cyan-550/10 via-transparent to-indigo-550/10 border border-cyan-500/10 rounded-lg p-4 font-mono text-center">
              <span className="text-[10px] text-gray-400 block uppercase tracking-widest mb-1">
                Projected Monthly Savings
              </span>
              <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-emerald-400 block">
                ${((dailyVolume * (11.50 - (3.4 * getPriceMultiplier())) * 30)).toLocaleString('en-US', { maximumFractionDigits: 0 })}
              </span>
              <span className="text-[9px] text-[#a78bfa] font-semibold mt-1.5 block">
                {selectedTier === 'enterprise' ? 'Includes 15% Enterprise Commit Premium' : 'Calculated off standard live spot bid depths'}
              </span>
            </div>

          </div>

          {/* Interactive Pricing Rates Table */}
          <div className="lg:col-span-8 overflow-hidden rounded-xl border border-white/[0.08] bg-[#070b16]/50 shadow-2xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/[0.08] bg-white/[0.03] text-gray-400 font-mono text-[10px] tracking-wider uppercase">
                    <th className="py-4 px-4.5 font-semibold">Vendor & Model Class</th>
                    <th className="py-4 px-4.5 font-semibold">Standard Retail Price</th>
                    <th className="py-4 px-4.5 font-semibold text-cyan-400">Nexus M2M Spot</th>
                    <th className="py-4 px-4.5 font-semibold text-emerald-400">Total Savings %</th>
                    <th className="py-4 px-4.5 font-semibold text-right">Est. Daily Saving</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.05] text-xs font-sans">
                  {INITIAL_MARKET_RATES.map((rate, idx) => {
                    const retailCostDaily = (rate.retailPrice * dailyVolume);
                    const aetherCostDaily = (rate.aetherPrice * getPriceMultiplier() * dailyVolume);
                    const savedDaily = retailCostDaily - aetherCostDaily;

                    return (
                      <tr key={idx} className="hover:bg-white/[0.02] transition-all">
                        <td className="py-4.5 px-4.5">
                          <div className="flex flex-col">
                            <span className="font-semibold text-white">{rate.model}</span>
                            <span className="text-[10px] font-mono text-gray-500 uppercase mt-0.5">{rate.provider}</span>
                          </div>
                        </td>
                        <td className="py-4.5 px-4.5 font-mono text-gray-300">
                          ${rate.retailPrice.toFixed(2)} <span className="text-[10px] text-gray-500">/ M</span>
                        </td>
                        <td className="py-4.5 px-4.5 font-mono text-cyan-400 font-bold group">
                          ${(rate.aetherPrice * getPriceMultiplier()).toFixed(2)} <span className="text-[10px] text-cyan-500/70">/ M</span>
                        </td>
                        <td className="py-4.5 px-4.5">
                          <span className="inline-flex items-center gap-1 rounded bg-green-500/10 px-2 py-0.5 text-[10px] font-bold text-green-400 border border-green-500/20">
                            <TrendingDown className="h-3 w-3" />
                            {selectedTier === 'enterprise' 
                              ? (100 - ((rate.aetherPrice * 0.85) / rate.retailPrice * 100)).toFixed(0)
                              : rate.savings}%
                          </span>
                        </td>
                        <td className="py-4.5 px-4.5 font-mono text-right text-emerald-400 font-semibold">
                          +${savedDaily.toLocaleString('en-US', { maximumFractionDigits: 1 })}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Footnote about real-time latency optimization */}
            <div className="bg-[#050811] p-4 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-3 text-2xs font-mono text-gray-500 leading-normal">
              <span>* Daily savings accounts for full token payloads using our proprietary Autoregressive Decoding Optimization.</span>
              <span className="text-violet-400 font-bold">Rates updated 14 seconds ago (via M2M Spot protocol)</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
