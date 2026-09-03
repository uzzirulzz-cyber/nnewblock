import React, { useState } from 'react';
import {
  Receipt,
  Download,
  Search,
  Filter,
  ArrowDownLeft,
  ArrowUpRight,
  ArrowUpDown,
  Coins,
  CheckCircle2,
  Clock,
  AlertTriangle,
  ExternalLink
} from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';

export const CustomerTransactionsView: React.FC = () => {
  const { deposits, withdrawals, openOrders, rewards, pushNotification } = usePlatform();

  const [typeFilter, setTypeFilter] = useState<'all' | 'deposit' | 'withdrawal' | 'trade' | 'reward'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'completed' | 'pending'>('all');
  const [search, setSearch] = useState('');

  // Normalize all transactions into unified list
  const unifiedList = [
    ...deposits.map((d) => ({
      id: d.id,
      type: 'deposit' as const,
      asset: d.asset,
      network: d.network,
      amount: d.amount,
      fee: 0.0,
      status: d.status === 'confirmed' ? 'completed' : d.status,
      timestamp: d.timestamp,
      hashOrAddress: d.txHash
    })),
    ...withdrawals.map((w) => ({
      id: w.id,
      type: 'withdrawal' as const,
      asset: w.asset,
      network: w.network,
      amount: w.amount,
      fee: w.fee,
      status: w.status === 'approved' || w.status === 'completed' ? 'completed' : w.status,
      timestamp: w.timestamp,
      hashOrAddress: w.txHash || w.destinationAddress
    })),
    ...rewards.map((r) => ({
      id: r.id,
      type: 'reward' as const,
      asset: r.asset,
      network: 'Internal Payout',
      amount: r.amount,
      fee: 0.0,
      status: r.status === 'claimed' ? 'completed' : 'pending',
      timestamp: `${r.date}T10:00:00Z`,
      hashOrAddress: 'Internal Custodial Credit'
    }))
  ].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  // Filters
  const filtered = unifiedList.filter((item) => {
    if (typeFilter !== 'all' && item.type !== typeFilter) return false;
    if (statusFilter !== 'all' && item.status !== statusFilter) return false;
    if (search) {
      const q = search.toLowerCase();
      return (
        item.id.toLowerCase().includes(q) ||
        item.asset.toLowerCase().includes(q) ||
        item.hashOrAddress.toLowerCase().includes(q)
      );
    }
    return true;
  });

  // Real CSV download
  const handleExportCSV = () => {
    const headers = ['Transaction ID', 'Type', 'Asset', 'Network', 'Amount', 'Fee', 'Status', 'Timestamp', 'Reference'];
    const rows = filtered.map((item) => [
      item.id,
      item.type.toUpperCase(),
      item.asset,
      item.network,
      item.amount,
      item.fee,
      item.status.toUpperCase(),
      item.timestamp,
      `"${item.hashOrAddress}"`
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `blockexchange_ledger_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    pushNotification('Ledger Exported', 'Downloaded blockexchange_ledger.csv successfully.', 'system');
  };

  return (
    <div className="space-y-6 max-w-[1720px] mx-auto pb-16">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-[#080C24] via-[#0F1742] to-[#080C24] border border-[#1A2556] shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white tracking-tight">Custodial Transaction Ledger</h1>
          <p className="text-xs text-slate-400">Complete immutable record of on-chain deposits, withdrawals, and rebates</p>
        </div>

        <button
          onClick={handleExportCSV}
          className="px-4 py-2.5 rounded-xl bg-[#0075FF]/20 hover:bg-[#0075FF]/30 border border-[#0075FF]/40 text-[#00E5FF] text-xs font-bold flex items-center space-x-2 transition-colors cursor-pointer"
        >
          <Download className="w-4 h-4" />
          <span>Export Ledger (CSV)</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="p-4 rounded-2xl bg-[#080C22] border border-[#16204E] flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Type tabs */}
        <div className="flex items-center space-x-1 overflow-x-auto w-full md:w-auto">
          {(['all', 'deposit', 'withdrawal', 'reward'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTypeFilter(t)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize whitespace-nowrap transition-all ${
                typeFilter === t
                  ? 'bg-[#0075FF] text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {t === 'all' ? 'All Activity' : `${t}s`}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full md:w-72">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search Tx ID, TxHash, coin..."
            className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-[#040612] border border-[#1A2552] text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#0075FF]"
          />
        </div>
      </div>

      {/* Transactions Table */}
      <div className="p-6 rounded-3xl bg-[#080C22] border border-[#182350] shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#141C3D] text-slate-400 font-semibold">
                <th className="pb-3.5">Transaction ID</th>
                <th className="pb-3.5">Type</th>
                <th className="pb-3.5">Asset</th>
                <th className="pb-3.5">Network / Source</th>
                <th className="pb-3.5 text-right">Amount</th>
                <th className="pb-3.5 text-right">Network Fee</th>
                <th className="pb-3.5">Status</th>
                <th className="pb-3.5">Timestamp</th>
                <th className="pb-3.5 text-right">TxHash / Reference</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#101738]">
              {filtered.map((item) => (
                <tr key={item.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-3.5 font-mono text-slate-400 font-bold">{item.id}</td>
                  <td className="py-3.5">
                    <span
                      className={`flex items-center space-x-1.5 font-bold uppercase text-[11px] ${
                        item.type === 'deposit'
                          ? 'text-[#00FF88]'
                          : item.type === 'withdrawal'
                          ? 'text-red-400'
                          : 'text-[#FFD700]'
                      }`}
                    >
                      {item.type === 'deposit' && <ArrowDownLeft className="w-3.5 h-3.5" />}
                      {item.type === 'withdrawal' && <ArrowUpRight className="w-3.5 h-3.5" />}
                      {item.type === 'reward' && <Coins className="w-3.5 h-3.5" />}
                      <span>{item.type}</span>
                    </span>
                  </td>
                  <td className="py-3.5 font-bold text-white">{item.asset}</td>
                  <td className="py-3.5 text-slate-400 max-w-[150px] truncate">{item.network}</td>
                  <td
                    className={`py-3.5 text-right font-mono font-bold ${
                      item.type === 'withdrawal' ? 'text-red-400' : 'text-white'
                    }`}
                  >
                    {item.type === 'withdrawal' ? '-' : '+'}
                    {item.amount.toLocaleString(undefined, { minimumFractionDigits: item.amount < 1 ? 4 : 2 })} {item.asset}
                  </td>
                  <td className="py-3.5 text-right font-mono text-slate-400">
                    {item.fee > 0 ? `${item.fee} ${item.asset}` : '0.00'}
                  </td>
                  <td className="py-3.5">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        item.status === 'completed'
                          ? 'bg-[#00FF88]/20 text-[#00FF88]'
                          : item.status === 'pending' || item.status === 'under_review'
                          ? 'bg-amber-500/20 text-amber-400'
                          : 'bg-red-500/20 text-red-400'
                      }`}
                    >
                      {item.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="py-3.5 text-slate-400 font-mono text-[11px]">
                    {new Date(item.timestamp).toLocaleString()}
                  </td>
                  <td className="py-3.5 text-right">
                    <span className="font-mono text-slate-400 hover:text-[#00E5FF] cursor-pointer text-[11px] truncate max-w-[120px] inline-block">
                      {item.hashOrAddress.length > 16
                        ? `${item.hashOrAddress.slice(0, 10)}...`
                        : item.hashOrAddress}
                    </span>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={9} className="py-10 text-center text-slate-500">
                    No transactions matched your search criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
