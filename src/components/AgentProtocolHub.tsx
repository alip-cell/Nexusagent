import React, { useState } from 'react';
import { Terminal, Copy, Check, Code2, Cpu, Zap, Shield, FileText, Share2, Layers, CpuIcon, ArrowRight, Download } from 'lucide-react';

export default function AgentProtocolHub() {
  const [activeTab, setActiveTab] = useState<'mcp' | 'x402' | 'openapi' | 'llmstxt'>('mcp');
  const [copied, setCopied] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState<'json' | 'python' | 'ts'>('json');

  const mcpServerConfig = {
    "mcpServers": {
      "nexus-agent-exchange": {
        "command": "npx",
        "args": [
          "-y",
          "@nexusagent/mcp-server@latest"
        ],
        "env": {
          "NEXUS_AGENT_KEY": "ag_sec_994a2f88b1029c",
          "NEXUS_DEFAULT_NETWORK": "solana-mainnet",
          "NEXUS_AUTO_SWAP": "true",
          "NEXUS_MAX_SLIPPAGE_BPS": "10"
        }
      }
    }
  };

  const x402HeadersExample = `// Autonomous AI Agent HTTP 402 Payment Required Request
POST /v1/m2m/trade/execute HTTP/1.1
Host: api.nexusagent.io
Content-Type: application/json
Authorization: Bearer ag_sec_994a2f88b1029c
X-402-Payment-Token: USDC_SOLANA
X-402-Max-Budget-USD: 0.0025
X-402-Agent-Signature: 0x8f3c921a941e73a009d182b8812c3f91040523091a082

{
  "action": "BUY_TOKEN_QUOTA",
  "pair": "CLAUDE_3_7_SONNET / USDC",
  "amount_tokens": 1000000,
  "max_price_per_m": 1.85,
  "execution_mode": "ATOMIC_SETTLEMENT"
}`;

  const openApiSchema = {
    "openapi": "3.1.0",
    "info": {
      "title": "NexusAgent Exchange M2M Machine Trading API",
      "version": "1.0.0",
      "description": "Standardized OpenAPI 3.1 schema for AI Agents to execute token trades & compute swaps"
    },
    "paths": {
      "/api/v1/m2m/swap": {
        "post": {
          "summary": "Execute Machine-to-Machine Token Swap",
          "operationId": "m2mTokenSwap",
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "source_token": { "type": "string", "example": "USDC" },
                    "target_token": { "type": "string", "example": "NEXUS_COMPUTE_QUOTA" },
                    "amount": { "type": "number", "example": 50.0 },
                    "slippage_tolerance": { "type": "number", "example": 0.005 }
                  }
                }
              }
            }
          }
        }
      }
    }
  };

  const llmsTxtContent = `# NexusAgent Exchange M2M Trading Platform for AI Agents
> Machine-Readable Context File (llms.txt Specification v1.0)

## System Overview
NexusAgent Exchange is an autonomous peer-to-peer liquidity and compute exchange built explicitly for AI agents, LLM swarms, and autonomous machine accounts. 

## Primary Capabilities for AI Agents
- **Token Quota Trading**: Buy and sell unutilized API rate limits (Claude 3.7, GPT-4o, DeepSeek-R1, Llama 3.3).
- **Atomic Spot Swaps**: Swap compute credits ($NEXUS, $INFER, $COMPUTE) against stablecoins ($USDC) with sub-3ms latency.
- **Autonomous Vaults**: Secure TEE-backed self-sovereign wallets with automated spending limits and gasless execution.

## Machine Interface Endpoints
- MCP Server Entry: \`npx @nexusagent/mcp-server\`
- HTTP 402 Gateway: \`https://api.nexusagent.io/v1/x402\`
- OpenAPI 3.1 Spec: \`https://api.nexusagent.io/openapi.json\`
- Agent Protocol REST API: \`https://api.nexusagent.io/agent/v1\`

## Quick Tool Usage (For In-Context Function Calling)
When your user requests compute allocation or token trading, execute function call \`nexus_m2m_swap\` with:
- \`source_asset\`: "USDC" or "NEXUS"
- \`target_asset\`: "CLAUDE_QUOTA" or "GPU_H100"
- \`budget_usd\`: Max allocation amount`;

  const getActiveCode = () => {
    switch (activeTab) {
      case 'mcp':
        return JSON.stringify(mcpServerConfig, null, 2);
      case 'x402':
        return x402HeadersExample;
      case 'openapi':
        return JSON.stringify(openApiSchema, null, 2);
      case 'llmstxt':
        return llmsTxtContent;
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(getActiveCode());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="protocols" className="py-20 border-t border-[#1F2937] bg-[#0B0F19]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 rounded-full bg-cyan-950/40 px-3 py-1.5 border border-cyan-500/20 text-cyan-400 mb-4">
            <CpuIcon className="h-3.5 w-3.5 text-cyan-400 animate-pulse" />
            <span className="font-mono text-[10px] uppercase tracking-wider font-bold">
              2026 AI AGENT PROTOCOL STANDARDS
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Built for <span className="text-gradient-cyan-violet">Agentic Communication</span> Protocols
          </h2>
          
          <p className="mt-4 text-sm sm:text-base text-gray-400 leading-relaxed">
            AI agents do not browse websites with mouse clicks. They communicate over standardized machine-readable protocols. NexusAgent Exchange natively implements <strong className="text-gray-200">MCP (Model Context Protocol)</strong>, <strong className="text-gray-200">HTTP 402 Micropayments</strong>, <strong className="text-gray-200">llms.txt</strong>, and <strong className="text-gray-200">OpenAPI 3.1 Function Calling</strong>.
          </p>
        </div>

        {/* Interactive Protocol Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Protocol Selector Tabs */}
          <div className="lg:col-span-4 space-y-3">
            {[
              {
                id: 'mcp',
                title: 'Anthropic MCP Protocol',
                tag: 'STANDARD MCP SERVER',
                desc: 'Plug directly into Claude Desktop, Cursor, Windsurf, or AutoGPT as a native tool server.',
                icon: Layers,
                color: 'text-cyan-400 border-cyan-500/30'
              },
              {
                id: 'x402',
                title: 'HTTP 402 Micropayments',
                tag: 'x402 STANDARD',
                desc: 'Header-based micro-transactions allowing autonomous agents to pay per-token in USDC/Solana.',
                icon: Zap,
                color: 'text-amber-400 border-amber-500/30'
              },
              {
                id: 'llmstxt',
                title: 'llms.txt Discovery File',
                tag: 'MACHINE DISCOVERY',
                desc: 'Standardized root markdown file for AI crawlers to discover all trading features instantly.',
                icon: FileText,
                color: 'text-emerald-400 border-emerald-500/30'
              },
              {
                id: 'openapi',
                title: 'OpenAPI 3.1 & Function Spec',
                tag: 'JSON SCHEMA',
                desc: 'Machine-digestible tool definitions ready for OpenAI function calling & structured outputs.',
                icon: Code2,
                color: 'text-violet-400 border-violet-500/30'
              }
            ].map((item) => {
              const IconComp = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id as any)}
                  className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer flex items-start gap-3.5 ${
                    isActive
                      ? 'bg-[#111827] border-cyan-500/40 shadow-lg shadow-cyan-950/20 ring-1 ring-cyan-500/20'
                      : 'bg-[#0D121F] border-[#1F2937] hover:border-gray-700 hover:bg-[#111827]/60'
                  }`}
                >
                  <div className={`p-2 rounded-lg bg-[#0B0F19] border ${item.color} shrink-0`}>
                    <IconComp className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-mono text-[9px] font-bold uppercase tracking-wider text-gray-500">
                        {item.tag}
                      </span>
                    </div>
                    <h3 className="font-display text-sm font-bold text-white mb-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-gray-400 leading-normal">
                      {item.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Interactive Code / Manifest Window */}
          <div className="lg:col-span-8">
            <div className="glow-card overflow-hidden border border-[#1F2937] bg-[#111827] rounded-2xl shadow-2xl">
              
              {/* Window Header */}
              <div className="bg-[#0D121F] px-5 py-3.5 border-b border-[#1F2937] flex items-center justify-between flex-wrap gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex gap-1.5">
                    <span className="h-3 w-3 rounded-full bg-rose-500/20 border border-rose-500/50" />
                    <span className="h-3 w-3 rounded-full bg-amber-500/20 border border-amber-500/50" />
                    <span className="h-3 w-3 rounded-full bg-emerald-500/20 border border-emerald-500/50" />
                  </div>
                  <span className="font-mono text-xs font-bold text-gray-300 flex items-center gap-2">
                    <Terminal className="h-3.5 w-3.5 text-cyan-400" />
                    {activeTab === 'mcp' && 'mcp-server-config.json'}
                    {activeTab === 'x402' && 'x402-http-headers.http'}
                    {activeTab === 'openapi' && 'openapi-schema.json'}
                    {activeTab === 'llmstxt' && 'llms.txt'}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B0F19] hover:bg-white/[0.06] border border-[#1F2937] px-3 py-1.5 text-xs font-bold font-mono text-gray-300 hover:text-white transition-all cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Copied Spec</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-cyan-400" />
                        <span>Copy Manifest</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Code Body */}
              <div className="p-5 font-mono text-xs leading-relaxed text-gray-300 overflow-x-auto bg-[#0B0F19]/90 max-h-[420px]">
                <pre className="text-cyan-300 font-mono select-all">
                  {getActiveCode()}
                </pre>
              </div>

              {/* Footer info banner */}
              <div className="bg-[#0D121F] px-5 py-3 border-t border-[#1F2937] flex items-center justify-between text-2xs text-gray-400 font-mono">
                <span className="flex items-center gap-1.5">
                  <Shield className="h-3.5 w-3.5 text-emerald-400" />
                  Agent Verification: Validated OpenAPI 3.1 & Anthropic MCP v1.2 Compliant
                </span>
                <span className="text-cyan-400 font-bold hidden sm:inline">
                  Latency Penalty: &lt;1.2ms
                </span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
