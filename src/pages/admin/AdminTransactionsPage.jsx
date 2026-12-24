import { useState, useMemo } from 'react';
import { Search, Filter, List } from 'lucide-react';
import AdminLayout from '../../components/layout/AdminLayout';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import EmptyState from '../../components/common/EmptyState';
import { getTransactions, getCustomers } from '../../services/storageService';
import { formatCurrency, formatDateTime } from '../../utils/formatters';

const FILTERS = ['all', 'deposit', 'withdrawal', 'transfer'];

export default function AdminTransactionsPage() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [sortAsc, setSortAsc] = useState(false);

  // Read once on mount — admin page is view-only, no live mutations happen here
  const [all] = useState(() => getTransactions());
  const customers = useMemo(() => getCustomers(), []);

  // Account-number → name map for display
  const nameMap = useMemo(() => {
    const m = {};
    customers.forEach((c) => { m[c.accountNumber] = c.fullName; });
    return m;
  }, [customers]);

  const filtered = useMemo(() => {
    let list = [...all];
    if (filter !== 'all') list = list.filter((t) => t.type === filter);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (t) =>
          t.id.toLowerCase().includes(q) ||
          t.senderAccount.includes(q) ||
          (t.receiverAccount || '').includes(q) ||
          (t.description || '').toLowerCase().includes(q) ||
          (nameMap[t.senderAccount] || '').toLowerCase().includes(q)
      );
    }
    list.sort((a, b) => {
      const diff = new Date(a.createdAt) - new Date(b.createdAt);
      return sortAsc ? diff : -diff;
    });
    return list;
  }, [all, filter, search, sortAsc, nameMap]);

  return (
    <AdminLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[#0F172A]">Transaction Monitor</h1>
        <p className="text-slate-500 text-sm mt-1">
          {all.length} total transaction{all.length !== 1 ? 's' : ''} across all accounts
        </p>
      </div>

      <Card padding={false}>
        {/* Controls */}
        <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by ID, name, account, description…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 text-sm border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-[#2563EB]/30 focus:border-[#2563EB] bg-white"
            />
          </div>

          <div className="flex gap-1.5 flex-wrap">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-2 rounded-xl text-xs font-medium border capitalize transition-all cursor-pointer ${
                  filter === f
                    ? 'bg-[#0F172A] text-white border-[#0F172A]'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <button
            onClick={() => setSortAsc((p) => !p)}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium border border-slate-200 bg-white text-slate-600 hover:border-slate-400 transition-all cursor-pointer"
          >
            <Filter className="w-3.5 h-3.5" />
            {sortAsc ? 'Oldest First' : 'Newest First'}
          </button>
        </div>

        {/* Table */}
        {filtered.length === 0 ? (
          <EmptyState
            icon={<List className="w-8 h-8 text-slate-400" />}
            title="No transactions found"
            description="Try adjusting your search or filter."
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 border-b border-slate-100">
                <tr>
                  {['Transaction ID', 'Customer', 'From Acc.', 'To Acc.', 'Type', 'Amount', 'Description', 'Date', 'Status'].map((h) => (
                    <th
                      key={h}
                      className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide whitespace-nowrap"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filtered.map((txn) => (
                  <tr key={txn.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-3.5 font-mono text-xs text-slate-500 whitespace-nowrap">
                      {txn.id}
                    </td>
                    <td className="px-4 py-3.5 text-slate-700 font-medium whitespace-nowrap">
                      {nameMap[txn.senderAccount] || '—'}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs text-slate-600">
                      {txn.senderAccount}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs text-slate-400">
                      {txn.receiverAccount || '—'}
                    </td>
                    <td className="px-4 py-3.5">
                      <Badge variant={txn.type}>{txn.type}</Badge>
                    </td>
                    <td
                      className={`px-4 py-3.5 font-semibold whitespace-nowrap ${
                        txn.type === 'deposit' ? 'text-green-600' : 'text-red-600'
                      }`}
                    >
                      {formatCurrency(txn.amount)}
                    </td>
                    <td className="px-4 py-3.5 text-slate-500 max-w-[160px]">
                      <span className="line-clamp-1">{txn.description}</span>
                    </td>
                    <td className="px-4 py-3.5 text-slate-400 text-xs whitespace-nowrap">
                      {formatDateTime(txn.createdAt)}
                    </td>
                    <td className="px-4 py-3.5">
                      <Badge variant="completed">{txn.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {filtered.length > 0 && (
          <div className="px-5 py-3 border-t border-slate-100 text-xs text-slate-400">
            Showing {filtered.length} of {all.length} transactions
          </div>
        )}
      </Card>
    </AdminLayout>
  );
}
