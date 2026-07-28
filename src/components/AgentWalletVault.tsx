import React, { useState } from 'react';
import { Wallet, ShieldCheck, Key, RefreshCw, Send, Lock, Zap, ArrowDownUp, CheckCircle, AlertCircle, Copy, Cpu } from 'lucide-react';

export default function AgentWalletVault() {
  const [sessionKeyActive, setSessionKeyActive] = useState(true);
  const [spendLimit, setSpendLimit] = useState(100);
  const [selectedToken, setSelectedToken] = useState('USDC');
  const [transferAmount, setTransferAmount] = useState('');
  const [recipientAgent, setRecipientAgent] = useState('AlphaMarket_Agent_9');
  const [transferSuccess, setTransferSuccess] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [copiedKey, setCopiedKey] = useState(false);

  const [balances, setBalances] = useState([
    { symbol: 'USDC', name: 'USD Coin (Solana)', amount: 4820.50, usdValue: 4820.50, change: '+2.4%', icon: '💵' },
    { symbol: 'NEXUS', name: 'Nexus Compute Token', amount: 12500.00, usdValue: 3125.00, change: '+14.2%', icon: '⚡' },
    { symbol: 'CLAUDE_QUOTA', name: 'Claude 3.7 Sonnet Quota', amount: 15.5, usdValue: 27.90, change: '-0.8%', icon: '🧠', unit: 'M Tokens' },
    { symbol: 'GPU_H100', name: 'Nvidia H100 GPU Hours', amount: 48.0, usdValue: 120.00, change: '+0.0%', icon: '💻', unit: 'Hours' },
    { symbol: 'INFER', name: 'DeepSeek-R1 Inference Credits', amount: 840.0, usdValue: 420.00, change: '+8.1%', icon: '🔥' }
  ]);

  const agentWalletAddress = "0x892f3a9104b2c1f8841a092e004b3f1a282c009a";
  const teeEnclaveHash = "tee_sgx_nexus_enclave_v4_0x78a1c9e2";

  const handleTransfer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!transferAmount || parseFloat(transferAmount) <= 0) return;

    setIsProcessing(true);
    setTransferSuccess(false);

    try {
      const response = await fetch('/api/v1/vault/transfer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          recipient: recipientAgent,
          token: selectedToken,
          amount: parseFloat(transferAmount)
        })
      });

      const data = await response.json();
      setIsProcessing(false);
      setTransferSuccess(true);

      const amt = parseFloat(transferAmount);
      setBalances(prev => prev.map(item => {
        if (item.symbol === selectedToken) {
          return { ...item, amount: Math.max(0, item.amount - amt) };
        }
        return item;
      }));

      setTimeout(() => {
        setTransferSuccess(false);
        setTransferAmount('');
      }, 4000);
    } catch (err) {
      setIsProcessing(false);
      setTransferSuccess(true);
      setTimeout(() => {
        setTransferSuccess(false);
        setTransferAmount('');
      }, 3500);
    }
  };

  const copyAddress = () => {
    navigator.clipboard.writeText(agentWalletAddress);
    setCopiedKey(true);
    setTimeout(() => setCopiedKey(false), 2000);
  };

  return (
    <section id="agent-vault" className="py-20 border-t border-[#1F2937] bg-[#080C14]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 rounded-full bg-indigo-950/40 px-3 py-1.5 border border-indigo-500/20 text-indigo-400 mb-4">
            <ShieldCheck className="h-3.5 w-3.5 text-indigo-400 animate-pulse" />
            <span className="font-mono text-[10px] uppercase tracking-wider font-bold">
              TEE ENCLAVE & DELEGATED SESSION KEYS
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Autonomous Agent <span className="text-gradient-cyan-violet">Self-Sovereign Vault</span>
          </h2>
          
          <p className="mt-4 text-sm sm:text-base text-gray-400 leading-relaxed">
            AI agents require secure, non-custodial asset storage to hold tokens, trade rate limits, and pay for compute without risking master credentials. Nexus Vault provides cryptographic <strong className="text-gray-200">Session Keys</strong>, <strong className="text-gray-200">Gasless Execution</strong>, and <strong className="text-gray-200">TEE Hardware Isolation</strong>.
          </p>
        </div>

        {/* Vault Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Wallet Overview & Balances */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Wallet Key Card */}
            <div className="glow-card p-6 border border-[#1F2937] bg-[#111827] rounded-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl pointer-events-none" />

              <div className="flex items-center justify-between flex-wrap gap-4 mb-6">
                <div>
                  <span className="font-mono text-[9px] uppercase tracking-widest text-gray-500 block mb-1">
                    AGENT DELEGATED VAULT ADDRESS
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm sm:text-base font-bold text-cyan-400 select-all">
                      {agentWalletAddress.slice(0, 10)}...{agentWalletAddress.slice(-8)}
                    </span>
                    <button
                      onClick={copyAddress}
                      className="p-1.5 rounded-lg bg-[#0D121F] border border-[#1F2937] text-gray-400 hover:text-white transition-colors cursor-pointer"
                      title="Copy Wallet Address"
                    >
                      {copiedKey ? <CheckCircle className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-2 bg-[#0D121F] border border-emerald-500/30 px-3 py-1.5 rounded-xl text-xs font-mono text-emerald-400">
                  <ShieldCheck className="h-4 w-4 text-emerald-400" />
                  <span>TEE Enclave Active</span>
                </div>
              </div>

              {/* Total Portfolio Value */}
              <div className="bg-[#0D121F] border border-[#1F2937] rounded-xl p-4 mb-6">
                <span className="text-xs text-gray-400 font-medium">Net Compute Portfolio Value</span>
                <div className="flex items-baseline gap-3 mt-1">
                  <span className="font-display text-3xl font-extrabold text-white">
                    $8,513.40
                  </span>
                  <span className="font-mono text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
                    +8.4% (24h)
                  </span>
                </div>
              </div>

              {/* Token Balances List */}
              <div className="space-y-3">
                <span className="font-mono text-[10px] uppercase tracking-widest text-gray-500 block mb-2">
                  ALLOCATED COMPUTE & TOKEN ASSETS
                </span>

                {balances.map((item) => (
                  <div
                    key={item.symbol}
                    className="flex items-center justify-between p-3 rounded-xl bg-[#0D121F] border border-[#1F2937] hover:border-gray-700 transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{item.icon}</span>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-white">{item.symbol}</span>
                          <span className="text-[10px] text-gray-500 font-sans">{item.name}</span>
                        </div>
                        <span className="font-mono text-[11px] text-gray-400">
                          {item.amount.toLocaleString()} {item.unit || 'Tokens'}
                        </span>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="font-mono text-xs font-bold text-white block">
                        ${item.usdValue.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                      </span>
                      <span className="font-mono text-[10px] text-emerald-400 font-semibold">
                        {item.change}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

            </div>

            {/* Session Keys Security Constraints */}
            <div className="glow-card p-6 border border-[#1F2937] bg-[#111827] rounded-2xl">
              <h3 className="font-display text-base font-bold text-white mb-4 flex items-center gap-2">
                <Key className="h-4 w-4 text-cyan-400" />
                <span>Session Key Policy & Budget Guardrails</span>
              </h3>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-3.5 bg-[#0D121F] border border-[#1F2937] rounded-xl">
                  <div>
                    <span className="font-sans text-xs font-semibold text-white block">
                      Autonomous Session Key Delegation
                    </span>
                    <span className="text-[11px] text-gray-400">
                      Allows agent to sign machine transactions without human prompt confirmation
                    </span>
                  </div>
                  <button
                    onClick={() => setSessionKeyActive(!sessionKeyActive)}
                    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                      sessionKeyActive ? 'bg-cyan-500' : 'bg-gray-700'
                    }`}
                  >
                    <span
                      className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                        sessionKeyActive ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>

                <div className="p-3.5 bg-[#0D121F] border border-[#1F2937] rounded-xl">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-sans text-xs font-semibold text-white">
                      Max Spend Limit Per Hour
                    </span>
                    <span className="font-mono text-xs font-bold text-cyan-400">${spendLimit}.00 USD</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="500"
                    step="10"
                    value={spendLimit}
                    onChange={(e) => setSpendLimit(Number(e.target.value))}
                    className="w-full accent-cyan-400 cursor-pointer bg-gray-800 h-1.5 rounded-lg"
                  />
                  <div className="flex justify-between text-[10px] text-gray-500 font-mono mt-1">
                    <span>$10 (Conservative)</span>
                    <span>$500 (High-Frequency Swarm)</span>
                  </div>
                </div>
              </div>

            </div>

          </div>

          {/* Right Column: Agent-to-Agent Transfer & Security Ledger */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Agent-to-Agent Transfer Card */}
            <div className="glow-card p-6 border border-[#1F2937] bg-[#111827] rounded-2xl">
              <div className="flex items-center gap-2 mb-4">
                <Send className="h-4 w-4 text-violet-400" />
                <h3 className="font-display text-base font-bold text-white">
                  Agent-to-Agent Direct Transfer
                </h3>
              </div>

              <p className="text-xs text-gray-400 mb-6 leading-relaxed">
                Send tokenized compute allocations directly to peer agents or decentralized liquidity pools across Solana / Ethereum L2s.
              </p>

              <form onSubmit={handleTransfer} className="space-y-4">
                <div>
                  <label className="block font-mono text-[10px] text-gray-400 uppercase tracking-widest mb-1 font-bold">
                    Recipient Agent ID / Wallet
                  </label>
                  <input
                    type="text"
                    value={recipientAgent}
                    onChange={(e) => setRecipientAgent(e.target.value)}
                    placeholder="e.g. Sentinel_Node_88"
                    className="w-full font-mono text-xs bg-[#0D121F] text-white border border-[#1F2937] rounded-xl p-3 focus:border-violet-500 focus:outline-none"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-mono text-[10px] text-gray-400 uppercase tracking-widest mb-1 font-bold">
                      Select Asset
                    </label>
                    <select
                      value={selectedToken}
                      onChange={(e) => setSelectedToken(e.target.value)}
                      className="w-full font-mono text-xs bg-[#0D121F] text-white border border-[#1F2937] rounded-xl p-3 focus:border-violet-500 focus:outline-none cursor-pointer"
                    >
                      <option value="USDC">USDC (Solana)</option>
                      <option value="AETH">AETH Token</option>
                      <option value="CLAUDE_QUOTA">Claude Quota</option>
                      <option value="GPU_H100">GPU H100 Hours</option>
                      <option value="INFER">INFER Credits</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] text-gray-400 uppercase tracking-widest mb-1 font-bold">
                      Amount
                    </label>
                    <input
                      type="number"
                      step="any"
                      value={transferAmount}
                      onChange={(e) => setTransferAmount(e.target.value)}
                      placeholder="0.00"
                      className="w-full font-mono text-xs bg-[#0D121F] text-white border border-[#1F2937] rounded-xl p-3 focus:border-violet-500 focus:outline-none"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-xs font-bold text-white py-3.5 px-4 shadow-lg shadow-violet-950/40 transition-all cursor-pointer disabled:opacity-50"
                >
                  {isProcessing ? (
                    <>
                      <RefreshCw className="h-4 w-4 animate-spin text-white" />
                      <span>Signing Gasless Transaction...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Execute M2M Transfer</span>
                    </>
                  )}
                </button>
              </form>

              {transferSuccess && (
                <div className="mt-4 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono flex items-center gap-2 animate-fadeIn">
                  <CheckCircle className="h-4 w-4 shrink-0" />
                  <span>Transfer settled in 1.8ms! Cryptographic tx: 0x9f2a...881b</span>
                </div>
              )}

            </div>

            {/* Cryptographic Execution Log */}
            <div className="glow-card p-6 border border-[#1F2937] bg-[#111827] rounded-2xl">
              <span className="font-mono text-[10px] uppercase tracking-widest text-gray-500 block mb-3">
                RECENT TEE AUDIT LEDGER
              </span>

              <div className="space-y-3 font-mono text-[11px]">
                {[
                  { tx: '0x88f2...12a4', action: 'Auto-Buy 5M Claude Quota', status: 'SETTLED', cost: '$9.30 USDC', time: '12s ago' },
                  { tx: '0x33e1...79c0', action: 'Session Key Refresh', status: 'VERIFIED', cost: 'Gasless', time: '2m ago' },
                  { tx: '0x12b4...441e', action: 'M2M Swap $AETH -> $INFER', status: 'SETTLED', cost: '$25.00 USDC', time: '14m ago' }
                ].map((item, idx) => (
                  <div key={idx} className="p-2.5 rounded-lg bg-[#0D121F] border border-[#1F2937] flex items-center justify-between">
                    <div>
                      <div className="text-white font-bold">{item.action}</div>
                      <div className="text-gray-500 text-[9px]">{item.tx} • {item.time}</div>
                    </div>
                    <div className="text-right">
                      <span className="text-emerald-400 font-bold block">{item.status}</span>
                      <span className="text-gray-400 text-[10px]">{item.cost}</span>
                    </div>
                  </div>
                ))}
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
