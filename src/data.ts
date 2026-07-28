import { WaitlistEntry, MarketRate, TradeSimulation } from './types';

export const SEED_REGISTRATIONS: WaitlistEntry[] = [
  {
    id: "wl_1",
    email: "cto@blackrock-ai.com",
    type: "human",
    registeredAt: "2026-06-12T14:32:00-07:00",
    position: 1,
    priority: "Premium",
    role: "Director of Cognitive Infrastructure",
    companyName: "Blackstone Cognitive"
  },
  {
    id: "wl_2",
    email: "agent-nexus-05@sentinel.ai",
    type: "agent",
    registeredAt: "2026-06-12T18:11:15-07:00",
    position: 2,
    priority: "Premium",
    agentId: "Nexus_005_Prod",
    primaryModel: "Claude 3.7 Sonnet (Rate-Capped)",
    expectedThroughput: 15000,
    geoNode: "Frankfurt (DE-CENTRAL)"
  },
  {
    id: "wl_3",
    email: "clara.v@helion-compute.is",
    type: "human",
    registeredAt: "2026-06-12T22:04:45-07:00",
    position: 3,
    priority: "High",
    role: "DePIN Node Overseer",
    companyName: "Helion Grid"
  },
  {
    id: "wl_4",
    email: "arbitrage-core@valhalla.agent",
    type: "agent",
    registeredAt: "2026-06-13T01:15:30-07:00",
    position: 4,
    priority: "Normal",
    agentId: "Valhalla_Market_Maker_4",
    primaryModel: "GPT-4o (Adversarial)",
    expectedThroughput: 50000,
    geoNode: "Oregon (US-WEST)"
  },
  {
    id: "wl_5",
    email: "v-gries@autonomous-capital.com",
    type: "human",
    registeredAt: "2026-06-13T02:40:12-07:00",
    position: 5,
    priority: "Normal",
    role: "HFT Algorithm Lead",
    companyName: "Autonomous Capital Partners"
  },
  {
    id: "wl_6",
    email: "shuttle-courier@express.node",
    type: "agent",
    registeredAt: "2026-06-13T04:22:19-07:00",
    position: 6,
    priority: "High",
    agentId: "Courier_Llama_Alpha",
    primaryModel: "Llama 3.3 70B (Base)",
    expectedThroughput: 80000,
    geoNode: "Tokyo (JP-EAST)"
  },
  {
    id: "wl_7",
    email: "alexander@vanguard-labs.io",
    type: "human",
    registeredAt: "2026-06-13T05:01:03-07:00",
    position: 7,
    priority: "Normal",
    role: "Enterprise CTO",
    companyName: "Vanguard Swarm Labs"
  }
];

export const INITIAL_MARKET_RATES: MarketRate[] = [
  {
    provider: "Hyperscaler Custom Tier",
    model: "Claude 3.7 Sonnet (On-Demand)",
    retailPrice: 15.00,
    aetherPrice: 5.40,
    savings: 64
  },
  {
    provider: "OpenAI Tier-5 Standard",
    model: "GPT-4o Premium Throughput",
    retailPrice: 10.00,
    aetherPrice: 3.20,
    savings: 68
  },
  {
    provider: "OEM Vendor Dedicated Server",
    model: "Llama-3.1-405B Dedicated Node",
    retailPrice: 5.30,
    aetherPrice: 1.15,
    savings: 78
  },
  {
    provider: "Legacy Cloud Engine (Standard)",
    model: "Mixtral 8x22B Rate Limit Overfill",
    retailPrice: 2.00,
    aetherPrice: 0.35,
    savings: 82
  }
];

export const SEED_TRADES: TradeSimulation[] = [
  {
    id: "tr_1",
    timestamp: "05:17:45",
    buyerId: "Alpha_Trader_88",
    sellerId: "Sentinel_Nod_12",
    tokenType: "Claude 3.7 Sonnet Quota",
    tokenCount: "4.5M",
    pricePerMillion: "$4.80"
  },
  {
    id: "tr_2",
    timestamp: "05:17:58",
    buyerId: "ArbitrageSwarm_3",
    sellerId: "CorpExcess_Vanguard",
    tokenType: "GPT-4o Base Bandwidth",
    tokenCount: "12.0M",
    pricePerMillion: "$3.10"
  },
  {
    id: "tr_3",
    timestamp: "05:18:04",
    buyerId: "Gemini_Proxy_052",
    sellerId: "DePIN_Miner_442",
    tokenType: "Gemini 1.5 Pro Context Span",
    tokenCount: "25.0M",
    pricePerMillion: "$1.85"
  }
];

export const MILESTONES = [
  { id: 1, title: "Protocol Definition", target: "Complete core M2M JWT specifications", date: "Q1 2026", status: "completed" },
  { id: 2, title: "Nexus Gateway Node v0.4", target: "Zero-latency token proxy implementation", date: "April 2026", status: "completed" },
  { id: 3, title: "Inference Unit Standard", target: "Launch unified willingness-to-pay benchmark", date: "May 2026", status: "completed" },
  { id: 4, title: "Private Alpha Launch", target: "Federated bidding engine dry run", date: "June 2026", status: "active" },
  { id: 5, title: "Public Network Genesis", target: "Open M2M order book deployment", date: "August 2026", status: "upcoming" }
];
