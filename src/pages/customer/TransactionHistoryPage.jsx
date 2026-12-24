import { useState, useMemo } from 'react';
import { Search, Filter, ArrowDownLeft, ArrowUpRight, ArrowLeftRight, ClockIcon } from 'lucide-react';
import CustomerLayout from '../../components/layout/CustomerLayout';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import EmptyState from '../../components/common/EmptyState';
import { useAuth } from '../../hooks/useAuth';
import { getTransactionsByAccount } from '../../services/storageService';
import { formatCurrency, formatDateTime } from '../../utils/formatters';

const TYPE_META = {
  deposit:    { label: 'Deposit',    icon: <ArrowDownLeft className="w-4 h-4" />,  color: 'deposit',    textColor: 'text-green-600' },
  withdrawal: { label: 'Withdrawal', icon: <ArrowUpRight className="w-4 h-4" />,   color: 'withdrawal', textColor: 'text-red-600'   },
  transfer:   { label: 'Transfer',   icon: <ArrowLeftRight className="w-4 h-4" />, color: 'transfer',   textColor: 'text-blue-600'  },
};

const FILTERS = ['all', 'deposit', 'withdrawal', 'transfer'];

export default function TransactionHistoryPage() {
  const { currentUser } = useAuth();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [sortAsc, setSortAsc] = useState(false);

  // Re-reads from localStorage whenever currentUser object changes
  // (currentUser changes after every refreshCurrentUser call in BankContext)
  const all = useMemo(
    () => getTransactionsByAccount(currentUser?.accountNumber),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [currentUser]
  );

  const filtered = useMemo(() => {
    let list = [...all];
    if (filter !== 'all') list = list.filter((t) => t.type === filter);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (t) =>
          t.id.toLowerCase().includes(q) ||
          (t.description || '').toLowerCase().includes(q) ||
          t.senderAccount.includes(q) ||
          (t.receiverAccount || '').includes(q)
      );
    }
    list.sort((a, b) => {
      const diff = new Date(a.createdAt) - new Date(b.createdAt);
      return sortAsc ? diff : -diff;
    });
    return list;
  }, [all, filter, search, sortAsc]);

  return (
    <CustomerLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[#0F172A]">Transaction History</h1>
        <p className="text-slate-500 text-sm mt-1">
          {all.length} total transaction{all.length !== 1 ? 's' : ''} on your account
        </p>
      </div>

      <Card padding={false}>
        {/* Controls */}
        <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row gap-3">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by ID, description, account…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 text-sm border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-[#2563EB]/30 focus:border-[#2563EB] bg-white"
            />
          </div>

          {/* Type filter */}
          <div className="flex gap-1.5 flex-wrap">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer capitalize border ${
                  filter === f
                    ? 'bg-[#2563EB] text-white border-[#2563EB]'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-[#2563EB]'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Sort */}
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
            icon={<ClockIcon className="w-8 h-8 text-slate-400" />}
            title="No transactions found"
            description={
              all.length === 0
                ? 'Make your first deposit to get started.'
                : 'Try adjusting your search or filter.'
            }
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 border-b border-slate-100">
                <tr>
                  {['Transaction ID', 'Type', 'Description', 'Amount', 'Date & Time', 'Balance After', 'Status'].map((h) => (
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
                {filtered.map((txn) => {
                  const meta = TYPE_META[txn.type] || TYPE_META.transfer;
                  const isIncoming =
                    txn.type === 'deposit' ||
                    (txn.type === 'transfer' && txn.receiverAccount === currentUser?.accountNumber);
                  const sign = txn.type === 'deposit' ? '+' : txn.type === 'withdrawal' ? '-' : isIncoming ? '+' : '-';
                  const amtColor = sign === '+' ? 'text-green-600' : 'text-red-600';

                  return (
                    <tr key={txn.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-4 py-3.5 font-mono text-xs text-slate-500 whitespace-nowrap">
                        {txn.id}
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-1.5">
                          <span className={meta.textColor}>{meta.icon}</span>
                          <Badge variant={meta.color}>{meta.label}</Badge>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-slate-600 max-w-[180px]">
                        <span className="line-clamp-1">{txn.description}</span>
                      </td>
                      <td className={`px-4 py-3.5 font-semibold whitespace-nowrap ${amtColor}`}>
                        {sign}{formatCurrency(txn.amount)}
                      </td>
                      <td className="px-4 py-3.5 text-slate-400 text-xs whitespace-nowrap">
                        {formatDateTime(txn.createdAt)}
                      </td>
                      <td className="px-4 py-3.5 font-medium text-slate-700 whitespace-nowrap">
                        {formatCurrency(txn.balanceAfter)}
                      </td>
                      <td className="px-4 py-3.5">
                        <Badge variant="completed">{txn.status}</Badge>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Footer row count */}
        {filtered.length > 0 && (
          <div className="px-5 py-3 border-t border-slate-100 text-xs text-slate-400">
            Showing {filtered.length} of {all.length} transactions
          </div>
        )}
      </Card>
    </CustomerLayout>
  );
}
