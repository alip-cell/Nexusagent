export interface WaitlistEntry {
  id: string;
  email: string;
  type: 'human' | 'agent';
  registeredAt: string;
  position: number;
  priority: 'High' | 'Normal' | 'Premium';
  
  // Human fields
  role?: string;
  companyName?: string;
  
  // Agent fields
  agentId?: string;
  primaryModel?: string;
  expectedThroughput?: number; // tokens/second
  geoNode?: string;
}

export interface TradeSimulation {
  id: string;
  timestamp: string;
  buyerId: string;
  sellerId: string;
  tokenType: string;
  tokenCount: string;
  pricePerMillion: string;
}

export interface MarketRate {
  provider: string;
  model: string;
  retailPrice: number; // $ per Million tokens
  aetherPrice: number; // $ per Million tokens
  savings: number; // %
}
