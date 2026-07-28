import React, { useState } from 'react';
import { WaitlistEntry } from '../types';
import { Table, Search, Download, Trash2, ArrowUp, ArrowDown, UserPlus, Filter, Bot, User, BarChart3, TrendingUp, Cpu, Sparkles, Plus } from 'lucide-react';

interface AdminDashboardProps {
  entries: WaitlistEntry[];
  onDeleteEntry: (id: string) => void;
  onUpdatePosition: (id: string, newPosition: number) => void;
  onAddDummyEntry: (type: 'human' | 'agent') => void;
}

export default function AdminDashboard({ entries, onDeleteEntry, onUpdatePosition, onAddDummyEntry }: AdminDashboardProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | 'human' | 'agent'>('all');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');
  const [csvExportNotification, setCsvExportNotification] = useState(false);

  // Filter list
  const filteredEntries = entries.filter((entry) => {
    const matchesSearch =
      entry.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (entry.role && entry.role.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (entry.companyName && entry.companyName.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (entry.agentId && entry.agentId.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (entry.primaryModel && entry.primaryModel.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesType = typeFilter === 'all' || entry.type === typeFilter;
    const matchesPriority = priorityFilter === 'all' || entry.priority === priorityFilter;

    return matchesSearch && matchesType && matchesPriority;
  });

  // Calculate calculations
  const totalCount = entries.length;
  const agentCount = entries.filter((e) => e.type === 'agent').length;
  const humanCount = entries.filter((e) => e.type === 'human').length;
  const totalThroughput = entries
    .filter((e) => e.type === 'agent' && e.expectedThroughput)
    .reduce((sum, e) => sum + (e.expectedThroughput || 0), 0);

  // Generate and Download CSV file
  const handleExportCSV = () => {
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "ID,Email,Type,RegisteredAt,Position,Priority,Role/Company,AgentID,PrimaryModel,ExpectedThroughput,GeoNode\r\n";
    
    entries.forEach((e) => {
      const row = [
        e.id,
        e.email,
        e.type,
        e.registeredAt,
        e.position,
        e.priority,
        e.type === 'human' ? `"${e.role} at ${e.companyName}"` : 'N/A',
        e.type === 'agent' ? `"${e.agentId}"` : 'N/A',
        e.type === 'agent' ? `"${e.primaryModel}"` : 'N/A',
        e.type === 'agent' ? e.expectedThroughput : '0',
        e.type === 'agent' ? `"${e.geoNode}"` : 'N/A'
      ].join(",");
      csvContent += row + "\r\n";
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `aethercompute_waitlist_export_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setCsvExportNotification(true);
    setTimeout(() => setCsvExportNotification(false), 3500);
  };

  const promoteRank = (index: number) => {
    if (index === 0) return;
    const currentEntry = filteredEntries[index];
    const prevEntry = filteredEntries[index - 1];
    
    // Swap position state numbers
    const temp = currentEntry.position;
    onUpdatePosition(currentEntry.id, prevEntry.position);
    onUpdatePosition(prevEntry.id, temp);
  };

  const demoteRank = (index: number) => {
    if (index === filteredEntries.length - 1) return;
    const currentEntry = filteredEntries[index];
    const nextEntry = filteredEntries[index + 1];
    
    // Swap position state numbers
    const temp = currentEntry.position;
    onUpdatePosition(currentEntry.id, nextEntry.position);
    onUpdatePosition(nextEntry.id, temp);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      
      {/* Title Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-white/[0.08] pb-6 mb-8 gap-4">
        <div>
          <div className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-indigo-400" />
            <span className="font-mono text-xs uppercase tracking-widest text-indigo-400 font-bold">System Console</span>
          </div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl mt-1">
            Waitlist Command Center
          </h1>
          <p className="text-xs sm:text-sm text-gray-400 mt-1">
            Analyze priority node registration metrics, manage routing priorities, and dispatch CSV exports.
          </p>
        </div>

        {/* Quick Tools actions */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => onAddDummyEntry('agent')}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#a78bfa]/10 hover:bg-[#a78bfa]/15 border border-[#a78bfa]/20 px-3.5 py-2 text-xs font-semibold text-[#c084fc] transition-colors"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>+ Seed AI Agent</span>
          </button>
          
          <button
            onClick={() => onAddDummyEntry('human')}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-cyan-950/40 hover:bg-cyan-950/60 border border-cyan-500/20 px-3.5 py-2 text-xs font-semibold text-cyan-400 transition-colors"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>+ Seed Human Architect</span>
          </button>

          <button
            onClick={handleExportCSV}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-white px-3.5 py-2 text-xs font-bold text-[#050811] hover:bg-cyan-400 transition-all pointer-events-auto"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Export CSV Leads</span>
          </button>
        </div>
      </div>

      {/* CSV Export Success Popup alert banner */}
      {csvExportNotification && (
        <div className="mb-6 p-4 rounded-xl border border-emerald-500/20 bg-emerald-950/15 animate-fadeIn flex items-center justify-between">
          <p className="text-xs text-emerald-300 font-sans">
            🚀 <strong>Success:</strong> Waitlist leads parsed successfully. File <code>aethercompute_waitlist_leads.csv</code> dispatched to your machine downloads folder!
          </p>
          <span className="font-mono text-[9px] text-emerald-500 uppercase font-bold">SUCCESSFULLY SEALED</span>
        </div>
      )}

      {/* Analytics Metric Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        
        {/* Total Registre */}
        <div className="glow-card p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-gray-400 mb-4">
            <span className="font-mono text-[9px] uppercase tracking-widest font-bold">Total Enregistered Node Slots</span>
            <Sparkles className="h-4 w-4 text-[#a78bfa]" />
          </div>
          <div>
            <span className="font-display text-3xl font-extrabold text-white tracking-tight">{totalCount}</span>
            <div className="flex items-center gap-1 text-[10px] text-cyan-400 font-bold mt-1.5 font-mono">
              <TrendingUp className="h-3 w-3" /> Average +14% / hour
            </div>
          </div>
        </div>

        {/* Agent Splits */}
        <div className="glow-card p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-gray-400 mb-4">
            <span className="font-mono text-[9px] uppercase tracking-widest font-bold">Autonomous Agent Nodes</span>
            <Bot className="h-4 w-4 text-cyan-400" />
          </div>
          <div>
            <span className="font-display text-3xl font-extrabold text-white tracking-tight">{agentCount}</span>
            <div className="flex items-center gap-1 text-[10px] text-gray-500 mt-1.5 font-mono">
              Representing {totalCount > 0 ? ((agentCount / totalCount) * 100).toFixed(0) : 0}% of network volume
            </div>
          </div>
        </div>

        {/* Human splits */}
        <div className="glow-card p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-gray-400 mb-4">
            <span className="font-mono text-[9px] uppercase tracking-widest font-bold">Human Architect Accounts</span>
            <User className="h-4 w-4 text-violet-400" />
          </div>
          <div>
            <span className="font-display text-3xl font-extrabold text-white tracking-tight">{humanCount}</span>
            <div className="flex items-center gap-1 text-[10px] text-gray-500 mt-1.5 font-mono">
              Engineers, Founders, & Operators
            </div>
          </div>
        </div>

        {/* Represented token bandwidth estimate */}
        <div className="glow-card p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-gray-400 mb-4">
            <span className="font-mono text-[9px] uppercase tracking-widest font-bold">Aggregated Swarm Bandwidth</span>
            <Cpu className="h-4 w-4 text-emerald-400" />
          </div>
          <div>
            <span className="font-display text-3xl font-extrabold text-emerald-400 tracking-tight">
              {(totalThroughput / 1000).toFixed(1)}k
            </span>
            <div className="flex items-center gap-1 text-[10px] text-gray-500 mt-1.5 font-mono">
              Estimated peak tokens per second
            </div>
          </div>
        </div>

      </div>

      {/* Filter and Table Card */}
      <div className="bg-[#070b16]/55 border border-white/[0.08] rounded-2xl overflow-hidden shadow-2xl">
        
        {/* Controls Bar */}
        <div className="p-4.5 border-b border-white/[0.08] bg-[#050811]/30 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          
          {/* Search bar input */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search signups by email, model, organization, active agent ID..."
              className="w-full bg-[#050811] border border-white/[0.1] rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 font-sans"
            />
          </div>

          {/* Type filters */}
          <div className="flex flex-wrap items-center gap-3">
            
            {/* Filter by Type */}
            <div className="flex items-center gap-1.5 bg-[#050811] border border-white/[0.1] rounded-xl p-1 shrink-0">
              <button
                onClick={() => setTypeFilter('all')}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase transition-all ${
                  typeFilter === 'all' ? 'bg-[#a78bfa]/10 text-cyan-400 font-bold' : 'text-gray-500 hover:text-gray-300'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setTypeFilter('agent')}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase transition-all flex items-center gap-1 ${
                  typeFilter === 'agent' ? 'bg-[#a78bfa]/10 text-cyan-400' : 'text-gray-500 hover:text-gray-300'
                }`}
              >
                <Bot className="h-3 w-3" /> Agents
              </button>
              <button
                onClick={() => setTypeFilter('human')}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase transition-all flex items-center gap-1 ${
                  typeFilter === 'human' ? 'bg-[#a78bfa]/10 text-cyan-400 animate-fadeIn' : 'text-gray-500 hover:text-gray-300'
                }`}
              >
                <User className="h-3 w-3" /> Humans
              </button>
            </div>

            {/* Filter by priority */}
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="bg-[#050811] border border-white/[0.1] text-xs py-2 px-3 rounded-xl focus:outline-none focus:border-cyan-400 text-gray-300 shrink-0"
            >
              <option value="all">Any Priority</option>
              <option value="Premium">Premium Pool</option>
              <option value="High">High Pool</option>
              <option value="Normal">Normal Pool</option>
            </select>

            <span className="font-mono text-[10px] text-gray-550 mr-1 hidden sm:inline">
              Filtered: <strong>{filteredEntries.length} results</strong>
            </span>

          </div>

        </div>

        {/* Waitlist entries responsive table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/[0.08] bg-white/[0.02] text-gray-400 font-mono text-[9px] tracking-wider uppercase">
                <th className="py-4.5 px-4.5 text-center w-12 font-semibold">Priority</th>
                <th className="py-4.5 px-4.5 font-semibold">Identity / Node Entity Contact</th>
                <th className="py-4.5 px-4.5 font-semibold">Classification Parameters</th>
                <th className="py-4.5 px-4.5 font-semibold">Registration Date</th>
                <th className="py-4.5 px-4.5 text-center font-semibold">Relative Queue pos</th>
                <th className="py-4.5 px-4.5 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04] text-xs font-sans">
              {filteredEntries.length > 0 ? (
                filteredEntries.map((entry, idx) => {
                  const relativeIndex = entries.findIndex((e) => e.id === entry.id);

                  return (
                    <tr key={entry.id} className="hover:bg-white/[0.015] transition-all">
                      
                      {/* Priority Tag column */}
                      <td className="py-4 px-4.5 text-center">
                        <span className={`inline-flex items-center justify-center rounded-full text-[9px] font-bold px-2 py-0.5 border ${
                          entry.priority === 'Premium'
                            ? 'bg-violet-500/10 border-violet-500/20 text-violet-400'
                            : entry.priority === 'High'
                            ? 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400'
                            : 'bg-gray-500/10 border-gray-500/10 text-gray-400'
                        }`}>
                          {entry.priority}
                        </span>
                      </td>

                      {/* Email and Meta Data and Identification */}
                      <td className="py-4 px-4.5">
                        <div className="flex flex-col">
                          <span className="font-semibold text-white truncate max-w-[220px] sm:max-w-xs">{entry.email}</span>
                          <span className="font-mono text-[10px] text-gray-500 mt-0.5">
                            {entry.type === 'agent' ? (
                              <span className="text-cyan-400 flex items-center gap-1 font-semibold uppercase">
                                🤖 Agent_Node: {entry.agentId}
                              </span>
                            ) : (
                              <span className="text-[#a78bfa] flex items-center gap-1">
                                💼 Human: {entry.role} at {entry.companyName || 'Indie'}
                              </span>
                            )}
                          </span>
                        </div>
                      </td>

                      {/* Machine specifications */}
                      <td className="py-4 px-4.5">
                        {entry.type === 'agent' ? (
                          <div className="flex flex-col text-[10px] space-y-0.5 font-mono text-gray-400">
                            <span>LLM: <span className="text-gray-300 font-semibold">{entry.primaryModel}</span></span>
                            <span>Target Rate: <span className="text-[#a78bfa]">{entry.expectedThroughput?.toLocaleString()} Tok/Sec</span></span>
                            <span>Zone: <span className="text-gray-500">{entry.geoNode}</span></span>
                          </div>
                        ) : (
                          <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider block">
                            Enterprise client account
                          </span>
                        )}
                      </td>

                      {/* Timestamp registered */}
                      <td className="py-4 px-4.5 font-mono text-gray-400 text-[10px]">
                        {new Date(entry.registeredAt).toLocaleString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                          hour12: false
                        })} UTC
                      </td>

                      {/* Rank Position */}
                      <td className="py-4 px-4.5 text-center font-mono font-bold text-gray-200">
                        #{entry.position}
                      </td>

                      {/* Action buttons (Manage Waitlist relative positions / Swap / Remove) */}
                      <td className="py-4 px-4.5 text-right font-mono">
                        <div className="flex items-center justify-end gap-1.5">
                          
                          {/* Push up queue */}
                          <button
                            onClick={() => promoteRank(idx)}
                            disabled={idx === 0}
                            title="Boost entry position higher in the waitlist"
                            className="p-1 rounded bg-white/[0.02] border border-white/[0.06] text-gray-400 hover:text-cyan-400 disabled:opacity-20 disabled:hover:text-gray-400 transition-colors"
                          >
                            <ArrowUp className="h-3.5 w-3.5" />
                          </button>

                          {/* Push down queue */}
                          <button
                            onClick={() => demoteRank(idx)}
                            disabled={idx === filteredEntries.length - 1}
                            title="Lower entry position depth"
                            className="p-1 rounded bg-white/[0.02] border border-white/[0.06] text-gray-400 hover:text-violet-400 disabled:opacity-20 disabled:hover:text-gray-400 transition-colors"
                          >
                            <ArrowDown className="h-3.5 w-3.5" />
                          </button>

                          <button
                            onClick={() => onDeleteEntry(entry.id)}
                            title="Revoke Node registration"
                            className="p-1 rounded bg-rose-500/5 hover:bg-rose-500/15 border border-rose-500/10 text-rose-45.0 hover:text-rose-400 transition-all ml-1"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>

                        </div>
                      </td>

                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-gray-500 font-mono text-xs">
                    No active node registrations match the active search filter parameters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Table summary actions footnote */}
        <div className="bg-[#050811]/30 p-4 border-t border-white/[0.08] flex items-center justify-between text-[11px] font-mono text-gray-500">
          <span>* Waitlist position changes calculate relative queues instantly for all network gateways.</span>
          <span>Records cached in Secure LocalStorage</span>
        </div>

      </div>

    </div>
  );
}
